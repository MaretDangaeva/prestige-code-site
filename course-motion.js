(() => {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const elements = [...document.querySelectorAll('[data-enter]')];
  if (!('IntersectionObserver' in window) || media.matches) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('has-entered');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  elements.forEach((element, index) => {
    element.style.setProperty('--entry-delay', `${index % 3 * 70}ms`);
    element.classList.add('course-enter');
    observer.observe(element);
  });
  media.addEventListener('change', () => {
    if (!media.matches) return;
    observer.disconnect();
    elements.forEach(element => element.classList.add('has-entered'));
  });
})();
