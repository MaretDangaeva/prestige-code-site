(() => {
  const menu = document.querySelector(".scratch-menu");
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("click", (event) => { if (!menu.contains(event.target)) menu.open = false; });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  const rates = { individual: 1900, group: 900 };
  function updateSplit() {
    const format = document.querySelector('[name="split-format"]:checked').value;
    const months = 6;
    const total = rates[format] * 32;
    document.getElementById("split-monthly").textContent = "≈ " + (total / months).toLocaleString("ru-RU", { maximumFractionDigits: 0 }) + " ₽";
    document.getElementById("split-total").textContent = `Курс — ${total.toLocaleString("ru-RU")} ₽${format === "group" ? " с ребёнка" : ""} · ${months} месяцев`;
  }
  function updatePrices() {
    Object.entries(rates).forEach(([format, price]) => {
      const lesson = price;
      document.querySelector(`[data-price-lesson="${format}"]`).textContent = lesson.toLocaleString("ru-RU") + " ₽";
      document.querySelector(`[data-price-total="${format}"]`).textContent = (lesson * 32).toLocaleString("ru-RU") + " ₽";
    });
    updateSplit();
  }
  updatePrices();
  document.querySelectorAll('[name="split-format"]').forEach((radio) => radio.addEventListener("change", updateSplit));
  document.getElementById("split-enquiry").addEventListener("click", () => {
    document.getElementById("minecraft-format").value = document.querySelector('[name="split-format"]:checked').value;
  });
  document.querySelectorAll("[data-format-choice]").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("minecraft-format").value = link.dataset.formatChoice;
    });
  });
  const dockLinks = [...document.querySelectorAll("[data-course-dock]")];
  let dockFrame = 0;
  function updateDock() {
    dockFrame = 0;
    let active = "minecraft-main";
    dockLinks.forEach((link) => {
      if (document.getElementById(link.dataset.courseDock).getBoundingClientRect().top <= innerHeight * 0.4) active = link.dataset.courseDock;
    });
    dockLinks.forEach((link) => {
      if (link.dataset.courseDock === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function queueDock() { if (!dockFrame) dockFrame = requestAnimationFrame(updateDock); }
  window.addEventListener("scroll", queueDock, { passive: true });
  window.addEventListener("resize", queueDock);
  window.addEventListener("load", queueDock);
  queueDock();
})();
