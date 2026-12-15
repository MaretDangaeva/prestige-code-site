"""Static public pages. One catalog, curriculum and price calculation for every entry point."""
from html import escape
import json
from site_footer import ROOT, FOOTER, STYLE_VERSION as V, sync_footers
from site_metrics import with_metrics


def read(name):
    return (ROOT / name).read_text('utf8').strip()


courses = json.loads(read('content/lessons.json'))
programs = json.loads(read('content/programs.json'))
intro = {
    'scratch': ('Собрать игру из блоков', 'Ребёнок научится управлять персонажем, добавит препятствия и счётчик очков. Команды собираются из цветных блоков.', 'Компьютер с браузером. Устанавливать Scratch не нужно.'),
    'minecraft': ('Построить мир по алгоритму', 'Ребёнок напишет команды для строительства дома и проложит маршрут. На постройках разберём координаты, условия и циклы.', 'Компьютер с мышью и клавиатурой. До занятия подскажем, как открыть нужный мир.'),
    'roblox': ('Создать 3D-игру на Luau', 'Ребёнок построит полосу препятствий, запрограммирует движущиеся платформы и добавит контрольные точки на языке Luau.', 'Компьютер с Windows или macOS, Roblox Studio и аккаунт Roblox.'),
    'unity': ('Написать игру на C#', 'Ребёнок соберёт 3D-лабиринт и 2D-платформер. Напишет на C# код для прыжков, столкновений и переходов между уровнями.', 'Компьютер с Unity Hub и Unity Editor. Поможем выбрать версию перед уроком.'),
    'ai-programming': ('Создать сайт, иллюстрации и видео', 'Ребёнок научится писать промпты, генерировать изображения и видео, проверять код на разных языках. Соберёт сайт со своими иллюстрациями.', 'Компьютер с браузером. Список инструментов для первого проекта пришлём заранее.'),
    'ai-games': ('Придумать правила и проверить их в игре', 'Ребёнок создаст прототипы в Roblox Studio и Unity. С помощью ИИ напишет диалоги, предложит варианты уровней и проверит, как работает код.', 'Компьютер с Windows или macOS. До урока сообщим, какой редактор понадобится.'),
}
art = {'minecraft':'minecraft/school-home.png', 'roblox':'roblox/official-artwork.webp',
       'unity':'project-concepts/garden.jpg', 'ai-programming':'editorial/illustrations/ai-creative-lab.png',
       'ai-games':'project-concepts/city.jpg'}
projects = {
    'scratch': [('Пинг-понг','Платформа следует за мышью и отбивает мяч.','10128515'),
                ('Анимация краба','Смена костюмов создаёт движение.','1105114913'),
                ('Приключение кота','Кот ищет предметы по подсказкам.','1107181129')],
    'minecraft': [('Дом по чертежу','Цикл повторяет ряд блоков, а переменная задаёт высоту стен.'),
                  ('Маршрут по островам','Команды ведут героя к финишу по координатам.'),
                  ('Автоматический сад','Алгоритм проверяет тип блока и выбирает, что посадить.')],
    'roblox': [('Станция «Орбита»','Игрок собирает детали, чинит генератор и открывает отсеки.'),
               ('Город дронов','Дроны доставляют ресурсы на фабрики и пополняют склад.'),
               ('Острова за порталом','Мост появляется, если включить рычаги в нужном порядке.')],
    'unity': [('Летающие острова','Герой прыгает между платформами, а камера следует за ним.'),
              ('Последний сигнал','Робот исследует станцию и отслеживает сигнал по звуку.'),
              ('Дрон-экспресс','Игрок прокладывает маршрут с учётом заряда батареи.')],
    'ai-programming': [('Атлас миров','На сайте можно выбрать остров и изучить его историю.'),
                      ('Город над облаками','Короткий фильм из сцен, созданных по раскадровке.'),
                      ('Первый контакт','История с несколькими финалами и видеовступлением.')],
    'ai-games': [('Робогород','Симулятор фабрики с роботами. ИИ помогает проверить, хватает ли фабрике ресурсов.'),
                 ('Хранитель порталов','Головоломка в Unity. Проверяем, какие уровни из предложенных ИИ можно пройти.'),
                 ('Сигнал из будущего','Детектив в Roblox с уликами и диалогами, написанными вместе с ИИ.')],
}
for c in courses:
    c['count'] = 4 * len(programs[c['id']])
    c['length'] = '32 урока' if c['count'] == 32 else '48 уроков'
    c['age'] = c['age'].lower().replace('9–17 лет','от 9 лет')
    c['grades'] = {'scratch':'junior','minecraft':'junior middle','roblox':'junior middle'}.get(c['id'],'middle')

arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
brand = FOOTER[FOOTER.index('<a class="brand'):FOOTER.index('</a>')+4].replace(' footer-brand','')


def shell(key, title, description, body, scripts=()):
    free = key.startswith('free-')
    home = key == 'index'
    trial = 'index.html#trial' if free else '#trial'
    catalog = '#courses' if home else 'index.html#courses'
    prices = 'index.html#prices' if free else '#prices'
    nav = [(catalog, 'Курсы'),('free-courses.html','Бесплатные уроки'),(prices,'Стоимость'),('blog.html','Блог')]
    if not home and not free:
        nav.insert(1,('#program','Программа'))
    if home:
        nav.insert(3,('#reviews','Отзывы'))
    links = ''.join(f'<a href="{url}">{label}</a>' for url,label in nav)
    dock = [('index.html','Главная','M3 10 12 3 21 10V21H14V14H10V21H3Z'),
            (catalog,'Курсы','M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z'),
            ('free-courses.html','Уроки','M3 5Q8 3 12 6Q16 3 21 5V20Q16 18 12 21Q8 18 3 20ZM12 6V21'),
            (trial,'Запись','M4 6H20V21H4ZM8 3V8M16 3V8M4 11H20M9 16L11 18 15 14')]
    mobile = ''.join(f'<a href="{url}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="{icon}"/></svg>{label}</a>' for url,label,icon in dock)
    assets = ['app'] + list(scripts)
    if not free:
        assets += ['enquiry-config','enquiry']
    js = '\n'.join(f'<script defer src="{name}.js?v={V}"></script>' for name in assets)
    html = f'''<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{escape(title)} | Prestige.code</title>
<meta name="description" content="{escape(description)}">
<link rel="icon" href="assets/favicon.svg">
<link rel="preload" href="assets/fonts/manrope-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="school.css?v={V}">
{js}
</head><body>
<a class="skip" href="#main">К содержанию</a>
<header class="bar wrap">{brand}<nav aria-label="Основное меню">{links}</nav>
<a class="button" href="{trial}">Пробный урок</a>
<details class="menu"><summary aria-label="Меню"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6H21M3 12H21M3 18H21"/></svg></summary><nav aria-label="Меню"><a href="index.html">На главную</a>{links}</nav></details></header>
<main id="main" class="wrap">{body}</main>
{FOOTER}
<nav class="dock" aria-label="Быстрый доступ">{mobile}</nav>
</body></html>'''
    (ROOT / (key+'.html')).write_text(with_metrics(html),encoding='utf8')


def form(c=None):
    options = ''.join(f'<option>{item["title"]}</option>' for item in courses)
    field = (f'<input type="hidden" name="course" value="{c["title"]}">' if c else
             f'<label>Курс<select id="course-select" name="course"><option>Помогите выбрать</option>{options}</select></label>')
    ident = c['id'] if c else 'home'
    fields = read('components/form.html').replace('{{course}}',field).replace('{{id}}',ident if ident in ('home','scratch','roblox','minecraft') else 'course')
    return f'''<section class="trial" id="trial"><div><h2>Бесплатный пробный урок</h2>
<p>Ребёнок создаст первый проект с преподавателем. Мы свяжемся с вами и подберём время.</p>
<div class="contact">WhatsApp или MAX<br><a href="https://wa.me/79993992202">+7 (999) 399-22-02</a></div></div>{fields}</section>'''


def money(n):
    return f'{n:,} ₽'.replace(',', ' ')


def pricing(count=None):
    switch = '' if count else '''<div class="switch" aria-label="Размер пакета" role="group">
<button data-count="32" aria-pressed="true">32 урока</button><button data-count="48" aria-pressed="false">48 уроков</button></div>'''
    count = count or 32
    # Amounts are in rubles. All supported packages divide evenly.
    group = count * 950 * 95 // 100
    solo = count * 1800 * 95 // 100
    return f'''<section id="prices"><div class="heading"><h2>Стоимость занятий</h2>{switch}</div>
<div class="prices">
<article><h3>В группе до 10 детей</h3><p class="rate">950 ₽ <span>за урок с ребёнка</span></p>
<div class="package"><span><b data-size>{count} {"урока" if count == 32 else "уроков"}</b> со скидкой 5%</span><strong data-total="group">{money(group)}</strong></div>
<p class="terms"><a href="https://dolyame.ru/" target="_blank" rel="noopener">Долями</a> · 4 платежа по <b data-part>{money(group//4)}</b></p>
<a class="button" href="#trial" data-choice="group">Выбрать группу {arrow}</a></article>
<article><h3>Индивидуально</h3><p class="rate">1 800 ₽ <span>за урок</span></p>
<div class="package"><span><b data-size>{count} {"урока" if count == 32 else "уроков"}</b> со скидкой 5%</span><strong data-total="individual">{money(solo)}</strong></div>
<p class="terms">Можно купить любое число уроков. Скидка действует только на полный пакет.</p>
<a class="button" href="#trial" data-choice="individual">Выбрать индивидуально {arrow}</a></article></div></section>'''


def catalog(free=False):
    cards = []
    for c in courses:
        key = c['id']
        title = c['title']
        href = ('free-' if free else '')+key+'.html'
        text = ('<ol>'+''.join('<li>'+l['title']+'</li>' for l in c['lessons'])+'</ol>' if free else '<p>'+intro[key][0]+'</p>')
        img = (f'<img src="{c["image"]}" alt="">' if not key.startswith('ai-') else
               f'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M28 4Q28 30 3 33Q27 34 28 61Q31 34 54 33Q31 30 28 4M51 2Q51 14 40 14Q51 15 51 26Q52 15 63 14Q52 14 51 2"/></svg>' if key=='ai-programming' else '<img src="assets/pilot.svg" alt="">')
        display = title.replace('программировании','программи&shy;ровании')
        cards.append(f'''<a href="{href}" id="{key}" aria-labelledby="name-{key}" class="course-card {key}" data-grades="{c['grades']}">
<div class="card-top"><span>{c['age']} · {"2 урока" if free else c['length']}</span>{img}</div>
<h3 id="name-{key}">{display}</h3>{text}<span class="go">{'Начать' if free else 'Программа'} {arrow}</span></a>''')
    return f'''<section id="courses"><div class="heading"><h2>{'Уроки по курсам' if free else 'Курсы'}</h2>
<div class="switch" role="group" aria-label="Класс ребёнка"><button data-grade="all" aria-pressed="true">Все</button><button data-grade="junior" aria-pressed="false">1–4 класс</button><button data-grade="middle" aria-pressed="false">5–9 класс</button></div></div>
<div id="course-grid">{''.join(cards)}</div></section>'''


def home():
    hero = f'''<section class="hero" id="about"><div>
<div class="meta">Онлайн-школа для 1–9 классов</div>
<h1>Программирование<br><em>и ИИ для детей</em></h1>
<p>Дети создают игры, пишут код и учатся работать с нейросетями. Занятия с преподавателем онлайн два раза в неделю.</p>
<div class="actions"><a class="button" href="#trial">Бесплатный пробный урок {arrow}</a><a href="#courses">Выбрать курс</a></div>
</div><div class="portrait"><img src="assets/hero-student.webp" alt="Ученик за ноутбуком" fetchpriority="high"><img src="assets/pilot.svg" alt=""></div></section>'''
    tour = f'''<section id="free-courses" class="feature"><div><h2>Конструкторы игр</h2>
<p>Постройте лабиринт или придумайте свой звёздный дождь. В редакторе можно менять уровень и сразу проверять их в игре.</p>
<a class="button" href="free-courses.html#builder">Собрать игру {arrow}</a>
<a class="plain" href="free-courses.html#courses">Все бесплатные уроки</a></div>
<a class="preview" href="free-courses.html#builder" aria-label="Открыть редактор лабиринта">{preview()}</a></section>
<section id="how" class="how"><h2>Как проходит урок</h2>
<div><h3>Разбираем задачу</h3><p>Как сделать, чтобы дверь в игре открывалась только у того, кто нашёл ключ?</p></div>
<div><h3>Пишем код</h3><p>Ребёнок добавляет ключ и условие открытия двери. Преподаватель подсказывает, где искать ошибку.</p></div>
<div><h3>Проверяем игру</h3><p>Запускаем оба сценария, с ключом и без него. Если дверь открылась раньше времени, исправляем условие.</p></div></section>'''
    more = f'''<section id="reviews"><div class="heading"><h2>Отзывы учеников и родителей</h2>
<div class="scroll-buttons"><button data-scroll="-1" aria-label="Предыдущий отзыв">{arrow}</button><button data-scroll="1" aria-label="Следующий отзыв">{arrow}</button></div></div>
<div class="reviews" role="list" tabindex="0">{read('components/reviews.html')}</div></section>
<section class="faq" id="faq"><h2>Частые вопросы</h2><div>
<details><summary>С чего начать, если ребёнок ещё не писал код?</summary><p>Для младших школьников подойдут Scratch и Minecraft. С 9 лет можно попробовать Roblox Studio. На пробном уроке преподаватель поможет выбрать направление.</p></details>
<details><summary>Что приготовить к занятию?</summary><p>Компьютер или ноутбук с интернетом и микрофоном. До урока пришлём ссылку на встречу и поможем установить редактор.</p></details>
<details><summary>Чем бесплатные уроки отличаются от пробного?</summary><p>Бесплатные уроки ребёнок проходит самостоятельно. На пробном он встречается с преподавателем по видеосвязи и вместе с ним делает первый проект.</p></details>
<details><summary>Сколько занятий в курсе?</summary><p>В Scratch и Minecraft по 32 урока, в остальных курсах по 48. Занятия проходят два раза в неделю.</p></details>
</div></section>
<section id="blog"><div class="heading"><h2>Блог для родителей</h2><a class="plain" href="blog.html">Все статьи {arrow}</a></div>
<div class="articles"><a href="blog-choose-course.html"><img loading="lazy" src="assets/editorial/choose-course.svg" alt="">Как выбрать первый курс программирования</a>
<a href="blog-first-lesson.html"><img loading="lazy" src="assets/editorial/first-lesson.svg" alt="">Что подготовить к онлайн-уроку</a></div></section>'''
    shell('index','Программирование и ИИ для детей 1–9 классов','Онлайн-занятия в группе и индивидуально. Scratch, Minecraft, Roblox Studio, Unity и проекты с ИИ. Первый урок бесплатно.', hero+catalog()+tour+pricing()+more+form())


def course(c):
    key, name = c['id'], c['title']
    _, desc, equipment = intro[key]
    media = f'<div class="media {key}"><img fetchpriority="high" src="assets/{art.get(key,"")}" alt=""></div>'
    dialog = ''
    if key == 'scratch':
        media = read('components/scratch.html')
        dialog = '''<dialog id="scratch-project-dialog"><button class="dialog-close" aria-label="Закрыть">×</button><h3 id="scratch-project-dialog-title"></h3><p id="scratch-project-controls"></p><div id="scratch-player"></div><a id="scratch-project-original" target="_blank" rel="noopener">Открыть в Scratch</a></dialog>'''
    hero = f'''<section class="hero detail"><div><div class="meta">{c['age']} · {c['length']} · онлайн</div>
<h1>{name}</h1><p>{desc}</p><div class="actions"><a class="button" href="#trial">Пробный урок бесплатно {arrow}</a><a href="#program">Программа</a></div></div>{media}</section>'''
    items = []
    for i,(label,*topics) in enumerate(programs[key]):
        topics_html = ''.join(f'<li>{escape(t)}</li>' for t in topics)
        items.append(f'<details><summary><small>{i*4+1}–{i*4+4}</small>{escape(label)}</summary><ol start="{i*4+1}">{topics_html}</ol></details>')
    curriculum = f'''<section id="program" class="curriculum"><div><h2>Программа</h2>
<p>{c['length']}, два раза в неделю</p><h3>Что понадобится</h3><p>{equipment}</p></div><div>{''.join(items)}</div></section>'''
    samples = []
    for title,text,*scratch in projects[key]:
        action = ''
        image = ''
        if key == 'roblox':
            image = 'project-concepts/' + ('station','city','garden')[len(samples)] + '.jpg'
        if scratch:
            code = scratch[0]
            image = f"scratch-projects/{code}.png"
            action = f'<button data-project="{code}">Запустить</button> <a href="https://scratch.mit.edu/projects/{code}/#editor" target="_blank" rel="noopener">Код проекта</a>'
        thumb = f'<img src="assets/{image}" alt="" loading="lazy">' if image else ''
        samples.append(f'<article>{thumb}<h3>{title}</h3><p>{text}</p>{action}</article>')
    examples = f'''<section class="samples" id="results"><h2>Примеры проектов</h2><div>{''.join(samples)}</div>{dialog}</section>'''
    lessons = f'''<section class="invite" id="free-courses"><div><h2>Два бесплатных урока</h2><p>{c["lessons"][0]["title"]} · {c["lessons"][1]["title"]}</p></div><a class="button" href="free-{key}.html">Начать самостоятельно {arrow}</a></section>'''
    shell(key, name+' для детей',desc,hero+examples+curriculum+lessons+pricing(c['count'])+form(c),['scratch'] if key=='scratch' else [])


def preview():
    level = {40:'pilot',7:'star',18:'star',35:'star',**{i:'wall' for i in [3,5,11,13,16,21,24,25,26,32,34,42,47]}}
    return ''.join(f'<i class="{level.get(i,"")}"></i>' for i in range(50))


def hub():
    body = f'''<section class="free-top"><h1>Бесплатные уроки</h1>
<nav><a href="#builder">Конструкторы игр ↓</a><a href="#courses">12 уроков по курсам ↓</a></nav></section>
<section id="builder">{read("components/builder.html")}</section>'''
    shell('free-courses','Бесплатные уроки и конструкторы игр','Соберите игру в браузере или выберите пошаговый урок по одному из шести направлений.',body+catalog(True),['builder'])


def lesson_page(c):
    key, name = c['id'], c['title']
    tool = f'<a class="plain" href="{c["toolurl"]}" target="_blank" rel="noopener">{c["tooltext"]} ↗</a>' if c['toolurl'] else ''
    body = f'''<section class="study"><a class="plain" href="free-courses.html#courses">← Бесплатные уроки</a><h1>{name}</h1>
<p>{c['prepare']}</p>{tool}</section>
<div class="reader"><aside><nav>''' + ''.join(f'<a href="#lesson-{i}">{i}. {l["title"]}</a>' for i,l in enumerate(c['lessons'],1)) + '''
</nav><progress id="learning-progress" max="6" value="0" aria-label="Прогресс"></progress><p id="learning-status" role="status"></p>
<a class="plain" href="free-courses.html#builder">Конструкторы игр →</a></aside><div>'''
    for i, lesson in enumerate(c['lessons'],1):
        steps = []
        for j,(title,paragraphs) in enumerate(lesson['steps']):
            copy = ''.join(f'<p>{escape(p)}</p>' for p in paragraphs)
            if j == 1 and lesson.get('code'):
                copy += f'''<div class="lesson-snippet"><button data-copy="code-{i}" hidden>Скопировать</button>{lesson['language']}<pre><code id="code-{i}">{escape(lesson['code'])}</code></pre><span class="copy-feedback" role="status"></span></div>'''
            steps.append(f'<li><h3>{escape(title)}</h3>{copy}</li>')
        checks = ''.join(f'<label><input type="checkbox" data-lesson-check>{escape(t)}</label>' for t in lesson['checks'])
        source = f'<a class="plain" href="{lesson["source"]}" target="_blank" rel="noopener">{lesson["sourcename"]} ↗</a>' if lesson.get('source') else ''
        practice = f'<a class="plain" href="{lesson["practice"]}" target="_blank" rel="noopener">Задание на Code.org ↗</a>' if lesson.get('practice') else ''
        body += f'''<article id="lesson-{i}"><div class="meta">Урок {i} · {lesson['time']}</div>
<h2>{lesson['title']}</h2><p>{lesson['goal']}</p>{practice}<ol class="steps">{''.join(steps)}</ol>
<fieldset><legend>Проверьте результат</legend>{checks}</fieldset><p><strong>Ещё задание. </strong>{escape(lesson['challenge'])}</p>{source}</article>'''
    body += f'''</div></div><section class="invite"><h2>Занятия с преподавателем</h2><a class="button" href="{key}.html">Программа и цены {arrow}</a></section>'''
    shell('free-'+key,'Бесплатные уроки · '+name, c['lessons'][0]['goal'], body, ['content-pages'])


def build_school():
    home()
    hub()
    for c in courses:
        course(c)
        lesson_page(c)
    sync_footers()


if __name__ == '__main__':
    build_school()
