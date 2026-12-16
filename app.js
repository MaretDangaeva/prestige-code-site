(() => {
  const all = selector => [...document.querySelectorAll(selector)];
  const legacy = { '#builder':'projects', '#algorithms':'scratch', '#minecraft-loops':'minecraft', '#roblox-code':'roblox' };
  if (legacy[location.hash]) document.getElementById(legacy[location.hash])?.scrollIntoView();
  const menu = document.querySelector('.menu');
  document.addEventListener('click', e => {
    if (menu && (!menu.contains(e.target) || e.target.closest('a'))) menu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu?.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });

  function select(selector, update) {
    const buttons = all(selector);
    buttons.forEach(b => b.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === b)));
      update(b.dataset);
    }));
  }
  select('[data-grade]', ({grade}) => {
    all('[data-grades]').forEach(card => {
      card.hidden = grade !== 'all' && !card.dataset.grades.includes(grade);
    });
  });
  select('[data-count]', ({count}) => {
    all('[data-package]').forEach(panel => panel.hidden = panel.dataset.package !== count);
    document.querySelectorAll('[data-group-length]').forEach(label => {
      label.textContent = count + (count === '32' ? ' урока' : ' уроков') + ' в курсе';
    });
  });
  const constructorFrame = document.getElementById('constructor-frame');
  if (constructorFrame) {
    const buttons = all('[data-constructor]');
    const heading = document.getElementById('active-constructor-title');
    function chooseConstructor(button) {
      const slug = button.dataset.constructor;
      const title = button.querySelector('h3').textContent;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      const source = 'games/' + slug + '/index.html?embed=1';
      if (constructorFrame.getAttribute('src') !== source) {
        constructorFrame.src = source;
      }
      constructorFrame.title = title + ' — настройки и игра';
      heading.textContent = title;
    }
    buttons.forEach(button => button.addEventListener('click', () => {
      chooseConstructor(button);
      document.getElementById('playground').scrollIntoView({block:'start'});
    }));
    const requested = new URLSearchParams(location.search).get('game');
    const selected = buttons.find(button => button.dataset.constructor === requested);
    if (selected) chooseConstructor(selected);
    window.addEventListener('message', event => {
      if (event.origin !== location.origin || event.source !== constructorFrame.contentWindow) return;
      if (event.data?.type !== 'constructor-height') return;
      const height = Number(event.data.height);
      if (Number.isFinite(height) && height >= 200 && height <= 4000) {
        constructorFrame.style.height = height + 'px';
      }
    });
  }
  document.querySelectorAll('[data-individual-package]').forEach(select => {
    select.addEventListener('change', () => {
      const rate = Number(select.selectedOptions[0].dataset.rate);
      const card = select.closest('article');
      const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
      card.querySelector('[data-total="individual"]').textContent = money(Number(select.value) * rate);
      card.querySelector('[data-individual-rate]').textContent = money(rate);
    });
  });
  const preview = document.querySelector('#trial-form[data-preview]');
  if (preview) {
    preview.addEventListener('submit', event => event.preventDefault());
    const contact = preview.elements.contact;
    const label = preview.querySelector('#contact-label');
    function updateContact() {
      const telegram = preview.elements['contact-method'].value === 'telegram';
      label.textContent = telegram ? 'Телефон или имя пользователя' : 'Номер телефона';
      contact.type = contact.inputMode = telegram ? 'text' : 'tel';
      contact.placeholder = telegram ? '@username или +7 (999) 000-00-00' : '+7 (999) 000-00-00';
    }
    preview.addEventListener('change', updateContact);
    updateContact();
  }
  all('[data-choice]').forEach(link => link.addEventListener('click', () => {
    const field = document.querySelector('select[name=format]');
    if (!field) return;
    field.value = link.dataset.choice;
    field.dispatchEvent(new Event('input',{bubbles:true}));
  }));

  const track = document.querySelector('.reviews');
  if (track) {
    all('[data-scroll]').forEach(b => b.addEventListener('click', () => {
      const [first,second] = track.children;
      const step = second.offsetLeft - first.offsetLeft;
      const end = track.scrollWidth - track.clientWidth;
      const next = track.scrollLeft + step * Number(b.dataset.scroll);
      track.scrollLeft = next > end + 2 ? 0 : next < -2 ? end : next;
    }));
    const toggles = all('.review-expand');
    function measure() {
      toggles.forEach(button => {
        const text = button.previousElementSibling;
        button.hidden = button.getAttribute('aria-expanded') === 'false' && text.scrollHeight <= text.clientHeight + 1;
      });
    }
    toggles.forEach(b => b.addEventListener('click', () => {
      const open = b.previousElementSibling.classList.toggle('expanded');
      b.setAttribute('aria-expanded', String(open));
      b.textContent = open ? 'Свернуть' : 'Читать полностью';
      b.removeAttribute('aria-label');
    }));
    window.addEventListener('resize',measure);
    document.fonts?.ready.then(measure);
    measure();
  }
  const checks = all('[data-lesson-check]');
  if (checks.length) {
    const key = 'lesson:' + location.pathname;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved)) checks.forEach((c,i) => c.checked = !!saved[i]);
    } catch { /* Storage is optional. */ }
    checks.forEach(c => c.addEventListener('change', () => {
      try { localStorage.setItem(key,JSON.stringify(checks.map(item => item.checked))); } catch {}
    }));
  }
})();
