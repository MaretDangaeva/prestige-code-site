/* Focused DOM checks; no browser, network requests or real enquiries. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
let JSDOM;
try { ({ JSDOM } = require('jsdom')); }
catch { ({ JSDOM } = require(path.join(process.env.TEMP, 'prestige-review-check/node_modules/jsdom'))); }
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const number = element => Number(element.textContent.replace(/[^0-9,.-]/g, '').replace(',', '.'));
function page(name) {
  const dom = new JSDOM(read(name + '.html'), { url: 'https://maretdangaeva.github.io/prestige-code-site/' + name + '.html', runScripts: 'outside-only' });
  const w = dom.window;
  w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  w.requestAnimationFrame = () => 1;
  w.cancelAnimationFrame = () => {};
  w.document.fonts = { ready: { then() {} } };
  w.HTMLElement.prototype.scrollIntoView = () => {};
  return dom;
}
const home = page('index');
home.window.eval(read('app.js'));
const cards = [...home.window.document.querySelectorAll('#course-grid > .course-card')];
assert.equal(cards.length, 6);
cards.forEach(card => {
  assert.equal(card.tagName, 'A');
  assert.ok(fs.existsSync(path.join(root, card.getAttribute('href'))));
  assert.equal(card.querySelectorAll('a,button,input').length, 0, 'No nested controls inside a course link');
  assert.ok(home.window.document.getElementById(card.getAttribute('aria-labelledby')));
});
home.window.document.querySelector('[data-grade="junior"]').click();
assert.equal(cards.filter(card => !card.hidden).length, 3);
home.window.document.querySelector('[data-grade="all"]').click();
assert.equal(cards.filter(card => !card.hidden).length, 6);
assert.ok(home.window.document.querySelector('.lesson-visual'));
home.window.document.querySelectorAll('[data-format]').forEach(tab => {
  tab.click();
  assert.equal(tab.getAttribute('aria-selected'), 'true');
  assert.equal(home.window.document.querySelector('#format-panel').getAttribute('aria-labelledby'), tab.id);
  assert.ok(home.window.document.querySelector('#format-panel h3').textContent);
});
home.window.close();

for (const name of ['scratch','minecraft','roblox','unity','ai-programming','ai-games']) {
  const lessons = ['scratch','minecraft'].includes(name) ? 32 : 48;
  const dom = page(name), w = dom.window, d = w.document;
  // Verify the visible HTML fallback as well as the JavaScript calculation.
  assert.equal(number(d.querySelector('[data-price-total="individual"]')), 1800 * lessons, name);
  assert.equal(number(d.querySelector('[data-price-total="group"]')), 950 * lessons, name);
  assert.equal(number(d.querySelector('[data-price-lesson="group"]')), 950, name);
  const discount = d.querySelector('[id$="discount"]');
  assert.ok(discount, name);
  assert.equal(d.querySelector('.split-availability'), null, name);
  const controller = ['scratch','minecraft','roblox'].includes(name) ? name + '.js' : 'course-pages.js';
  w.eval(read(controller));
  assert.equal(number(d.querySelector('[data-price-total="group"]')), 950 * lessons, name);
  assert.equal(number(d.querySelector('#split-monthly')), Math.round(950 * lessons / 6), name);
  const individual = d.querySelector('[name="split-format"][value="individual"]');
  individual.checked = true;
  individual.dispatchEvent(new w.Event('change', { bubbles: true }));
  assert.equal(number(d.querySelector('#split-monthly')), Math.round(1800 * lessons / 6), name);
  discount.checked = true;
  discount.dispatchEvent(new w.Event('change', { bubbles: true }));
  for (const [format, rate] of [['group',950],['individual',1800]]) {
    assert.equal(number(d.querySelector(`[data-price-lesson="${format}"]`)), rate * .95, name);
    assert.equal(number(d.querySelector(`[data-price-total="${format}"]`)), rate * lessons * .95, name);
  }
  assert.equal(number(d.querySelector('#split-monthly')), Math.round(1800 * lessons * .95 / 6), name);
  d.querySelectorAll('[data-old-price]').forEach(price => assert.equal(price.hidden, false));
  discount.checked = false;
  discount.dispatchEvent(new w.Event('change', { bubbles: true }));
  assert.equal(number(d.querySelector('[data-price-total="group"]')), 950 * lessons, name);
  d.querySelectorAll('[data-old-price]').forEach(price => assert.equal(price.hidden, true));
  assert.equal(d.querySelector('#results h2').textContent, 'Проекты на курсе', name);
  assert.equal(d.querySelector('.concept-heading > p'), null, name);
  dom.window.close();
}
const footer = read('components/footer.html').trim();
const pages = fs.readdirSync(root).filter(name => name.endsWith('.html'));
for (const name of pages) {
  const html = read(name);
  assert.equal(html.split(footer).length - 1, 1, name);
  assert.ok(html.includes('https://t.me/prestigecodee'), name);
  assert.ok(html.includes('https://www.instagram.com/prestigecodeschool/'), name);
  assert.ok(html.includes('https://m.vk.ru/prestigecode'), name);
}
console.log(`PASS: course links, restored format tabs, 1800/950 rates, 5% discount and Split on all six courses, ${pages.length} identical social footers.`);
