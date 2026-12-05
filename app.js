const courses = [
  {
    id: "unity",
    title: "Unity",
    min: 10,
    age: "от 10 лет",
    level: "Для будущих геймдевов",
    className: "unity-card",
    image: "course-unity.webp",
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
    title: "Minecraft",
    min: 7,
    age: "от 7 лет",
    level: "Для любителей миров",
    className: "minecraft-card",
    image: "course-minecraft.webp",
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
    title: "Искусственный интеллект",
    min: 10,
    age: "от 10 лет",
    level: "Для исследователей",
    className: "ai-card",
    glyph: "✳",
    description:
      "Знакомимся с нейросетями. Учимся задавать точные вопросы, создавать и проверять результат.",
    tags: ["Нейросети", "Запросы", "Критическое мышление"],
    modules: [
      "Разбираемся, что такое ИИ, как он помогает и где ошибается.",
      "Учимся писать понятные запросы и уточнять результат.",
      "Создаём тексты, изображения и творческие концепции.",
      "Проверяем факты и бережно относимся к личной информации.",
      "Собираем собственный творческий проект с помощью ИИ.",
    ],
    result: "Собственный проект и осознанный подход к работе с нейросетями.",
    isNew: true,
  },
  {
    id: "ai-games",
    title: "Разработка игр с ИИ",
    min: 10,
    age: "от 10 лет",
    level: "Для смелых идей",
    className: "ai-games-card",
    gamepad: true,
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
    title: "Roblox Studio",
    min: 9,
    age: "9–17 лет",
    level: "Для создателей вселенных",
    className: "roblox-card",
    image: "course-roblox.webp",
    alt: "Roblox Studio",
    description:
      "Создаём свои 3D-миры и игры. Изучаем Lua, моделирование и логику игровых взаимодействий.",
    tags: ["Lua", "3D-моделирование", "48 занятий"],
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
    title: "Scratch",
    min: 7,
    age: "от 7 лет",
    level: "Для первого старта",
    className: "scratch-card",
    image: "course-scratch.webp",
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
      `<article class="course-card ${c.className}" id="course-${c.id}" data-id="${c.id}" tabindex="-1"><div class="course-meta"><span>${c.age}</span>${c.isNew ? '<span class="new-badge">Новое направление</span>' : ""}</div><div class="course-visual" aria-hidden="true">${c.image ? `<img src="assets/${c.image}" alt="" loading="lazy">` : c.gamepad ? '<div class="gamepad"><span>✳</span></div>' : `<span class="ai-glyph">${c.glyph}</span>`}</div><div class="course-content"><h3>${c.title}</h3><p>${c.description}</p><div class="course-tags">${c.tags.map((t) => `<span>${t}</span>`).join("")}</div><button class="button" data-course="${c.id}" aria-label="Программа курса ${c.title}">Смотреть программу</button></div></article>`,
  )
  .join("");

document.querySelectorAll("[data-age]").forEach((button) =>
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-age]").forEach((b) => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    const age = button.dataset.age;
    let visible = 0;
    courses.forEach((c) => {
      const show = age === "all" || (age === "7" ? c.min <= 9 : true);
      grid.querySelector(`[data-id="${c.id}"]`).hidden = !show;
      if (show) visible++;
    });
    document.getElementById("filter-note").textContent =
      age === "all"
        ? "Возраст — ориентир. Поможем выбрать курс по уровню ребёнка."
        : `Подходит направлений: ${visible}. Возраст — ориентир, программу подбираем по уровню ребёнка.`;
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
    title: "Всё внимание — вашему ребёнку",
    text: "Занятия один на один с преподавателем в формате видеоконференции. Можно задать любой вопрос и разбирать сложное в своём темпе.",
    points: [
      "Индивидуальный урок длится 55 минут",
      "Программа учитывает уровень и интересы ученика",
      "Обратная связь по проектам и помощь преподавателя",
    ],
  },
  group: {
    title: "Учиться интереснее вместе",
    text: "Занимаемся онлайн с преподавателем в мини-группе от двух до четырёх учеников. Обсуждаем идеи, решаем задачи и делимся своими проектами.",
    points: [
      "Живое общение и совместное обсуждение",
      "Практика, вопросы и обратная связь",
      "Состав группы и расписание уточняем при записи",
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
  panel.innerHTML = `<h3>${data.title}</h3><p>${data.text}</p><ul>${data.points.map((p) => `<li>${p}</li>`).join("")}</ul><a href="#trial" class="button button-dark">Записаться на пробный урок</a>`;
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
    document.querySelector('[data-age="all"]').click();
  setMenu(false);
  const destination = document.getElementById(link.hash.slice(1));
  if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1;
  destination.focus({ preventScroll: true });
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

const form = document.getElementById("trial-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const name = document.getElementById("parent-name").value.trim();
  if (!name) {
    document
      .getElementById("parent-name")
      .setCustomValidity("Введите ваше имя");
    document.getElementById("parent-name").reportValidity();
    return;
  }
  const age = document.getElementById("child-age").value;
  const course = document.getElementById("course-select").value;
  const message = `Здравствуйте! Хочу записать ребёнка на бесплатный пробный урок в Prestige.code.\nМеня зовут ${name}.\nВозраст ребёнка: ${age}.\nКурс: ${course}.\nПодскажите, пожалуйста, доступное время и условия обучения.`;
  document.getElementById("booking-message").value = message;
  document.getElementById("booking-telegram").href =
    `https://t.me/Mariarti09?text=${encodeURIComponent(message)}`;
  const result = document.getElementById("booking-result");
  result.hidden = false;
  result.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
    block: "nearest",
  });
});
document
  .getElementById("parent-name")
  .addEventListener("input", (e) => e.target.setCustomValidity(""));
document.getElementById("copy-booking").addEventListener("click", async () => {
  const text = document.getElementById("booking-message");
  try {
    await navigator.clipboard.writeText(text.value);
    document.getElementById("copy-status").textContent =
      "Текст скопирован. Отправьте его школе в Telegram.";
  } catch {
    text.focus();
    text.select();
    document.getElementById("copy-status").textContent =
      "Выделили сообщение. Скопируйте его с помощью Ctrl+C.";
  }
});
