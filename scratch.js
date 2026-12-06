(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const run = document.getElementById("scratch-run");
  const demo = document.querySelector(".scratch-demo");
  let demoTimer;
  run.addEventListener("click", () => {
    clearTimeout(demoTimer);
    run.disabled = true;
    document.getElementById("scratch-demo-result").hidden = false;
    if (!reducedMotion.matches) demo.classList.add("is-running");
    demoTimer = setTimeout(() => {
      demo.classList.remove("is-running");
      run.querySelector("span").textContent = "Ещё раз";
      run.disabled = false;
    }, reducedMotion.matches ? 0 : 1400);
  });
  const discount = document.getElementById("scratch-discount");
  const rates = { individual: 1900, group: 1200 };
  function updatePrices() {
    const multiplier = discount.checked ? 0.95 : 1;
    Object.entries(rates).forEach(([format, price]) => {
      const lesson = price * multiplier;
      document.querySelector(`[data-price-lesson="${format}"]`).textContent = lesson.toLocaleString("ru-RU") + " ₽";
      document.querySelector(`[data-price-total="${format}"]`).textContent = (lesson * 32).toLocaleString("ru-RU") + " ₽";
    });
    document.querySelectorAll("[data-old-price]").forEach((element) => { element.hidden = !discount.checked; });
  }
  discount.addEventListener("change", updatePrices);
  updatePrices();
  document.querySelectorAll("[data-format-choice]").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("scratch-format").value = link.dataset.formatChoice;
    });
  });
  const dockLinks = [...document.querySelectorAll("[data-scratch-dock]")];
  let dockFrame = 0;
  function updateDock() {
    dockFrame = 0;
    let active = "scratch-main";
    dockLinks.forEach((link) => {
      if (document.getElementById(link.dataset.scratchDock).getBoundingClientRect().top <= innerHeight * 0.4) active = link.dataset.scratchDock;
    });
    dockLinks.forEach((link) => {
      if (link.dataset.scratchDock === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function queueDock() { if (!dockFrame) dockFrame = requestAnimationFrame(updateDock); }
  window.addEventListener("scroll", queueDock, { passive: true });
  window.addEventListener("resize", queueDock);
  window.addEventListener("load", queueDock);
  queueDock();
})();
