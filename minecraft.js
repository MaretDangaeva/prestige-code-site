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
  const blocks = [...document.querySelectorAll(".mc-bridge-block")];
  const place = document.getElementById("mc-place");
  const repeat = document.getElementById("mc-repeat");
  const status = document.getElementById("mc-status");
  const win = document.querySelector(".mc-win");
  let built = 0;
  let usedLoop = false;
  function paintBridge() {
    blocks.forEach((block, index) => block.classList.toggle("is-built", index < built));
    const complete = built === 5;
    place.disabled = complete;
    repeat.disabled = complete;
    win.hidden = !complete;
    status.textContent = complete ? (usedLoop ? "Мост готов! Цикл повторил команду за нас." : "Мост готов! Пять команд превратились в постройку.") : `Построено ${built} из 5 блоков. ${built ? "Продолжим?" : "Начнём?"}`;
  }
  place.addEventListener("click", () => { built = Math.min(5, built + 1); paintBridge(); });
  repeat.addEventListener("click", () => { usedLoop = true; built = 5; paintBridge(); });
  document.getElementById("mc-reset").addEventListener("click", () => { usedLoop = false; built = 0; paintBridge(); });
  paintBridge();
  const discount = document.getElementById("minecraft-discount");
  const rates = { individual: 1900, group: 1200 };
  function updateSplit() {
    const format = document.querySelector('[name="split-format"]:checked').value;
    const months = 6;
    const total = rates[format] * 32 * (discount.checked ? 0.95 : 1);
    document.getElementById("split-monthly").textContent = "≈ " + (total / months).toLocaleString("ru-RU", { maximumFractionDigits: 0 }) + " ₽";
    document.getElementById("split-total").textContent = `Курс — ${total.toLocaleString("ru-RU")} ₽${format === "group" ? " с ребёнка" : ""} · ${months} месяцев${discount.checked ? " · скидка 5%" : ""}`;
  }
  function updatePrices() {
    const multiplier = discount.checked ? 0.95 : 1;
    Object.entries(rates).forEach(([format, price]) => {
      const lesson = price * multiplier;
      document.querySelector(`[data-price-lesson="${format}"]`).textContent = lesson.toLocaleString("ru-RU") + " ₽";
      document.querySelector(`[data-price-total="${format}"]`).textContent = (lesson * 32).toLocaleString("ru-RU") + " ₽";
    });
    document.querySelectorAll("[data-old-price]").forEach((element) => { element.hidden = !discount.checked; });
    updateSplit();
  }
  discount.addEventListener("change", updatePrices);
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
