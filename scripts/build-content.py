"""Render the blog and six free lesson pages as standalone static HTML."""
import json
import math
import re
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VERSION = "20261207-5"
ARTICLES = json.loads((ROOT / "content/articles.json").read_text(encoding="utf-8"))
COURSES = json.loads((ROOT / "content/lessons.json").read_text(encoding="utf-8"))
ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>'
ICONS = [
    '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z"/>',
    '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m9 8 7 4-7 4Z"/>',
    '<path d="M5 3h12l3 3v15H5Z M9 9h7M9 13h7M9 17h4"/>',
    '<path d="m9 4 11 8-11 8Z M4 5v14"/>',
]


def header():
    links = '<a href="index.html">На главную</a><a href="index.html#courses">Курсы</a><a href="free-courses.html">Бесплатные уроки</a><a href="blog.html">Блог</a>'
    return f'''<a class="skip" href="#content-main">Перейти к содержимому</a>
<header class="header wrap"><a class="brand" href="index.html" aria-label="Prestige.code — на главную"><img class="brand-mark" src="assets/logo-mark.svg" alt="" width="44" height="44"/><span>prestige<span class="brand-code">.code</span></span></a><nav class="scratch-nav" aria-label="Навигация">{links}</nav><details class="scratch-menu"><summary>Меню<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary><nav aria-label="Меню">{links}<a href="index.html#trial">Пробный урок</a></nav></details><a class="button header-cta" href="index.html#trial">Пробный урок</a></header>'''


def footer(active):
    entries = [('index.html', 'Главная'), ('free-courses.html', 'Уроки'), ('blog.html', 'Блог'), ('index.html#trial', 'Пробный урок')]
    dock = ''.join(f'<a href="{href}"'+(' aria-current="page"' if i == active else '')+(' class="dock-cta"' if i == 3 else '')+f'><svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[i]}</svg><span>{label}</span></a>' for i, (href, label) in enumerate(entries))
    return f'''<footer class="scratch-footer wrap"><a class="brand" href="index.html"><img class="brand-mark" src="assets/logo-mark.svg" alt="" width="40" height="40"/><span>prestige<span class="brand-code">.code</span></span></a><div><a href="index.html#courses">Все курсы</a><a href="free-courses.html">Бесплатные уроки</a><a href="blog.html">Блог</a><a href="privacy.html">Политика обработки данных</a></div><span>© 2026 Prestige.code</span></footer><nav class="mobile-dock" aria-label="Основные разделы">{dock}</nav>'''


def page(filename, title, description, body, active=2, extra_class=''):
    html = f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/><meta name="theme-color" content="#6034ee"/><title>{escape(title)} | Prestige.code</title><meta name="description" content="{escape(description, quote=True)}"/><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"/><link rel="stylesheet" href="style.css?v={VERSION}"/><link rel="stylesheet" href="scratch.css?v={VERSION}"/><link rel="stylesheet" href="content-pages.css?v={VERSION}"/><script src="content-pages.js?v={VERSION}" defer></script></head><body class="content-page has-mobile-dock {extra_class}">{header()}<main id="content-main">{body}</main>{footer(active)}</body></html>'''
    (ROOT / filename).write_text(html, encoding="utf-8")


def breadcrumbs(items):
    return '<nav class="scratch-breadcrumb wrap" aria-label="Хлебные крошки"><a href="index.html">Главная</a>' + ''.join('<span aria-hidden="true">/</span>'+ (f'<a href="{href}">{escape(label)}</a>' if href else f'<span aria-current="page">{escape(label)}</span>') for href, label in items) + '</nav>'


def minutes(article):
    text = article['intro'] + ' '.join(title+' '+' '.join(paragraphs) for title, paragraphs in article['sections'])
    return max(2, math.ceil(len(text.split()) / 180))


def article_card(article, featured=False):
    return f'''<article class="journal-card{' journal-featured' if featured else ''}" data-category="{escape(article['category'])}" data-search="{escape(article['title']+' '+article['intro'], quote=True)}"><a href="blog-{article['slug']}.html"><div class="journal-cover"><img src="assets/editorial/{article['slug']}.svg" alt="" width="640" height="380" loading="lazy"/></div><div class="journal-card-copy"><div class="journal-meta"><span>{article['category']}</span><small>{minutes(article)} мин чтения</small></div><h2>{article['title']}</h2><p>{article['intro']}</p><span class="journal-read">Читать статью {ARROW}</span></div></a></article>'''


def build_art():
    folder = ROOT / 'assets/editorial'
    folder.mkdir(exist_ok=True)
    palettes = {'lavender': ('#ede4ff', '#6034ee', '#dcff57'), 'mint': ('#e4f3cd', '#6034ee', '#ffbc9b'), 'peach': ('#ffe7d7', '#6034ee', '#c4e3bf')}
    labels = ['Идея → курс', 'Первый урок', 'Было → стало', 'Попробуем?', 'Новая идея', 'Свой темп', 'Идея + ИИ', 'Мой проект', 'Всё на месте', 'Создаю сам']
    for i, article in enumerate(ARTICLES):
        bg, ink, pop = palettes[article['theme']]
        svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="640" height="380" viewBox="0 0 640 380"><rect width="640" height="380" fill="{bg}"/><circle cx="560" cy="30" r="190" fill="{pop}" opacity=".55"/><circle cx="50" cy="370" r="150" fill="none" stroke="{ink}" stroke-opacity=".12" stroke-width="2"/><g transform="translate(120 65) rotate(-6 190 120)"><rect x="9" y="12" width="390" height="240" rx="24" fill="{ink}" opacity=".13"/><rect width="390" height="240" rx="24" fill="white"/><path d="M0 40h390" stroke="{bg}" stroke-width="2"/><circle cx="25" cy="22" r="4" fill="{ink}"/><circle cx="40" cy="22" r="4" fill="{pop}"/><circle cx="55" cy="22" r="4" fill="{bg}"/><text x="195" y="143" font-family="Arial,sans-serif" font-size="72" font-weight="700" text-anchor="middle" fill="{ink}">{escape(article['symbol'])}</text><text x="195" y="200" font-family="Arial,sans-serif" font-size="23" font-weight="700" text-anchor="middle" fill="{ink}">{labels[i]}</text></g><circle cx="518" cy="282" r="39" fill="{ink}"/><path d="m503 282 10 10 19-22" stroke="{pop}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'''
        (folder / (article['slug']+'.svg')).write_text(svg, encoding='utf-8')


def build_blog():
    categories = list(dict.fromkeys(a['category'] for a in ARTICLES))
    filters = '<button type="button" data-blog-filter="all" aria-pressed="true">Все статьи</button>' + ''.join(f'<button type="button" data-blog-filter="{cat}" aria-pressed="false">{cat}</button>' for cat in categories)
    hero = '''<section class="journal-hero wrap"><div><p class="content-eyebrow">РОДИТЕЛЯМ О ТОМ, ЧТО ВАЖНО</p><h1>Растём вместе<br />с их <span>идеями.</span></h1><p>Как выбрать курс, поддержать интерес и заметить первые результаты. Понятно, спокойно, с примерами.</p></div><div class="journal-hero-art" aria-hidden="true"><span class="journal-orbit">✳</span><div><small>ВОПРОС РОДИТЕЛЯ</small><b>А что он уже<br />умеет создавать?</b></div><span class="journal-answer">Давайте разберёмся ↗</span><span class="journal-ten">10 <small>статей</small></span></div></section>'''
    controls = f'''<div class="journal-controls wrap" data-blog-controls hidden><div class="journal-filters" aria-label="Темы статей">{filters}</div><label class="journal-search">Найти статью<input type="search" id="blog-search" placeholder="Например, первый урок" autocomplete="off"/></label><p class="journal-filter-status" id="blog-filter-status" role="status">Показано статей: 10</p></div>'''
    cards = '<section class="journal-list wrap" aria-label="Статьи для родителей">'+''.join(article_card(a, i == 0) for i, a in enumerate(ARTICLES))+'<p class="journal-empty" id="blog-empty" hidden>По этому запросу статей нет. Попробуйте другую тему или сбросьте поиск.</p></section>'
    page('blog.html', 'Блог для родителей', '10 статей о выборе курса программирования, первом уроке, мотивации, прогрессе, ИИ и проектах детей.', hero+controls+cards+cta('Начните с маленького проекта', 'Выберите направление и попробуйте два бесплатных урока вместе с ребёнком.', 'free-courses.html', 'Открыть бесплатные уроки'), extra_class='journal-page')
    for i, article in enumerate(ARTICLES):
        toc = ''.join(f'<a href="#part-{j+1}"><span>0{j+1}</span>{escape(title)}</a>' for j, (title, _) in enumerate(article['sections']))
        sections = ''.join(f'<section id="part-{j+1}"><h2>{escape(title)}</h2>'+''.join('<p>'+escape(p)+'</p>' for p in paragraphs)+'</section>' for j, (title, paragraphs) in enumerate(article['sections']))
        next_article = ARTICLES[(i + 1) % len(ARTICLES)]
        body = breadcrumbs([('blog.html', 'Блог'), (None, article['category'])])
        body += f'''<article class="parent-article wrap"><header class="article-heading theme-{article['theme']}"><div class="journal-meta"><span>{article['category']}</span><small>{minutes(article)} мин чтения · Материал Prestige.code</small></div><h1>{article['title']}</h1><p>{article['intro']}</p></header><div class="article-layout"><aside class="article-rail"><details class="article-contents" open><summary>В этой статье</summary><nav aria-label="Содержание статьи">{toc}</nav></details><a class="article-rail-link" href="free-courses.html">Попробовать бесплатно {ARROW}</a></aside><div class="article-prose">{sections}<aside class="article-takeaway"><span>МОЖНО ПОПРОБОВАТЬ СЕГОДНЯ</span><p>{article['takeaway']}</p><a href="{article['link']}">{article['linktext']} {ARROW}</a></aside><a class="article-next" href="blog-{next_article['slug']}.html"><small>ЧИТАТЬ ДАЛЬШЕ</small><b>{next_article['title']}</b>{ARROW}</a></div></div></article>'''
        page('blog-'+article['slug']+'.html', article['title'], article['intro'], body, extra_class='article-page')


def cta(title, text, href, label):
    return f'<section class="content-cta wrap"><div><h2>{title}</h2><p>{text}</p></div><a class="button" href="{href}">{label} {ARROW}</a></section>'


def build_lessons():
    for course in COURSES:
        slug = course['id']
        paid = course.get('coursepage', slug+'.html')
        title = course['title']
        outline = ''.join(f'<a href="#lesson-{i+1}"><span>0{i+1}</span><b>{lesson["title"]}</b><small>{lesson["time"]}</small>{ARROW}</a>' for i, lesson in enumerate(course['lessons']))
        hero = f'''<section class="lesson-hero wrap theme-{course['theme']}"><div><p class="content-eyebrow">{title.upper()} / БЕСПЛАТНЫЕ УРОКИ</p><h1>Первые шаги.<br /><span>Свой результат.</span></h1><p>{course['description']}</p><div class="lesson-hero-badges"><span>2 урока</span><span>{course['age']}</span><span>В своём темпе</span></div></div><div class="lesson-hero-visual"><img src="{course['image']}" alt="{title}" width="500" height="320"/><span>Идея → практика → проект</span></div></section><nav class="lesson-outline wrap" aria-label="Два бесплатных урока">{outline}</nav>'''
        tool = f'<a href="{course["toolurl"]}" target="_blank" rel="noopener noreferrer">{course["tooltext"]} {ARROW}</a>' if course['toolurl'] else ''
        prep = f'''<aside class="lesson-preparation wrap"><div><h2>Перед началом</h2><p>{course['prepare']}</p>{tool}</div><div class="lesson-progress"><label for="learning-progress">Отмечайте выполненные пункты</label><progress id="learning-progress" max="6" value="0">0 из 6</progress><span id="learning-status" role="status">Выполнено 0 из 6</span></div></aside>'''
        blocks = []
        for i, lesson in enumerate(course['lessons']):
            steps = []
            for j, (heading, paragraphs) in enumerate(lesson['steps']):
                snippet = ''
                if j == 1 and lesson.get('code'):
                    snippet_id = f'snippet-{slug}-{i+1}'
                    snippet = f'''<div class="lesson-snippet"><div><span>{lesson['language']}</span><button type="button" data-copy="{snippet_id}" hidden>Скопировать</button></div><pre><code id="{snippet_id}">{escape(lesson['code'])}</code></pre><p class="copy-feedback" role="status" hidden></p></div>'''
                steps.append('<li><h3>'+heading+'</h3>'+''.join('<p>'+escape(p)+'</p>' for p in paragraphs)+snippet+'</li>')
            checks = ''.join(f'<label><input type="checkbox" data-lesson-check/><span>{escape(check)}</span></label>' for check in lesson['checks'])
            source = f'<p class="lesson-reference">Справка по инструменту: <a href="{lesson["source"]}" target="_blank" rel="noopener noreferrer">{lesson["sourcename"]}</a></p>' if lesson.get('source') else ''
            practice = f'<a class="button lesson-practice" href="{lesson["practice"]}" target="_blank" rel="noopener noreferrer">Открыть практику на Code.org {ARROW}</a>' if lesson.get('practice') else ''
            next_link = '<a class="lesson-next" href="#lesson-2">Перейти ко второму уроку '+ARROW+'</a>' if i == 0 else f'<a class="lesson-next" href="{paid}">Посмотреть полную программу {ARROW}</a>'
            blocks.append(f'''<article class="free-lesson wrap" id="lesson-{i+1}"><header class="free-lesson-heading"><span>УРОК 0{i+1}</span><h2>{lesson['title']}</h2><small>{lesson['time']} · ориентир для практики</small></header><div class="free-lesson-layout"><aside class="lesson-goal"><span>ЧТО ПОЛУЧИТСЯ</span><p>{lesson['goal']}</p>{practice}</aside><div class="lesson-body"><ol class="lesson-steps">{''.join(steps)}</ol><fieldset class="lesson-checks"><legend>Проверьте результат</legend>{checks}</fieldset><aside class="lesson-challenge"><h3>Сделайте по-своему</h3><p>{lesson['challenge']}</p></aside>{source}{next_link}</div></div></article>''')
        page('free-'+slug+'.html', 'Два бесплатных урока: '+title, course['description'], breadcrumbs([('free-courses.html', 'Бесплатные уроки'), (None, title)])+hero+prep+''.join(blocks)+cta('Продолжим с преподавателем?', 'На бесплатном пробном занятии ребёнок создаст первый проект. Дальше — программа курса и собственные идеи.', paid+'#trial', 'На бесплатный пробный урок'), active=1, extra_class='lesson-page')
    hub_cards = []
    aliases = {'scratch': ['algorithms'], 'minecraft': ['minecraft-loops'], 'roblox': ['roblox-code']}
    for course in COURSES:
        legacy = ''.join(f'<span class="legacy-anchor" id="{a}" aria-hidden="true"></span>' for a in aliases.get(course['id'], []))
        titles = ''.join('<li>'+lesson['title']+'</li>' for lesson in course['lessons'])
        hub_cards.append(f'''<article class="lesson-course-card theme-{course['theme']}" id="{course['id']}">{legacy}<a href="free-{course['id']}.html"><div class="lesson-course-top"><span>{course['age']} · 2 урока</span><span class="lesson-course-arrow">{ARROW}</span></div><img src="{course['image']}" alt="" width="180" height="120" loading="lazy"/><h2>{course['title']}</h2><ol>{titles}</ol><span class="lesson-course-start">Начать бесплатно {ARROW}</span></a></article>''')
    hub = '''<section class="lessons-hub-hero wrap"><div><p class="content-eyebrow">ПОПРОБУЙТЕ СВОЮ ИДЕЮ</p><h1>Шесть направлений.<br /><span>Двенадцать первых шагов.</span></h1><p>По два бесплатных урока на каждый курс. Выбирайте, создавайте и находите то, к чему хочется вернуться.</p></div><span aria-hidden="true">{ }<i>✳</i></span></section>'''
    page('free-courses.html', 'Бесплатные уроки по шести курсам', '12 бесплатных пошаговых уроков: Scratch, Minecraft, Roblox, Unity, ИИ в программировании и создании игр. По два урока на отдельной странице каждого курса.', hub+'<section class="lesson-catalog wrap" aria-label="Выбрать курс">'+''.join(hub_cards)+'</section>'+cta('Первый проект — вместе с преподавателем', 'Если хочется попробовать с поддержкой, приходите на бесплатное пробное занятие.', 'index.html#trial', 'Записаться бесплатно'), active=1, extra_class='lessons-hub-page')


if __name__ == '__main__':
    build_art()
    build_blog()
    build_lessons()
    print('Rendered blog, 10 articles, lesson catalog and 6 pages with 12 lessons.')
