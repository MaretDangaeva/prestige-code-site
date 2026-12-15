# Prestige.code

Сайт онлайн-школы программирования для детей. Для просмотра откройте `index.html` в браузере или запустите любой статический HTTP-сервер из корня проекта.

Общий футер хранится в `components/footer.html` и встраивается во все 26 страниц командой `python scripts/site_footer.py`. Он содержит одинаковые ссылки на разделы, курсы, контакты, Telegram, Instagram, VK и политику обработки данных. Генератор блога и бесплатных уроков использует этот же шаблон; упаковка для хостинга автоматически синхронизирует футеры. Ссылки работают и без JavaScript.

GitHub Pages публикует сайт из корня ветки `main`. Для обновления достаточно отправить изменения в эту ветку. Сборка и сторонние библиотеки для работы сайта не нужны.
## Обновление сайта

- Исходные данные хранятся в `content/programs.json`, `content/lessons.json` и `content/articles.json`.
- `python scripts/build-content.py` обновляет страницы школы, уроки и блог. Для пересборки только главной, курсов и бесплатных уроков запустите `python scripts/school.py`.
- Шаблоны лежат в `scripts/school.py` и `components`. Общие стили и поведение новых страниц задают `school.css` и `app.js`. Конструкторы «Лабиринт» и «Звёздный дождь» работают в `builder.js`. Отметки уроков сохраняются локально на устройстве.
- Проверки с установленным jsdom запускаются командами `node scripts/test-site.cjs`, `node scripts/test-intake.cjs` и `node scripts/test-metrics.cjs`.

Scratch и Minecraft включают 32 занятия, остальные курсы по 48. В группе урок стоит 950 ₽ за ребёнка, индивидуально 1 800 ₽. Для полного пакета действует скидка 5% в обоих форматах. Групповой пакет показан с расчётом «Долями» в четыре платежа. Подключение платежей в код сайта не входит.

На GitHub Pages кнопка записи открывает форму на соответствующей странице основного домена.
Форма заявки проверяет имя, почту, контакт и курс. На PHP-хостинге запрос проходит через `api/enquiry.php` в Apps Script: заявка записывается в закрытую Google-таблицу и передаётся в Telegram. Токен бота хранится в Script Properties. GitHub Pages публикует статическую версию и не выполняет PHP-обработчик.

В каталоге блога используются прежние графические SVG-обложки. Внутри десяти статей используются четыре иллюстрации в фирменных цветах. Они созданы встроенным image_gen; промпты сохранены в `assets/editorial/illustrations/prompts.json`. Соответствие тем и изображений задаёт `scripts/blog_images.py`. Содержание бесплатных уроков сохранено.


Примеры проектов на страницах курсов показывают возможные учебные работы.

Логотип — векторная монограмма P с линией кода и узлом-соединением в фирменных фиолетовом и лаймовом цветах. Знак хранится в `assets/logo-mark.svg`, уменьшенная версия — в `assets/favicon.svg`.

## Изображения

Иллюстрации для Unity, Minecraft, Roblox Studio и Scratch взяты из каталога [Prestige.code](https://www.prestige-code.ru/#rec1093910501). Файл `assets/hero-student.webp` — изображение вымышленного ребёнка, созданное встроенным инструментом ImageGen.


<details>
<summary>Промпт удаления фона</summary>

> Use case: background-extraction. Edit target: the attached existing website hero photo. Remove the entire room background, plants, windows, shelves, chair and tabletop, producing an actual transparent-background cutout of ONLY the same fictional boy and the complete unbranded silver laptop. Preserve the boy's face, hair, plum sweatshirt, pose, skin, hands, smile, lighting and laptop faithfully. Keep all visible subject edges clean with realistic detailed hair. Keep the boy and laptop at the same relative scale, keep the full laptop and forearms, leave a little transparent margin above hair and at both sides. Do not add a background, shadows, text, icons or decorative objects. This cutout will be composited on a solid lilac website background in CSS.

</details>

<details>
<summary>Промпт для первого экрана</summary>

> Use case: photorealistic-natural. Asset: tall photographic tile on the right of an online programming school for children landing page. Create a premium candid editorial lifestyle photograph of a fictional 11-year-old child with dark wavy brown hair, wearing a solid deep plum crewneck sweatshirt, quietly smiling and looking down at their open unbranded silver laptop as they work. Upper body, both forearms partly visible, laptop in lower part of frame, child naturally centered in frame. A sunlit contemporary home study with warm pale lilac wall, soft daylight from a tall window at left, a subtle lilac accent in the background. Warm natural skin tones, muted warm lavender and soft cream environment, photograph with soft realistic depth and natural textures. 4:5 portrait composition; keep child's face near upper-middle and laptop near middle-bottom to survive a 4:3 crop. No captions, text, graphics, logos, decorations or overlays.

</details>

Отзывы перенесены с https://prestige-code.ru/roblox: 8 ученических и 4 родительских отзыва, с исходными текстами и фотографиями. Сведения об источниках хранятся в `assets/reviews/sources.json`. На сайте отзывы листаются горизонтально; длинные тексты раскрываются отдельно.

В галерее Scratch размещены настоящие проекты автора Scratchteam: Pong Starter (10128515), Animate the Crab (1105114913), Adventure with Scratch Cat (1107181129). Их страницы и превью проверены через публичный API Scratch; исходные ссылки и сведения об авторе сохранены в `assets/scratch-projects/sources.json`. Встроенный проигрыватель создаётся только после нажатия «Запустить» и удаляется при закрытии окна, чтобы остановить звук. Рядом доступны ссылки на оригинал и код. Эти примеры не выдаются за работы учеников школы.
