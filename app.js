(() => {
  const all = selector => [...document.querySelectorAll(selector)];
  const legacy = { '#algorithms':'scratch', '#minecraft-loops':'minecraft', '#roblox-code':'roblox' };
  if (legacy[location.hash]) document.getElementById(legacy[location.hash])?.scrollIntoView();
  const menu = document.querySelector('.menu');
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) {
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
  const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
  select('[data-count]', ({count}) => {
    all('[data-size]').forEach(node => node.textContent = count === '32' ? '32 урока' : '48 уроков');
    const group = count * 950 * 95 / 100;
    document.querySelector('[data-total="group"]').textContent = money(group);
    document.querySelector('[data-total="individual"]').textContent = money(count * 1800 * 95 / 100);
    document.querySelector('[data-part]').textContent = money(group / 4);
  });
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
