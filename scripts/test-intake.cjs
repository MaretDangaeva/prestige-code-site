/* Local contract checks. Uses only synthetic data and mocked Google/Telegram APIs. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

function backend() {
  const rows = Array.from({ length: 5 }, () => []);
  const props = { INTAKE_ENABLED: 'true', TELEGRAM_BOT_TOKEN: '123:synthetic', TELEGRAM_CHAT_ID: '42' };
  const cache = new Map();
  let telegramCalls = 0, failTelegram = false, locked = false;
  function range(row, col, height = 1, width = 1) {
    return {
      getValue: () => rows[row - 1]?.[col - 1] ?? '',
      getValues: () => Array.from({ length: height }, (_, r) => Array.from({ length: width }, (_, c) => rows[row + r - 1]?.[col + c - 1] ?? '')),
      setValue(value) { (rows[row - 1] ||= [])[col - 1] = value; return this; },
      setValues(values) { values.forEach((v, r) => v.forEach((value, c) => { (rows[row + r - 1] ||= [])[col + c - 1] = value; })); return this; },
      setNumberFormat() { return this; },
      createTextFinder(value) { return { matchEntireCell: () => ({ findNext: () => {
        for (let r = row; r < row + height; r++) if (rows[r - 1]?.[col - 1] === value) return { getRow: () => r };
        return null;
      } }) }; },
    };
  }
  const sheet = { getLastRow: () => rows.length, getMaxRows: () => 505, getRange: range };
  const context = {
    PropertiesService: { getScriptProperties: () => ({ getProperty: key => props[key], setProperty: (key, value) => { props[key] = value; } }) },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet }), flush: () => {} },
    LockService: { getScriptLock: () => ({ tryLock: () => { locked = true; return true; }, hasLock: () => locked, releaseLock: () => { locked = false; } }) },
    CacheService: { getScriptCache: () => ({ get: key => cache.get(key), put: (key, value) => cache.set(key, value) }) },
    Utilities: { DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' }, computeDigest: (_, value) => [...crypto.createHash('sha256').update(value).digest()], formatDate: () => '07.12.2026 12:00' },
    ContentService: { MimeType: { JSON: 'json', JAVASCRIPT: 'js' }, createTextOutput: text => ({ text, setMimeType() { return this; } }) },
    UrlFetchApp: { fetch: (_url, options) => {
      assert.equal(rows.length, 6, 'The sheet must contain the lead before Telegram is called');
      telegramCalls++;
      if (failTelegram) throw new Error('network error with private URL');
      const body = JSON.parse(options.payload);
      assert.equal(body.chat_id, '42');
      assert.match(body.text, /Новая заявка Prestige.code/);
      return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ ok: true, result: { message_id: 123 } }) };
    } },
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, 'integrations/apps-script/Code.gs'), 'utf8'), context);
  const payload = { name: '=Тест', email: 'test@example.com', contact: '+7 (999) 000-00-00', method: 'whatsapp', course: 'Scratch', format: 'group', page: '/scratch.html', requestId: 'a'.repeat(32), receipt: 'b'.repeat(32), consent: 'yes', website: '' };
  return { context, rows, payload, props, cache, get telegramCalls() { return telegramCalls; }, set failTelegram(value) { failTelegram = value; }, post(data = payload) { return JSON.parse(context.doPost({ parameter: data, postData: { contents: new URLSearchParams(data).toString() } }).text); } };
}

function checkBackend() {
  const b = backend();
  assert.equal(b.post().accepted, true);
  assert.equal(b.rows[5][2], "'=Тест", 'Formula-like names must be escaped');
  assert.equal(b.rows[5][5], "'+7 (999) 000-00-00");
  assert.equal(b.rows[5][9], 'Отправлено');
  assert.equal(b.rows[5][10], 'https://prestige-code.ru/scratch.html');
  assert.equal(b.rows[5][17].length, 64);
  const attributed = backend();
  assert.equal(attributed.post({ ...attributed.payload, source:'instagram', utm_source:'instagram', utm_campaign:'winter', utm_content:'=test' }).accepted, true);
  assert.equal(attributed.rows[5][18], 'instagram');
  assert.equal(attributed.rows[5][21], 'winter');
  assert.equal(attributed.rows[5][22], "'=test", 'Attribution must not inject sheet formulas');
  assert.equal(b.post().accepted, true);
  assert.equal(b.rows.length, 6, 'Retry must not create another row');
  assert.equal(b.telegramCalls, 1, 'Retry must not resend a confirmed Telegram message');
  assert.equal(b.post({ ...b.payload, receipt: 'c'.repeat(32) }).accepted, false);
  const ack = b.context.doGet({ parameter: { action: 'status', requestId: b.payload.requestId, receipt: b.payload.receipt, callback: 'prestigeLead_' + 'd'.repeat(32) } }).text;
  assert.match(ack, /"accepted":true/);
  assert.ok(!ack.includes('example.com') && !ack.includes('Тест'), 'Acknowledgements must contain no personal data');
  assert.equal(b.context.doGet({ parameter: { action: 'status', callback: 'alert(1)' } }).text, '{"ok":false}');
  assert.equal(b.post({ ...b.payload, requestId: 'e'.repeat(32) }).code, 'RATE_LIMIT');
  for (const change of [{ page: '//evil.example/' }, { page: '/blog.html' }, { name: 'a\nb' }, { method: '__proto__' }, { format: 'no' }, { course: 'Unknown' }, { email: 'invalid' }, { contact: '123' }, { consent: 'no' }, { website: 'bot.example' }]) {
    assert.equal(b.post({ ...b.payload, ...change }).code, 'INVALID');
  }
  const legacy = backend();
  assert.equal(legacy.post({ ...legacy.payload, page: '/prestige-code-site/unity.html' }).accepted, true);
  assert.equal(legacy.rows[5][10], 'https://prestige-code.ru/unity.html');
  const retry = backend(); retry.failTelegram = true;
  assert.equal(retry.post().accepted, true, 'Telegram failure must not lose a saved lead');
  assert.equal(retry.rows[5][9], 'Ожидает');
  assert.equal(retry.rows[5][12], 1);
  assert.equal(retry.rows[5][15], 'TG_NETWORK');
  retry.failTelegram = false; retry.rows[5][13] = new Date(0);
  retry.context.retryTelegram();
  assert.equal(retry.rows[5][9], 'Отправлено');
  retry.context.retryTelegram();
  assert.equal(retry.telegramCalls, 2);
  const disabled = backend(); disabled.props.INTAKE_ENABLED = 'false';
  assert.equal(disabled.post().code, 'NOT_CONFIGURED');
  assert.equal(disabled.rows.length, 5);
}

async function checkFrontend() {
  let JSDOM;
  try { ({ JSDOM } = require('jsdom')); }
  catch { ({ JSDOM } = require(path.join(process.env.TEMP, 'prestige-review-check/node_modules/jsdom'))); }
  const source = fs.readFileSync(path.join(root, 'enquiry.js'), 'utf8');
  for (const page of ['index', 'scratch', 'minecraft', 'roblox', 'unity', 'ai-programming', 'ai-games']) {
    const html = fs.readFileSync(path.join(root, page + '.html'), 'utf8');
    // Keep exercising the dormant handler with mocks. The published preview must not load it.
    assert.doesNotMatch(html, /<script[^>]+enquiry(?:-config)?\.js/);
    const dom = new JSDOM(html, { url: 'https://prestige-code.ru/' + page + '.html', runScripts: 'outside-only' });
    const w = dom.window, form = w.document.getElementById('trial-form'), calls = [], goals = [];
    w.ym = (...args) => goals.push(args);
    w.PRESTIGE_VISIT = {source:'vk', utm_source:'vk', utm_campaign:'winter'};
    assert.equal(form.querySelector('[name=format]').tagName, 'SELECT', 'Every form needs a visible format selector');
    w.PRESTIGE_ENQUIRY = { endpoint: '/api/enquiry.php' };
    let accepted = false;
    w.fetch = async (url, options) => {
      assert.equal(url, '/api/enquiry.php');
      assert.equal(options.credentials, 'same-origin');
      calls.push(options.body);
      return { ok: true, json: async () => ({ ok: accepted, accepted, id: options.body.get('requestId') }) };
    };
    w.setTimeout = (fn, delay) => setTimeout(fn, delay >= 6000 ? 50 : 0);
    w.clearTimeout = clearTimeout;
    w.eval(source);
    const submit = () => form.dispatchEvent(new w.Event('submit', { cancelable: true }));
    const settled = async () => {
      for (let i = 0; i < 100 && form.getAttribute('aria-busy') === 'true'; i++) await new Promise(resolve => setTimeout(resolve, 20));
      assert.notEqual(form.getAttribute('aria-busy'), 'true', 'The request must settle');
    };
    submit();
    assert.equal(calls.length, 0, 'Invalid empty forms must not send');
    assert.equal(goals.length, 0);
    const name = w.document.getElementById('parent-name');
    name.value = 'Тест'; name.dispatchEvent(new w.Event('input', { bubbles: true }));
    form.querySelector('[name=email]').value = 'test@example.com';
    w.document.getElementById('contact-value').value = '+7 (999) 000-00-00';
    w.document.getElementById('contact-value').dispatchEvent(new w.Event('input', { bubbles: true }));
    if (form.querySelector('[name=format]')) form.querySelector('[name=format]').value = 'group';
    submit(); submit();
    assert.equal(calls.length, 1, 'Double submit must send once');
    assert.ok(form.querySelector('[type=submit]').disabled);
    await settled();
    assert.equal(w.document.getElementById('form-status').dataset.state, 'error', 'An unconfirmed response must never show success');
    assert.equal(name.value, 'Тест', 'A failed request must retain input');
    assert.equal(goals.length, 0, 'Unconfirmed applications must not fire analytics goals');
    const id = calls[0].get('requestId');
    accepted = true; submit();
    await settled();
    assert.equal(calls[1].get('requestId'), id, 'Retry must reuse the request ID');
    assert.equal(calls[1].get('page'), '/' + page + '.html');
    assert.equal(calls[1].get('format'), 'group');
    assert.equal(calls[1].get('utm_source'), 'vk');
    assert.equal(goals.length, 1);
    assert.equal(goals[0][0], 115082305);
    assert.equal(goals[0][2], 'lead_success');
    assert.deepEqual(Object.keys(goals[0][3]).sort(), ['course','format','page','source']);
    assert.ok(form.querySelector('#parent-name').classList.contains('ym-disable-keys'));
    assert.equal(w.document.getElementById('form-status').dataset.state, 'success');
    assert.equal(name.value, '');
    assert.ok(!form.querySelector('[type=submit]').disabled);
    dom.window.close();
  }
}

(async () => { checkBackend(); await checkFrontend(); console.log('PASS: intake persistence, deduplication, validation, Telegram retry and all seven forms'); })().catch(error => { console.error(error); process.exitCode = 1; });
