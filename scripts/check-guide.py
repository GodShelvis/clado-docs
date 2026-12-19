"""Run after the VitePress build to catch stale releases, links and plugin ZIPs."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json
import re
import zipfile

base = Path(__file__).resolve().parents[1]
docs = base / 'docs'
dist = docs / '.vitepress/dist'
pages = list(dist.rglob('*.html'))
assert pages, 'Run npm run docs:build first'
errors = []
checked = set()


class Links(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key not in {'href', 'src'} or not value:
                continue
            url = urlsplit(value)
            if url.scheme or url.netloc or not url.path:
                continue
            route = unquote(url.path)
            if route.startswith('/clado-docs/'):
                dest = dist / route[len('/clado-docs/'):]
            elif route.startswith('/'):
                errors.append((file.name, value))
                continue
            else:
                dest = file.parent / route
            checked.add(dest)
            if not any(p.is_file() for p in (dest, Path(str(dest) + '.html'), dest / 'index.html')):
                errors.append((file.name, value))


for file in pages:
    text = file.read_text()
    Links().feed(text)
    assert 'Code snippet not found' not in text, file
    if file.name == 'development.html':
        assert 'clado-plugin-sdk.js' in text and 'guide.card-check' in text, file

for file in docs.rglob('*.md'):
    if '.vitepress' in file.parts or 'node_modules' in file.parts:
        continue
    path = file.relative_to(docs)
    other = docs / (Path(*path.parts[1:]) if path.parts[0] == 'en' else 'en' / path)
    assert other.is_file(), other
    if file.parent.name == 'plugins':
        for block in re.findall(r'```json\n(.*?)\n```', file.read_text(), re.S):
            json.loads(block)

for folder in (base / 'examples').iterdir():
    if not folder.is_dir():
        continue
    manifest = json.loads((folder / 'clado-plugin.json').read_text())
    grants = set()
    for item in manifest['contributes']:
        assert (folder / item['entry']).is_file(), item
        grants.update(item['permissions'])
    assert set(manifest['permissions']) == grants, folder
    with zipfile.ZipFile(dist / 'downloads' / (folder.name + '.zip')) as archive:
        files = {f.relative_to(folder.parent).as_posix(): f.read_bytes()
                 for f in folder.rglob('*') if f.is_file()}
        assert files == {n: archive.read(n) for n in archive.namelist() if not n.endswith('/')}, folder

assert not errors, errors[:10]
print(f'{len(pages)} HTML pages, {len(checked)} local targets, bilingual pages and plugin archives verified')
