const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'attribution.js'), 'utf8');
for (const name of fs.readdirSync(root).filter(name => name.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(root,name), 'utf8');
  assert.equal((html.match(/<!-- Yandex\.Metrika counter -->/g) || []).length, 1, name);
  assert.equal((html.match(/attribution\.js\?v=/g) || []).length, 1, name);
  assert.ok(html.indexOf('<!-- Yandex.Metrika counter -->') > html.indexOf('<body'), name);
}
function visit(url, referrer, saved, blocked = false) {
  const dom = new JSDOM('', {url, ...(referrer ? {referrer} : {}), runScripts:'outside-only'});
  if (saved) dom.window.sessionStorage.setItem('prestige_visit_v1', JSON.stringify(saved));
  if (blocked) Object.defineProperty(dom.window, 'sessionStorage', {get() {throw Error('blocked');}});
  dom.window.eval(source);
  const result = JSON.parse(JSON.stringify(dom.window.PRESTIGE_VISIT)); dom.window.close(); return result;
}
const first = visit('https://prestige-code.ru/?utm_source=instagram&utm_campaign=winter&email=private@example.com', 'https://l.instagram.com/?secret=hidden');
assert.equal(first.source,'instagram'); assert.equal(first.landing_page,'/'); assert.equal(first.referrer_host,'l.instagram.com');
assert.ok(!JSON.stringify(first).includes('private') && !JSON.stringify(first).includes('secret'));
assert.deepEqual(visit('https://prestige-code.ru/scratch.html','https://prestige-code.ru/',first),first);
assert.equal(visit('https://prestige-code.ru/?utm_source=vk','',first).source,'vk');
assert.equal(visit('https://prestige-code.ru/','https://m.vk.ru/').source,'vk');
assert.equal(visit('https://prestige-code.ru/','https://t.me/prestigecodee').source,'telegram');
assert.equal(visit('https://prestige-code.ru/','','',true).source,'direct_or_unknown');
assert.equal(visit('https://prestige-code.ru/','https://evilinstagram.com/').source,'referral');
console.log('PASS: one counter on all pages, attribution, cross-page persistence and storage/privacy limits');
