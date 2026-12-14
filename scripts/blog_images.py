"""Illustration mapping for individual article pages; catalog covers use SVG."""
ARTICLE_IMAGES = {
    'choose-course': ('family-learning', 'Ребёнок обсуждает свой проект со взрослым'),
    'first-lesson': ('creative-workspace', 'Подготовленное рабочее место для онлайн-занятия'),
    'notice-progress': ('project-journey', 'Путь от первых блоков к самостоятельному проекту'),
    'support-at-home': ('family-learning', 'Взрослый поддерживает ребёнка во время работы над идеей'),
    'motivation': ('project-journey', 'Маленькие шаги и новые идеи на пути обучения'),
    'group-or-individual': ('family-learning', 'Внимание к интересу ребёнка при выборе формата'),
    'ai-for-projects': ('ai-creative-lab', 'Творческая мастерская с изображениями, видео и кодом'),
    'build-portfolio': ('project-journey', 'Проекты постепенно складываются в портфолио'),
    'workspace': ('creative-workspace', 'Удобное место с ноутбуком, наушниками и папками проектов'),
    'games-to-development': ('ai-creative-lab', 'От визуальной идеи к собственному цифровому миру'),
}


def article_image(article):
    name, alt = ARTICLE_IMAGES[article['slug']]
    return f'assets/editorial/illustrations/{name}.png', alt
