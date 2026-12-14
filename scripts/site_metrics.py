"""Embed the shared counter once in both generated and maintained pages."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
METRICS = (ROOT / 'components/metrika.html').read_text(encoding='utf-8').strip()


def with_metrics(html):
    html = re.sub(r'\s*<!-- Yandex\.Metrika counter -->.*?<!-- /Yandex\.Metrika counter -->\s*(?:<script src="attribution\.js[^\"]*"></script>\s*)?', '', html, flags=re.S)
    html = re.sub(r'(<body\b[^>]*>)', lambda m: m[1] + '\n' + METRICS + '\n', html, count=1)
    return html
