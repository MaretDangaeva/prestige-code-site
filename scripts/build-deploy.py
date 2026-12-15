"""Package only public website files, without sources, exports or private settings."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import hashlib
import json
import time
from site_footer import sync_footers

sync_footers()

root = Path(__file__).resolve().parents[1]
output = root / 'outputs' / 'hosting'
output.mkdir(parents=True, exist_ok=True)
files = sorted(p for p in root.iterdir() if p.is_file() and p.suffix in {'.html', '.css', '.js'})
files += sorted(p for p in (root / 'assets').rglob('*') if p.is_file())
files += sorted(p for p in (root / 'games').rglob('*.html'))
files += sorted(p for p in (root / 'api').rglob('*.php') if p.is_file())
archive = output / 'prestige-code-deploy.zip'
manifest = {}
with ZipFile(archive, 'w', ZIP_DEFLATED) as bundle:
    for file in files:
        relative = file.relative_to(root).as_posix()
        info = ZipInfo(relative, date_time=time.localtime(file.stat().st_mtime)[:6])
        info.create_system = 3
        info.external_attr = (0o100644 << 16)
        info.compress_type = ZIP_DEFLATED
        bundle.writestr(info, file.read_bytes())
        manifest[relative] = hashlib.sha256(file.read_bytes()).hexdigest()
(output / 'manifest.json').write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding='utf-8')
print(f'{archive}: {len(files)} public files, {archive.stat().st_size} bytes')
