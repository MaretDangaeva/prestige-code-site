"""Use the published course layouts and replace their pricing section."""
from html.parser import HTMLParser
from pathlib import Path
import re
from site_metrics import with_metrics

ROOT = Path(__file__).resolve().parents[1]


class PriceSection(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=False)
        self.html = html
        self.lines = html.splitlines(keepends=True)
        self.depth = 0
        self.start = None
        self.end = None
        self.feed(html)

    def position_offset(self):
        line, column = self.getpos()
        return sum(map(len, self.lines[:line - 1])) + column

    def handle_starttag(self, tag, attrs):
        if tag != 'section':
            return
        if dict(attrs).get('id') == 'prices':
            self.start = self.position_offset()
            self.depth = 1
        elif self.depth:
            self.depth += 1

    def handle_endtag(self, tag):
        if tag == 'section' and self.depth:
            self.depth -= 1
            if self.depth == 0:
                self.end = self.position_offset() + len('</section>')


def build_course(course, pricing, version):
    slug = course['id']
    html = (ROOT / 'components/courses' / (slug + '.html')).read_text('utf8')
    section = PriceSection(html)
    if section.start is None or section.end is None:
        raise ValueError(f'{slug}: pricing section is missing')
    prices = pricing(course['count']).replace(
        '<section id="prices">', '<section id="prices" class="wrap scratch-section">')
    html = html[:section.start] + prices + html[section.end:]
    html = re.sub(r'<script src="enquiry[^"]*" defer></script>', '', html)
    html = html.replace('</head>', f'<link rel="stylesheet" href="pricing.css?v={version}"><script defer src="app.js?v={version}"></script></head>')
    html = re.sub(r'(<script[^>]+src="[^"]+\.js)\?[^"]*', rf'\1?v={version}', html)
    html = re.sub(r'(href="[^"]+\.css)\?[^"]*', rf'\1?v={version}', html)
    html = html.replace('method="post" id="trial-form"', 'method="dialog" data-preview id="trial-form"')
    html = html.replace('<input ', '<input class="ym-disable-keys" ')
    html = re.sub(r'<label for="[^"]+-format">.*?</label>',
                  lambda _: (ROOT / 'components/format-choice.html').read_text('utf8').strip(),
                  html, flags=re.S)
    html = html.replace('<p class="form-status" id="form-status" role="status" hidden></p>', '<p class="form-status" id="form-status" role="status">Предпросмотр формы. Отправка отключена.</p>')
    html = '\n'.join(line.rstrip() for line in html.splitlines()) + '\n'
    (ROOT / (slug + '.html')).write_text(with_metrics(html), 'utf8')
