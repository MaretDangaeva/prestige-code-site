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
assert.ok(read('index.html').indexOf('id="about"') < read('index.html').indexOf('id="courses"'));
home.window.eval(read('home.js'));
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
  const group = d.querySelector('[data-package]:not([hidden])');
  assert.equal(Number(group.dataset.package),lessons);
  assert.equal(number(group.querySelector('[data-total=group]')),900*lessons);
  assert.equal(number(group.querySelector('[data-part]')),900*lessons/4);
  assert.equal(group.querySelector('a').href,'https://dolyame.ru/');
  assert.doesNotMatch(d.querySelector('#prices').textContent,/скидк|950 ₽|32 уроков/i);
  for (const [qty, rate, total] of [[4,2000,8000],[8,1900,15200],[18,1800,32400],[32,1700,54400],[48,1600,76800]]) {
    const button = d.querySelector('[data-individual-package="'+qty+'"]');
    button.click();
    assert.equal(button.getAttribute('aria-pressed'),'true');
    assert.equal(number(d.querySelector('[data-total=individual]')),total);
    assert.equal(number(d.querySelector('[data-individual-rate]')),rate);
  }
  const form = d.getElementById('trial-form');
  assert.ok(form.hasAttribute('data-preview') && form.querySelector('[type=submit]').disabled);
  assert.ok(!d.querySelector('script[src*=enquiry]'));
  assert.equal(form.getAttribute('method'),'dialog');
  assert.ok(!form.dispatchEvent(new d.defaultView.Event('submit',{cancelable:true})));
  form.querySelector('[value=telegram]').click();
  assert.equal(form.querySelector('#contact-value').type,'text');
  for (const value of ['individual','group']) {
    form.querySelector('[name=format][value="'+value+'"]').click();
    assert.equal(new d.defaultView.FormData(form).get('format'),value);
  }
  d.querySelectorAll('[data-choice]').forEach(a => {
    a.click();
    assert.equal(form.elements.namedItem('format').value,a.dataset.choice);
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
  assert.notEqual(d.querySelector('[name=course]').value,'Помогите выбрать');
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
for (const name of ['free-courses']) {
  const w = page(name).window, d = w.document;
  w.eval(read('app.js'));
  const constructorButtons = [...d.querySelectorAll('[data-constructor]')];
  assert.equal(constructorButtons.length, 4);
  for (const button of constructorButtons) {
    button.click();
    assert.equal(button.getAttribute('aria-pressed'),'true');
    assert.equal(d.getElementById('constructor-frame').getAttribute('src'),
      'games/' + button.dataset.constructor + '/index.html?embed=1');
    assert.ok(fs.existsSync(path.join(root,'games',button.dataset.constructor,'index.html')));
  }
  assert.ok(!d.querySelector('#builder,script[src*=builder]'));
  assert.ok(d.querySelector('img[src="assets/course-unity.webp"]') || name === 'index');
  const links = [...d.querySelectorAll('#projects a.showcase')].map(a=>a.href);
  assert.deepEqual(links,['myGameSpider','hit-the-shape','PoliceEscape-WebGL'].map(n=>'https://maretdangaeva.github.io/'+n+'/'));
  w.close();
}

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
    if (link.matches('#projects a.showcase')) continue; // Other Pages repositories, checked above.
    const target = url.pathname.split('/prestige-code-site/')[1];
    assert.ok(target && fs.existsSync(path.join(root,target)),name+' '+url.href);
    if (url.hash) assert.ok(read(target).includes('id="'+url.hash.slice(1)+'"'),name+' '+url.href);
  }
  win.close();
}
console.log('PASS: prices, filters, curriculum, lesson progress, project gallery, preview-only forms, local resources and '+pages.length+' footers');
