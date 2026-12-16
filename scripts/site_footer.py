"""Keep the shared footer embedded in every public page, including without JavaScript."""
from pathlib import Path
import re
from site_metrics import with_metrics

ROOT = Path(__file__).resolve().parents[1]
STYLE_VERSION = '20261216-2'
FOOTER = (ROOT / 'components/footer.html').read_text(encoding='utf-8').strip()
PATTERN = re.compile(r'<footer\b[^>]*class="(?:footer(?:\s[^"]*)?|scratch-footer wrap)"[^>]*>.*?</footer>', re.S)


def sync_footers():
    changed = []
    pages = sorted(ROOT.glob('*.html'))
    for path in pages:
        html = original = path.read_text(encoding='utf-8')
        if path.name == 'privacy.html':
            html = re.sub(r'<footer class="policy-source">(.*?)</footer>', r'<aside class="policy-source">\1</aside>', html, flags=re.S)
        count = len(PATTERN.findall(html))
        if count == 1:
            html = PATTERN.sub(lambda _: FOOTER, html)
        elif count == 0 and path.name == 'privacy.html':
            html = html.replace('</main>', '</main>\n    ' + FOOTER, 1)
        else:
            raise ValueError(f'{path.name}: expected one site footer, found {count}')
        html = with_metrics(html)
        html = re.sub(r'href="style\.css(?:\?[^"\s]*)?"', f'href="style.css?v={STYLE_VERSION}"', html)
        if html != original:
            path.write_text(html, encoding='utf-8', newline='')
            changed.append(path.name)
    print(f'Shared footer: {len(pages)} pages checked, {len(changed)} updated.')
    return changed


if __name__ == '__main__':
    sync_footers()
