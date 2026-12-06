(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const heroStage = document.getElementById("hero-lab-stage");
  const heroCat = document.getElementById("hero-cat");
  const heroStatus = document.getElementById("hero-lab-status");
  const heroSpeech = document.getElementById("hero-speech");
  const heroCommands = [...document.querySelectorAll("[data-hero-command]")];
  let steps = 0;
  let turn = 0;
  function paintCat() {
    const distance = Math.max(0, (heroStage.clientWidth - heroCat.offsetWidth) / 2 - 12);
    heroCat.style.setProperty("--cat-x", `${(steps / 5 * 2 - 1) * distance}px`);
    heroCat.style.setProperty("--cat-turn", `${turn}deg`);
    const complete = steps === 5;
    heroStage.classList.toggle("is-complete", complete);
    heroCommands.forEach((button) => { button.disabled = complete; });
    document.querySelectorAll(".hero-goal-progress i").forEach((dot, index) => dot.classList.toggle("is-done", index < steps));
    if (complete) {
      heroSpeech.textContent = "Ура, я у цели!";
      heroSpeech.hidden = false;
      heroStatus.textContent = "Цель достигнута! Вы составили алгоритм из 5 команд.";
    }
  }
  heroCommands.forEach((button) => {
    button.addEventListener("click", () => {
      if (steps === 5) return;
      if (button.dataset.heroCommand === "move") {
        steps += 1;
        heroStatus.textContent = `Шаг ${steps} из 5. До флажка ещё ${5 - steps}.`;
      } else if (button.dataset.heroCommand === "turn") {
        turn = (turn + 15) % 360;
        heroStatus.textContent = `Кот повернулся на ${turn}°. Теперь отправим его к флажку.`;
      } else {
        heroSpeech.textContent = "Привет!";
        heroSpeech.hidden = false;
        heroStatus.textContent = "Кот поздоровался. Помогите ему дойти до флажка.";
      }
      paintCat();
    });
  });
  document.getElementById("hero-reset").addEventListener("click", () => {
    steps = 0;
    turn = 0;
    heroSpeech.hidden = true;
    heroStatus.textContent = "До цели — 5 команд движения. Попробуем?";
    paintCat();
  });
  window.addEventListener("resize", paintCat);
  window.addEventListener("load", paintCat);
  paintCat();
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
    document.getElementById("scratch-format").value = document.querySelector('[name="split-format"]:checked').value;
  });
  document.querySelectorAll("[data-format-choice]").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("scratch-format").value = link.dataset.formatChoice;
    });
  });
  const projects = {
    "10128515": { title: "Pong Starter", instructions: "Нажмите зелёный флажок. Двигайте мышью внутри проекта, чтобы управлять платформой." },
    "1105114913": { title: "Animate the Crab", instructions: "Нажмите зелёный флажок, чтобы запустить анимацию." },
    "1106245381": { title: "Piano", instructions: "Нажмите зелёный флажок, затем нажимайте на клавиши пианино." },
  };
  const projectDialog = document.getElementById("scratch-project-dialog");
  const player = document.getElementById("scratch-player");
  let projectTrigger;
  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.project;
      const project = projects[id];
      if (!project) return;
      projectTrigger = button;
      document.getElementById("scratch-project-dialog-title").textContent = project.title;
      document.getElementById("scratch-project-controls").textContent = project.instructions;
      document.getElementById("scratch-project-original").href = `https://scratch.mit.edu/projects/${id}/`;
      const frame = document.createElement("iframe");
      frame.title = `${project.title} — проект Scratchteam`;
      frame.src = `https://scratch.mit.edu/projects/${id}/embed`;
      frame.allow = "autoplay; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.setAttribute("sandbox", "allow-scripts allow-same-origin");
      player.replaceChildren(frame);
      projectDialog.showModal();
      document.body.classList.add("dialog-open");
    });
  });
  projectDialog.querySelector(".dialog-close").addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target !== projectDialog) return;
    const rect = projectDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) projectDialog.close();
  });
  projectDialog.addEventListener("close", () => {
    player.replaceChildren();
    document.body.classList.remove("dialog-open");
    projectTrigger?.focus({ preventScroll: true });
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
