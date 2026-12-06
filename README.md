# Prestige.code

Сайт онлайн-школы программирования для детей. Для просмотра откройте `index.html` в браузере или запустите любой статический HTTP-сервер из корня проекта.

GitHub Pages публикует сайт из корня ветки `main`. Для обновления достаточно отправить изменения в эту ветку. Сборка и сторонние библиотеки для работы сайта не нужны.

- `index.html` — страницы и разделы сайта, материалы бесплатных мини-курсов и статьи.
- `style.css` — фирменные цвета, типографика и адаптивная вёрстка.
- `app.js` — каталог и программы шести курсов, фильтры по классам, меню и вкладки форматов.
- `scratch.html`, `scratch.css`, `scratch.js` — страница курса Scratch, демонстрация команд, программа из 32 занятий и расчёт скидки.
- `enquiry.js` — общая проверка формы на главной странице и странице Scratch.
- `assets` — локальные изображения и шрифт Manrope с лицензией SIL Open Font License.

Форма заявки пока работает как макет без отправки: имя, электронная почта, способ связи (звонок, MAX, WhatsApp или Telegram), контакт и курс. Проверяет обязательные поля, почту и формат контакта. Данные не отправляются, не сохраняются и не передаются в мессенджеры. Подключение получателя и отправки запланировано отдельно.

Курсы разделены на 1–4 и 5–9 класс. Minecraft и Roblox Studio доступны в обеих подборках, Scratch — в младшей, Unity и направления с ИИ — в старшей. Возрастные рекомендации сохранены на карточках. Движущиеся элементы главного экрана декоративные и не реагируют на нажатия. Учитывается системная настройка уменьшения движения.

Занятия проходят индивидуально или в группах до 10 учеников. Карточки и декоративные фигуры появляются при прокрутке через IntersectionObserver; без JavaScript контент остаётся видимым. При уменьшении движения анимация отключается. Фигуры возле фотографии мягко следуют за курсором на устройствах с мышью.

Блок готовых проектов временно снят по просьбе владельца сайта. Его можно вернуть после подготовки материалов.

Логотип — векторная монограмма P с линией кода и узлом-соединением в фирменных фиолетовом и лаймовом цветах. Знак хранится в `assets/logo-mark.svg`, уменьшенная версия — в `assets/favicon.svg`.

## Изображения

Иллюстрации для Unity, Minecraft, Roblox Studio и Scratch взяты из каталога [Prestige.code](https://www.prestige-code.ru/#rec1093910501). Файл `assets/hero-student.webp` — изображение вымышленного ребёнка, созданное встроенным инструментом ImageGen.

На сайте используется `assets/hero-student-cutout.png` — версия на прозрачном фоне, отредактированная встроенным ImageGen из исходного фото. Однотонный фон и фигуры добавлены отдельно в CSS.

<details>
<summary>Промпт удаления фона</summary>

> Use case: background-extraction. Edit target: the attached existing website hero photo. Remove the entire room background, plants, windows, shelves, chair and tabletop, producing an actual transparent-background cutout of ONLY the same fictional boy and the complete unbranded silver laptop. Preserve the boy's face, hair, plum sweatshirt, pose, skin, hands, smile, lighting and laptop faithfully. Keep all visible subject edges clean with realistic detailed hair. Keep the boy and laptop at the same relative scale, keep the full laptop and forearms, leave a little transparent margin above hair and at both sides. Do not add a background, shadows, text, icons or decorative objects. This cutout will be composited on a solid lilac website background in CSS.

</details>

<details>
<summary>Промпт для первого экрана</summary>

> Use case: photorealistic-natural. Asset: tall photographic tile on the right of an online programming school for children landing page. Create a premium candid editorial lifestyle photograph of a fictional 11-year-old child with dark wavy brown hair, wearing a solid deep plum crewneck sweatshirt, quietly smiling and looking down at their open unbranded silver laptop as they work. Upper body, both forearms partly visible, laptop in lower part of frame, child naturally centered in frame. A sunlit contemporary home study with warm pale lilac wall, soft daylight from a tall window at left, a subtle lilac accent in the background. Warm natural skin tones, muted warm lavender and soft cream environment, photograph with soft realistic depth and natural textures. 4:5 portrait composition; keep child's face near upper-middle and laptop near middle-bottom to survive a 4:3 crop. No captions, text, graphics, logos, decorations or overlays.

</details>

Отзывы перенесены с https://prestige-code.ru/roblox: 8 ученических и 4 родительских отзыва, с исходными текстами и фотографиями. Сведения об источниках хранятся в `assets/reviews/sources.json`. На сайте отзывы листаются горизонтально; длинные тексты раскрываются отдельно.

Страница `free-courses.html` содержит два бесплатных мини-курса с пошаговыми заданиями. На неё ведут стрелка возле заголовка блока, карточки и ссылки меню. Блок преподавателей временно снят по просьбе владельца сайта.

У курсов с ИИ сохранены исходные значки: звёздочка и геймпад. Логотип Unity — оригинальный чёрный логотип без подложки и цветовых фильтров, файл `assets/unity-official.png` с [официальной страницы Unity](https://unity.com/legal/branding-trademarks); исходный файл: https://cdn.sanity.io/images/fuvbjjlp/production/01c082f3046cc45548249c31406aeffd0a9a738e-296x100.png. В блоке заявки показана анимированная иллюстрация первого проекта: она появляется при прокрутке и реагирует на курсор. Декоративные элементы не являются кнопками; при уменьшении движения анимация и реакция на курсор отключены.

Под кнопкой формы размещён текст согласия со ссылкой на `privacy.html`. Текст политики без изменений перенесён из окна «Согласие на обработку персональных данных» на https://prestige-code.ru/#popup:confterms 6 декабря 2026 года; новая страница содержит ссылку на источник.

На экранах до 850 пикселей главная страница и бесплатные курсы показывают нижнее меню: «Главная», «Курсы», «Отзывы», «Пробный урок». На главной активный раздел меняется при прокрутке; панель скрывается при вводе в форму и открытии программы курса. Учтены безопасные отступы экрана. На телефонах уплотнены карточки, упрощена шапка и увеличены области нажатия.

До 700 пикселей первый экран собран в увеличенный блок с крупной фотографией и движущимися значками. Преимущества представлены сеткой 2×2 с короткими текстами. Курсы расположены по две карточки в ряд: значок сверху, название, короткое описание и кнопка «Программа». Полная программа доступна в диалоге. Длинные названия переносятся и в карточках, и в диалогах.

Карточка, меню и подвал ведут на отдельную страницу Scratch. Её программа содержит 8 модулей по 4 занятия. В главном блоке нужно довести кота до флажка за пять команд; есть сброс, счётчик прогресса и состояние победы. Форма расположена под заголовком на всю ширину блока, без пустой колонки с иллюстрацией.

Цена Scratch: 60 800 ₽ индивидуально (1 900 ₽ за урок) или 38 400 ₽ в группе с ребёнка (1 200 ₽ за урок). Переключатель покупки сразу после пробного применяет скидку 5%: 57 760 ₽ и 36 480 ₽. Выбор формата переносится в форму; отправка пока не подключена. Яндекс Сплит представлен только информационным калькулятором на 6 месяцев: стоимость курса делится на шесть без учёта процентов и доплат Яндекса. На странице указано, что оплата пока не подключена. Платёжный SDK, банковские запросы и оформление кредита не используются.

В галерее Scratch размещены настоящие проекты автора Scratchteam: Pong Starter (10128515), Animate the Crab (1105114913), Adventure with Scratch Cat (1107181129). Их страницы и превью проверены через публичный API Scratch; исходные ссылки и сведения об авторе сохранены в `assets/scratch-projects/sources.json`. Встроенный проигрыватель создаётся только после нажатия «Запустить проект» и удаляется при закрытии окна, чтобы остановить звук. Рядом доступны ссылки на оригинал и код. Эти примеры не выдаются за работы учеников школы.

На странице Scratch есть блок бесплатных курсов: стрелка в заголовке ведёт на `free-courses.html`, карточки — к соответствующим мини-курсам.

Блок знакомства со Scratch оформлен тремя цветными карточками: идея, команды и запуск проекта. В галерее вместо пианино доступен квест «Приключение кота».

Страница `minecraft.html` использует общие стили курса из `scratch.css` и свои `minecraft.css` / `minecraft.js`. Программа — 8 модулей по 4 урока. В первом блоке — оригинальная иллюстрация дома из Minecraft со страницы школы в Tilda. В карточке команд используются изображения травяных блоков. Интерактивная миссия удалена. Исходные адреса иллюстраций сохранены в `assets/minecraft/sources.json`. Цены, скидка 5%, информационный Сплит на 6 месяцев и форма без отправки соответствуют странице Scratch.

На странице бесплатных курсов добавлены два урока Minecraft: маршрут для героя и постройка с циклом. Инструкции написаны для сайта школы; кнопки открывают проверенные русскоязычные задания 1 и 6 Minecraft Adventurer на Code.org.
