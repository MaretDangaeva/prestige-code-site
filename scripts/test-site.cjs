/* Focused DOM checks; no browser, network requests or real enquiries. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
let JSDOM;
try { ({ JSDOM } = require('jsdom')); }
catch { ({ JSDOM } = require(path.join(process.env.TEMP, 'prestige-review-check/node_modules/jsdom'))); }
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const number = element => Number(element.textContent.replace(/[^0-9]/g, ''));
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
assert.equal(home.window.document.querySelectorAll('.format-option').length, 2);
assert.equal(home.window.document.querySelector('.lesson-visual'), null);
home.window.document.querySelectorAll('[data-home-format]').forEach(link => {
  link.addEventListener('click', event => event.preventDefault());
  link.click();
  assert.equal(home.window.document.querySelector('#trial-form [name="format"]').value, link.dataset.homeFormat);
});
home.window.close();

for (const name of ['scratch','minecraft','roblox','unity','ai-programming','ai-games']) {
  const lessons = ['scratch','minecraft'].includes(name) ? 32 : 48;
  const dom = page(name), w = dom.window, d = w.document;
  // Verify the visible HTML fallback as well as the JavaScript calculation.
  assert.equal(number(d.querySelector('[data-price-total="individual"]')), 1900 * lessons, name);
  assert.equal(number(d.querySelector('[data-price-total="group"]')), 900 * lessons, name);
  assert.equal(number(d.querySelector('[data-price-lesson="group"]')), 900, name);
  assert.equal(d.querySelector('[id$="discount"], [data-old-price], .split-availability'), null, name);
  const controller = ['scratch','minecraft','roblox'].includes(name) ? name + '.js' : 'course-pages.js';
  w.eval(read(controller));
  assert.equal(number(d.querySelector('[data-price-total="group"]')), 900 * lessons, name);
  assert.equal(number(d.querySelector('#split-monthly')), 900 * lessons / 6, name);
  const individual = d.querySelector('[name="split-format"][value="individual"]');
  individual.checked = true;
  individual.dispatchEvent(new w.Event('change', { bubbles: true }));
  assert.equal(number(d.querySelector('#split-monthly')), Math.round(1900 * lessons / 6), name);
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
console.log(`PASS: 6 complete course links, format selection, 6 course price/Split controllers, no discounts, ${pages.length} identical social footers.`);
