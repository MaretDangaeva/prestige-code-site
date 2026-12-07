(() => {
  const menu = document.querySelector('.scratch-menu');
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
  document.addEventListener('click', event => { if (menu && !menu.contains(event.target)) menu.open = false; });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });

  const cards = [...document.querySelectorAll('.journal-card')];
  const filters = [...document.querySelectorAll('[data-blog-filter]')];
  const search = document.getElementById('blog-search');
  let selected = 'all';
  function filterArticles() {
    const query = search.value.trim().toLocaleLowerCase('ru-RU');
    let visible = 0;
    cards.forEach(card => {
      card.hidden = !((selected === 'all' || card.dataset.category === selected) && card.dataset.search.toLocaleLowerCase('ru-RU').includes(query));
      if (!card.hidden) visible++;
    });
    document.getElementById('blog-empty').hidden = visible > 0;
    document.getElementById('blog-filter-status').textContent = `Показано статей: ${visible}`;
  }
  if (search) {
    document.querySelector('[data-blog-controls]').hidden = false;
    filters.forEach(button => button.addEventListener('click', () => {
      selected = button.dataset.blogFilter;
      filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
      filterArticles();
    }));
    search.addEventListener('input', filterArticles);
    search.addEventListener('search', filterArticles);
  }

  const checks = [...document.querySelectorAll('[data-lesson-check]')];
  const progress = document.getElementById('learning-progress');
  function updateProgress() {
    const completed = checks.filter(check => check.checked).length;
    progress.value = completed;
    progress.textContent = `${completed} из ${checks.length}`;
    document.getElementById('learning-status').textContent = completed === checks.length ? 'Все пункты выполнены. Отличная работа!' : `Выполнено ${completed} из ${checks.length}`;
  }
  checks.forEach(check => check.addEventListener('change', updateProgress));
  if (progress) {
    updateProgress();
    window.addEventListener('pageshow', updateProgress);
  }
  document.querySelectorAll('[data-copy]').forEach(button => {
    if (!navigator.clipboard?.writeText) return;
    button.hidden = false;
    button.addEventListener('click', async () => {
      const code = document.getElementById(button.dataset.copy);
      const feedback = button.closest('.lesson-snippet').querySelector('.copy-feedback');
      try {
        await navigator.clipboard.writeText(code.textContent);
        feedback.textContent = 'Скопировано. Вставьте в редактор.';
      } catch {
        feedback.textContent = 'Выделите пример и скопируйте вручную.';
      }
      feedback.hidden = false;
    });
  });
})();
