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
  const stageTabs = [...document.querySelectorAll("[data-stage]")];
  const stagePanels = [...document.querySelectorAll(".rb-stage-panel")];
  function selectStage(index, focus = false) {
    stageTabs.forEach((tab, current) => {
      tab.setAttribute("aria-selected", String(current === index));
      tab.tabIndex = current === index ? 0 : -1;
    });
    stagePanels.forEach((panel, current) => { panel.hidden = current !== index; });
    if (focus) stageTabs[index].focus();
  }
  stageTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectStage(index));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % stageTabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + stageTabs.length) % stageTabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = stageTabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectStage(next, true); }
    });
  });
  document.querySelector(".rb-program").classList.add("rb-tabs-ready");
  const stageList = document.querySelector(".rb-stage-tabs");
  function updateStageOrientation() { stageList.setAttribute("aria-orientation", innerWidth <= 560 ? "vertical" : "horizontal"); }
  window.addEventListener("resize", updateStageOrientation);
  updateStageOrientation();
  selectStage(0);
  const videoGallery = document.getElementById("rb-video-gallery");
  const previousVideo = document.getElementById("rb-video-prev");
  const nextVideo = document.getElementById("rb-video-next");
  function updateVideoArrows() {
    previousVideo.disabled = videoGallery.scrollLeft <= 2;
    nextVideo.disabled = videoGallery.scrollLeft + videoGallery.clientWidth >= videoGallery.scrollWidth - 2;
  }
  function scrollVideo(direction) {
    const card = videoGallery.querySelector("article");
    videoGallery.scrollBy({ left: direction * (card.getBoundingClientRect().width + 12), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  previousVideo.addEventListener("click", () => scrollVideo(-1));
  nextVideo.addEventListener("click", () => scrollVideo(1));
  videoGallery.addEventListener("scroll", updateVideoArrows, { passive: true });
  window.addEventListener("resize", updateVideoArrows);
  updateVideoArrows();
  const discount = document.getElementById("roblox-discount");
  const lessons = 48;
  const rates = { individual: 1900, group: 1200 };
  function updateSplit() {
    const format = document.querySelector('[name="split-format"]:checked').value;
    const months = 6;
    const total = rates[format] * lessons * (discount.checked ? 0.95 : 1);
    document.getElementById("split-monthly").textContent = "≈ " + (total / months).toLocaleString("ru-RU", { maximumFractionDigits: 0 }) + " ₽";
    document.getElementById("split-total").textContent = `Курс — ${total.toLocaleString("ru-RU")} ₽${format === "group" ? " с ребёнка" : ""} · ${months} месяцев${discount.checked ? " · скидка 5%" : ""}`;
  }
  function updatePrices() {
    const multiplier = discount.checked ? 0.95 : 1;
    Object.entries(rates).forEach(([format, price]) => {
      const lesson = price * multiplier;
      document.querySelector(`[data-price-lesson="${format}"]`).textContent = lesson.toLocaleString("ru-RU") + " ₽";
      document.querySelector(`[data-price-total="${format}"]`).textContent = (lesson * lessons).toLocaleString("ru-RU") + " ₽";
    });
    document.querySelectorAll("[data-old-price]").forEach((element) => { element.hidden = !discount.checked; });
    updateSplit();
  }
  discount.addEventListener("change", updatePrices);
  updatePrices();
  document.querySelectorAll('[name="split-format"]').forEach((radio) => radio.addEventListener("change", updateSplit));
  document.getElementById("split-enquiry").addEventListener("click", () => {
    document.getElementById("roblox-format").value = document.querySelector('[name="split-format"]:checked').value;
  });
  document.querySelectorAll("[data-format-choice]").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("roblox-format").value = link.dataset.formatChoice;
    });
  });
  const dockLinks = [...document.querySelectorAll("[data-course-dock]")];
  let dockFrame = 0;
  function updateDock() {
    dockFrame = 0;
    let active = "roblox-main";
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
