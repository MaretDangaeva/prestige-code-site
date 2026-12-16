"""Maintain the production homepage design with the requested content changes."""
import re
from pathlib import Path
from site_metrics import with_metrics

ROOT = Path(__file__).resolve().parents[1]


def build_home(pricing, version):
    html = (ROOT / 'components/home-base.html').read_text('utf8')
    html = re.sub(r'<section class="how\b.*?</section>', '', html, flags=re.S)
    html = html.replace('href="#how"', 'href="#prices"')
    html = html.replace('Хорошие<br /><span class="text-teal">вопросы</span>', 'Часто <span class="text-teal">спрашивают</span>')
    html = html.replace('Посмотреть форматы', 'Форматы и цены')
    features = [
        ('4 года обучаем детей', 'Обучаем школьников программированию и работе над проектами.'),
        ('Практикующие разработчики', 'Преподаватели — программисты. Объясняют код на рабочих примерах.'),
        ('ИИ как рабочий инструмент', 'Учим проверять ответы нейросетей и применять ИИ в проектах.'),
        ('Подход под уровень ребёнка', 'Подбираем задачи по опыту и интересам ребёнка. До 10 учеников в группе.'),
    ]
    icons = ['&lt;/&gt;', '{ }', '↗', '✓']
    cards = ''.join(f'<article class="{"benefit-featured" if i == 1 else ""}"><span class="benefit-icon" aria-hidden="true">{icons[i]}</span><h3>{title}</h3><p>{text}</p></article>' for i, (title, text) in enumerate(features))
    html = re.sub(r'<div class="benefits">.*?</div>\s*<div class="benefit-cta">', '<div class="benefits">'+cards+'</div><div class="benefit-cta">', html, flags=re.S)
    about = re.search(r'<section\s+class="about\b.*?</section>', html, flags=re.S).group()
    html = html.replace(about, '', 1)
    html = html.replace('<section class="resources wrap section"', about+'<section class="resources wrap section"', 1)
    prices = pricing().replace('<section id="prices">', '<section id="prices" class="wrap section home-prices">')
    html = html.replace('<section class="faq wrap section"', prices+'<section class="faq wrap section"', 1)
    html = re.sub(r'<script src="enquiry[^"]*" defer></script>', '', html)
    html = re.sub(r'<script src="app.js[^"]*" defer></script>', f'<script src="home.js?v={version}" defer></script><script src="app.js?v={version}" defer></script>', html)
    html = html.replace('</head>', f'<link rel="stylesheet" href="home-update.css?v={version}"><link rel="stylesheet" href="pricing.css?v={version}"></head>')
    html = html.replace('<body', '<body class="production-home"', 1)
    html = html.replace('<form method="post" id="trial-form" class="trial-form">', '<form method="dialog" id="trial-form" class="trial-form ym-disable-keys" data-preview>')
    html = html.replace('<input ', '<input class="ym-disable-keys" ')
    html = html.replace('<p class="form-status" id="form-status" role="status" hidden></p>', '<p class="form-status" id="form-status" role="status">Предпросмотр формы. Отправка отключена.</p>')
    html = html.replace('href="free-scratch.html"', 'href="games/spider-man-platformer/"')
    html = html.replace('href="free-minecraft.html"', 'href="games/doodle-jump/"')
    html = html.replace('Первая игра в Scratch', 'Платформер с паутиной').replace('Уроки Minecraft', 'Doodle Jump')
    html = html.replace('Бесплатные <span class="text-teal">курсы</span>', 'Бесплатные <span class="text-teal">уроки</span>')
    html = html.replace('href="free-courses.html"', 'href="free-courses.html#courses"')
    html = '\n'.join(line.rstrip() for line in html.splitlines())+'\n'
    (ROOT / 'index.html').write_text(with_metrics(html), 'utf8')
