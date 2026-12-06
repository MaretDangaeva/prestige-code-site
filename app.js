const courses = [
  {
    id: "unity",
    grades: ["middle"],
    title: "Unity",
    min: 10,
    age: "от 10 лет",
    level: "Для будущих геймдевов",
    className: "unity-card",
    image: "unity-official.png",
    summary: "Создаём 2D- и 3D-проекты, изучаем C#.",
    alt: "Unity",
    description:
      "Создаём 2D- и 3D-игры на настоящем игровом движке. Знакомимся с C# и оживляем свои миры.",
    tags: ["C#", "2D / 3D", "Геймдизайн"],
    modules: [
      "Знакомимся с Unity: интерфейс, сцены и игровые объекты.",
      "Создаём персонажа, настраиваем движение и взаимодействия.",
      "Изучаем основы C#: переменные, условия, циклы и события.",
      "Работаем с физикой, камерой, звуком и интерфейсом.",
      "Собираем и тестируем собственную небольшую игру.",
    ],
    result:
      "Игровой проект с собственной механикой и первые навыки разработки на Unity.",
  },
  {
    id: "minecraft",
    grades: ["junior", "middle"],
    title: "Minecraft",
    min: 7,
    age: "от 7 лет",
    level: "Для любителей миров",
    className: "minecraft-card",
    image: "course-minecraft.webp",
    summary: "Изучаем алгоритмы и строим с помощью кода.",
    alt: "Игровой мир Minecraft",
    description:
      "Превращаем любимую игру в мастерскую идей. Строим с помощью алгоритмов и развиваем логику.",
    tags: ["Алгоритмы", "Логика", "Игровые миры"],
    modules: [
      "Знакомимся с миром, инструментами и программируемыми действиями.",
      "Разбираем последовательности команд, условия и циклы.",
      "Строим объекты с помощью алгоритмов.",
      "Находим ошибки, проверяем и улучшаем свои решения.",
      "Придумываем и создаём собственный проект в мире Minecraft.",
    ],
    result:
      "Свой проект в Minecraft и понимание того, как алгоритмы управляют игровым миром.",
  },
  {
    id: "ai",
    grades: ["middle"],
    title: "ИИ в программировании",
    min: 10,
    age: "от 10 лет",
    level: "Для исследователей",
    className: "ai-card",
    glyph: "✳",
    summary: "Пишем и проверяем код с помощью ИИ.",
    description:
      "Используем ИИ как помощника в работе с кодом: разбираем решения, ищем ошибки и создаём свои программы.",
    tags: ["Код", "Нейросети", "Отладка"],
    modules: [
      "Разбираемся, как ИИ помогает программисту и где может ошибаться.",
      "Формулируем задачу и составляем понятные запросы для работы с кодом.",
      "Читаем и объясняем предложенный код, проверяем каждое решение.",
      "Ищем ошибки, тестируем программы и улучшаем их вместе с ИИ.",
      "Создаём свою небольшую программу и объясняем, как она работает.",
    ],
    result: "Работающая программа и навыки осознанного использования ИИ при написании и проверке кода.",
    isNew: true,
  },
  {
    id: "ai-games",
    grades: ["middle"],
    title: "Разработка игр с ИИ",
    min: 10,
    age: "от 10 лет",
    level: "Для смелых идей",
    className: "ai-games-card",
    gamepad: true,
    summary: "Придумываем игру и собираем прототип с ИИ.",
    description:
      "Придумываем игру и собираем прототип. ИИ помогает с идеями и материалами, а решения принимаем сами.",
    tags: ["Прототипирование", "ИИ", "Игровая механика"],
    modules: [
      "Придумываем жанр, историю и основную механику игры.",
      "Используем ИИ для эскизов, игровых материалов и вариантов решений.",
      "Разбираем код с преподавателем и учимся понимать изменения.",
      "Собираем игровой прототип и тестируем взаимодействия.",
      "Дорабатываем игру и готовим короткую презентацию проекта.",
    ],
    result: "Рабочий игровой прототип и опыт применения ИИ в разработке.",
    isNew: true,
  },
  {
    id: "roblox",
    grades: ["junior", "middle"],
    title: "Roblox Studio",
    min: 9,
    age: "9–17 лет",
    level: "Для создателей вселенных",
    className: "roblox-card",
    image: "course-roblox.webp",
    summary: "Создаём 3D-миры и программируем на Lua.",
    alt: "Roblox Studio",
    description:
      "Создаём свои 3D-миры и игры. Изучаем Lua, моделирование и логику игровых взаимодействий.",
    tags: ["Lua", "3D-моделирование"],
    modules: [
      "Знакомство с Roblox Studio: интерфейс, инструменты и объекты.",
      "Кодинг: основы языка Lua и работа с игровыми объектами.",
      "Интерфейс: элементы управления и взаимодействие с игроком.",
      "Логика: условия, циклы и игровые события.",
      "Скриптинг: механики и самостоятельные игровые проекты.",
    ],
    result:
      "По программе школы — 6 готовых проектов в портфолио и углублённое изучение программирования.",
  },
  {
    id: "scratch",
    grades: ["junior"],
    title: "Scratch",
    min: 7,
    age: "от 7 лет",
    level: "Для первого старта",
    className: "scratch-card",
    image: "course-scratch.webp",
    summary: "Собираем код из блоков, создаём анимации.",
    alt: "Кот Scratch",
    description:
      "Собираем код из понятных блоков. Придумываем истории, анимации и первые интерактивные игры.",
    tags: ["Визуальный код", "Анимация", "Первые игры"],
    modules: [
      "Знакомимся со сценой, персонажами и блоками команд.",
      "Оживляем героев: движение, внешний вид и звук.",
      "Осваиваем события, условия, циклы и переменные.",
      "Создаём интерактивные истории и игровые задания.",
      "Придумываем свою небольшую игру и показываем её близким.",
    ],
    result:
      "Первая собственная игра или анимация и знакомство с основами программирования.",
  },
];

const grid = document.getElementById("course-grid");
grid.innerHTML = courses
  .map(
    (c) =>
      `<article class="course-card ${c.className}" id="course-${c.id}" data-id="${c.id}" tabindex="-1"><div class="course-meta"><span>${c.age}</span>${c.isNew ? '<span class="new-badge">Новое направление</span>' : ""}</div><div class="course-visual" aria-hidden="true">${c.image ? `<img src="assets/${c.image}" alt="" loading="lazy">` : c.gamepad ? '<div class="gamepad"><span>✳</span></div>' : `<span class="ai-glyph">${c.glyph}</span>`}</div><div class="course-content"><h3>${c.title.replace("программировании", "программи&shy;ровании")}</h3><p class="course-description">${c.description}</p><p class="course-summary">${c.summary}</p><div class="course-tags">${c.tags.map((t) => `<span>${t}</span>`).join("")}</div><button class="button" data-course="${c.id}" aria-label="Программа курса ${c.title}"><span class="course-button-label">Смотреть программу</span><span class="course-button-short">Программа ↗</span></button></div></article>`,
  )
  .join("");

document.querySelectorAll("[data-grade]").forEach((button) =>
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-grade]").forEach((b) => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    const grade = button.dataset.grade;
    let visible = 0;
    courses.forEach((c) => {
      const show = grade === "all" || c.grades.includes(grade);
      grid.querySelector(`[data-id="${c.id}"]`).hidden = !show;
      if (show) visible++;
    });
    document.getElementById("filter-note").textContent =
      `Показано курсов: ${visible}.`;
  }),
);

const dialog = document.getElementById("course-dialog");
let lastCourseTrigger;
document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-course]");
  if (!trigger) return;
  const course = courses.find((c) => c.id === trigger.dataset.course);
  if (!course) return;
  lastCourseTrigger = trigger;
  document.getElementById("dialog-content").innerHTML =
    `<p class="eyebrow">${course.age} · ${course.level}</p><h2 id="dialog-title">${course.title}</h2><p class="dialog-description">${course.description}</p><h3>Чему будем учиться</h3><ol>${course.modules.map((m) => `<li>${m}</li>`).join("")}</ol><div class="dialog-result"><b>Что в результате</b><p>${course.result}</p></div><button class="button button-dark" id="choose-course">Попробовать ${course.title} бесплатно</button><p class="dialog-note">План знакомства с направлением. Содержание, возраст и темп уточним на пробном уроке.</p>`;
  dialog.returnValue = "";
  dialog.showModal();
  document.body.classList.add("dialog-open");
  document.getElementById("choose-course").addEventListener("click", () => {
    document.getElementById("course-select").value = course.title;
    dialog.close("course-chosen");
    location.hash = "trial";
  });
});
function closeDialog() {
  dialog.close();
}
document.querySelector(".dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
      closeDialog();
  }
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  const focusTarget =
    dialog.returnValue === "course-chosen"
      ? document.getElementById("parent-name")
      : lastCourseTrigger;
  focusTarget?.focus({ preventScroll: true });
});

const formats = {
  individual: {
    title: "Индивидуальный формат",
    text: "Свой темп, вопросы без стеснения и практика на каждом уроке.",
    points: [
      "55 минут онлайн",
      "Программа под уровень ребёнка",
      "Свой проект и обратная связь",
    ],
  },
  group: {
    title: "Учимся вместе",
    text: "Обсуждаем идеи, пишем код и показываем друг другу свои проекты.",
    points: [
      "До 10 учеников в группе",
      "Преподаватель помогает каждому",
      "Расписание подбираем при записи",
    ],
  },
};
const tabs = [...document.querySelectorAll("[data-format]")];
function selectFormat(tab) {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute("aria-selected", String(active));
    t.tabIndex = active ? 0 : -1;
  });
  const data = formats[tab.dataset.format];
  const panel = document.getElementById("format-panel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.innerHTML = `<h3>${data.title}</h3><p>${data.text}</p><ul>${data.points.map((p) => `<li>${p}</li>`).join("")}</ul><a href="#trial" class="button button-mint">На пробный урок</a>`;
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectFormat(tab));
  tab.addEventListener("keydown", (e) => {
    let index;
    if (e.key === "ArrowRight") index = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") index = (i + tabs.length - 1) % tabs.length;
    else if (e.key === "Home") index = 0;
    else if (e.key === "End") index = tabs.length - 1;
    else return;
    e.preventDefault();
    selectFormat(tabs[index]);
    tabs[index].focus();
  });
});
selectFormat(tabs[0]);

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("site-nav");
const courseMenu = document.querySelector(".course-menu");
const courseSummary = courseMenu.querySelector("summary");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  navigation.classList.toggle("is-open", open);
  if (!open) courseMenu.open = false;
}

menuToggle.addEventListener("click", () =>
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true"),
);
navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  if (link.hasAttribute("data-course-link"))
    document.querySelector('[data-grade="all"]').click();
  setMenu(false);
  const destination = document.getElementById(link.hash.slice(1));
  if (destination) {
    if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (courseMenu.open) {
    courseMenu.open = false;
    courseSummary.focus();
  } else if (navigation.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".header")) setMenu(false);
  else if (!event.target.closest(".course-menu")) courseMenu.open = false;
});

window
  .matchMedia("(min-width: 851px)")
  .addEventListener("change", () => setMenu(false));

// App-style navigation follows the section currently in view on small screens.
const dockLinks = [...document.querySelectorAll("[data-dock]")];
const mobileScreen = window.matchMedia("(max-width: 850px)");
let dockFrame = 0;
function updateDock() {
  dockFrame = 0;
  if (!mobileScreen.matches) return;
  let current = "main";
  dockLinks.forEach((link) => {
    const section = document.getElementById(link.dataset.dock);
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4)
      current = link.dataset.dock;
  });
  dockLinks.forEach((link) => {
    if (link.dataset.dock === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
function scheduleDockUpdate() {
  if (dockFrame || !mobileScreen.matches) return;
  dockFrame = requestAnimationFrame(updateDock);
}
dockLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
window.addEventListener("scroll", scheduleDockUpdate, { passive: true });
window.addEventListener("resize", scheduleDockUpdate);
window.addEventListener("load", scheduleDockUpdate);
mobileScreen.addEventListener("change", scheduleDockUpdate);
scheduleDockUpdate();

const form = document.getElementById("trial-form");
const contactField = document.getElementById("contact-value");
const contactLabel = document.getElementById("contact-label");
function updateContactMethod() {
  const method = form.querySelector('[name="contact-method"]:checked').value;
  const telegram = method === "telegram";
  contactLabel.textContent = telegram ? "Телефон или имя пользователя" : "Номер телефона";
  contactField.type = telegram ? "text" : "tel";
  contactField.inputMode = telegram ? "text" : "tel";
  contactField.autocomplete = telegram ? "off" : "tel";
  contactField.placeholder = telegram ? "@username или +7 (999) 000-00-00" : "+7 (999) 000-00-00";
  contactField.setCustomValidity("");
  document.getElementById("form-status").hidden = true;
}
form.querySelectorAll('[name="contact-method"]').forEach((input) => {
  input.addEventListener("change", updateContactMethod);
});
form.addEventListener("input", (event) => {
  event.target.setCustomValidity?.("");
  document.getElementById("form-status").hidden = true;
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("parent-name");
  if (!name.value.trim()) name.setCustomValidity("Введите ваше имя");
  const contact = contactField.value.trim();
  const method = form.querySelector('[name="contact-method"]:checked').value;
  const phoneDigits = contact.replace(/\D/g, "");
  const validPhone = /^\+?[\d\s().-]+$/.test(contact) && phoneDigits.length >= 10 && phoneDigits.length <= 15;
  const validHandle = method === "telegram" && /^@[a-zA-Z0-9_]{3,32}$/.test(contact);
  if (!validPhone && !validHandle) {
    contactField.setCustomValidity(method === "telegram" ? "Укажите телефон или @username" : "Укажите номер телефона");
  }
  if (!form.reportValidity()) return;
  // Submission will be connected later; no contact data is sent or stored.
  document.getElementById("form-status").hidden = false;
});
updateContactMethod();
form.querySelector('[type="submit"]').disabled = false;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Decorative objects enter alongside the cards as their sections reach the viewport.
[
  [".about", "{ }", "object-code"],
  [".courses-section > .wrap", "✳", "object-star"],
  [".blog", "&lt;/&gt;", "object-code"],
].forEach(([selector, symbol, className]) => {
  const section = document.querySelector(selector);
  if (!section) return;
  section.classList.add("scroll-scene");
  const object = document.createElement("span");
  object.className = `scroll-object ${className}`;
  object.setAttribute("aria-hidden", "true");
  object.innerHTML = symbol;
  section.append(object);
});

const revealTargets = [...document.querySelectorAll(
  ".scroll-object, .benefits article, .course-card, .course-help, .lesson-visual, .format-panel, .teacher-card, .resource-card, .blog-card, .review, .trial",
)];
let revealObserver;
function showAllObjects() {
  revealObserver?.disconnect();
  revealTargets.forEach((element) => element.classList.add("is-revealed"));
}
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add("is-revealed");
      revealObserver.unobserve(target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
  revealTargets.forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
    element.classList.add("reveal-ready");
    revealObserver.observe(element);
  });
}
document.addEventListener("focusin", (event) => {
  event.target.closest(".reveal-ready")?.classList.add("is-revealed");
});
reducedMotion.addEventListener("change", (event) => {
  if (event.matches) showAllObjects();
});

// Decorative scenes follow the pointer without acting as controls.
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
document.querySelectorAll(".hero-photo, .trial-scene").forEach((scene) => {
  let frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    scene.style.setProperty("--pointer-x", "0px");
    scene.style.setProperty("--pointer-y", "0px");
  };
  scene.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches || !finePointer.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = scene.getBoundingClientRect();
      scene.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 18}px`);
      scene.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 18}px`);
    });
  });
  scene.addEventListener("pointerleave", reset);
  reducedMotion.addEventListener("change", reset);
});

const reviewTrack = document.getElementById("reviews-track");
const reviewCards = [...reviewTrack.querySelectorAll(".review")];
const reviewsPrev = document.getElementById("reviews-prev");
const reviewsNext = document.getElementById("reviews-next");
function reviewStep() {
  const gap = parseFloat(getComputedStyle(reviewTrack).columnGap) || 0;
  const cardWidth = reviewCards[0].getBoundingClientRect().width + gap;
  return { cardWidth, visible: Math.max(1, Math.round((reviewTrack.clientWidth + gap) / cardWidth)) };
}
function updateReviews() {
  reviewsPrev.disabled = reviewTrack.scrollLeft <= 2;
  reviewsNext.disabled = reviewTrack.scrollLeft + reviewTrack.clientWidth >= reviewTrack.scrollWidth - 3;
  reviewCards.forEach((card) => {
    if (card.classList.contains("is-expanded")) return;
    const text = card.querySelector(".review-text");
    card.querySelector(".review-expand").hidden = text.scrollHeight <= text.clientHeight + 1;
  });
}
function moveReviews(direction) {
  const { cardWidth, visible } = reviewStep();
  reviewTrack.scrollBy({
    left: direction * cardWidth * visible,
    behavior: reducedMotion.matches ? "instant" : "smooth",
  });
}
reviewsPrev.addEventListener("click", () => moveReviews(-1));
reviewsNext.addEventListener("click", () => moveReviews(1));
let reviewScrollFrame;
reviewTrack.addEventListener("scroll", () => {
  cancelAnimationFrame(reviewScrollFrame);
  reviewScrollFrame = requestAnimationFrame(updateReviews);
}, { passive: true });
reviewTrack.addEventListener("keydown", (event) => {
  if (event.target !== reviewTrack) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    moveReviews(event.key === "ArrowRight" ? 1 : -1);
  } else if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    reviewTrack.scrollTo({ left: event.key === "Home" ? 0 : reviewTrack.scrollWidth, behavior: "instant" });
  }
});
reviewCards.forEach((card) => {
  const button = card.querySelector(".review-expand");
  const author = card.querySelector("h3").textContent;
  button.addEventListener("click", () => {
    const expanded = card.classList.toggle("is-expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Свернуть" : "Читать полностью";
    button.setAttribute("aria-label", `${expanded ? "Свернуть" : "Читать полностью"} отзыв: ${author}`);
    updateReviews();
  });
});
if ("ResizeObserver" in window) new ResizeObserver(updateReviews).observe(reviewTrack);
else window.addEventListener("resize", updateReviews);
document.fonts.ready.then(updateReviews);
updateReviews();
