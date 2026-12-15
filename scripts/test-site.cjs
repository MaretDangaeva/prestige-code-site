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
home.window.document.querySelector('[data-grade="middle"]').click();
assert.equal(cards.filter(card => !card.hidden).length, 5);
function pricing(d, lessons) {
  const values = lessons === 32 ? [28880,7220,54720] : [43320,10830,82080];
  ['[data-total="group"]','[data-part]','[data-total="individual"]'].forEach((key,i) => {
    assert.equal(number(d.querySelector(key)), values[i]);
  });
  assert.doesNotMatch(d.body.textContent,/32 уроков/);
  assert.equal(d.querySelectorAll('#prices a[href="https://dolyame.ru/"]').length,1);
  assert.match(d.querySelector('.prices article:last-child').textContent,/любое число/);
  d.querySelectorAll('[data-choice]').forEach(a => {
    a.click();
    assert.equal(d.querySelector('[name=format]').value,a.dataset.choice);
  });
}
for (const n of [32,48,32]) {
  home.window.document.querySelector('[data-count="'+n+'"]').click();
  pricing(home.window.document,n);
}
home.window.close();

for (const name of ['scratch','minecraft','roblox','unity','ai-programming','ai-games']) {
  const dom = page(name), w = dom.window, d = w.document;
  const lessons = ['scratch','minecraft'].includes(name) ? 32 : 48;
  w.eval(read('app.js'));
  pricing(d,lessons);
  assert.equal(d.querySelectorAll('#program li').length,lessons);
  assert.equal(d.querySelector('#free-courses a').getAttribute('href'),'free-'+name+'.html');
  if (name==='scratch') {
    w.eval(read('scratch.js'));
    for (let i=0;i<5;i++) d.querySelector('[data-hero-command=move]').click();
    assert.match(d.getElementById('hero-lab-status').textContent,/достигнута/);
  }
  w.eval(read('enquiry.js'));
  assert.equal(d.querySelector('.live-trial').href,'https://prestige-code.ru/'+name+'.html#trial');
  w.close();
  const free = page('free-'+name).window;
  free.eval(read('app.js'));
  free.eval(read('content-pages.js'));
  const checks = free.document.querySelectorAll('[data-lesson-check]');
  assert.equal(checks.length,6);
  checks.forEach(c => c.click());
  assert.equal(free.document.querySelector('progress').value,6);
  free.close();
}
const hub = page('free-courses').window;
let tick;
hub.setInterval = fn => { tick = fn; return 1; };
hub.clearInterval = () => { tick = null; };
hub.eval(read('builder.js'));
const el = selector => hub.document.querySelector(selector);
const click = selector => el(selector).click();
const score = () => el('#score').textContent;
click('#play');
assert.ok(!el('#pad').hidden,score());
for (const dir of 'UUUURRDDRDDRRURRRUULU') {
  const key = {U:'Up',D:'Down',L:'Left',R:'Right'}[dir];
  el('.board').dispatchEvent(new hub.KeyboardEvent('keydown',{key:'Arrow'+key,bubbles:true}));
}
assert.match(score(),/Победа/);
click('#restore');
click('[data-brush=wall]');
click('.board button:nth-child(31)');
click('.board button:nth-child(42)');
click('#play');
assert.match(score(),/перекрыт/);
click('#restore');
click('[data-brush=empty]');
hub.document.querySelectorAll('.board .star').forEach(cell => cell.click());
click('#play');
assert.match(score(),/Добавьте/);
click('[data-game=rain]');
click('#play');
tick();
for(let i=0;i<3;i++) { click('[data-move=Left]'); tick(); }
assert.match(score(),/Победа/);
assert.equal(tick,null);
click('#play');
click('[data-game=maze]');
assert.equal(tick,null);
hub.close();

const footer = read('components/footer.html').trim();
const pages = fs.readdirSync(root).filter(name => name.endsWith('.html'));
for (const name of pages) {
  const html = read(name);
  assert.equal(html.split(footer).length - 1, 1, name);
  assert.ok(html.includes('https://t.me/prestigecodee'), name);
  assert.ok(html.includes('https://www.instagram.com/prestigecodeschool/'), name);
  assert.ok(html.includes('https://m.vk.ru/prestigecode'), name);
  assert.doesNotMatch(html,/Сплит|pay\.yandex/i);
  const win = page(name.slice(0,-5)).window;
  for (const link of win.document.querySelectorAll('a[href],img[src],script[src],link[rel=stylesheet]')) {
    const url = new URL(link.href || link.src);
    if(url.origin !== win.location.origin) continue;
    const target = url.pathname.split('/prestige-code-site/')[1];
    assert.ok(target && fs.existsSync(path.join(root,target)),name+' '+url.href);
    if (url.hash) assert.ok(read(target).includes('id="'+url.hash.slice(1)+'"'),name+' '+url.href);
  }
  win.close();
}
console.log('PASS: prices, filters, curriculum, lesson progress, both games, Pages links, local resources and '+pages.length+' footers');
