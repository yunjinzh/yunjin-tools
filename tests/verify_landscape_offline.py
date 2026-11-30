"""Verify and extract the ZIP actually downloaded by the landscape browser check."""
import base64
import hashlib
import io
import json
from pathlib import Path
import re
import sys
import zipfile

from PIL import Image

root = Path(__file__).resolve().parents[1]
archive, destination = map(Path, sys.argv[1:])
mapping = json.loads((root / 'web/m161/migration-assets.json').read_text())
expected = root / mapping['landscape-archive-offline.zip']
payload = archive.read_bytes()
assert payload == expected.read_bytes(), 'Downloaded ZIP differs from the imported artifact'
with zipfile.ZipFile(io.BytesIO(payload)) as bundle:
    assert bundle.testzip() is None, 'ZIP CRC failure'
    assert bundle.namelist() == ['城与地形_三维展馆_离线版.html']
    html_bytes = bundle.read(bundle.namelist()[0])
html = html_bytes.decode('utf-8')
assert 'Permission is hereby granted' in html, 'Three.js license was not preserved'
assert '__YUNJIN_TOOL__' not in html, 'Offline package contains the Pages runtime'
embedded = {}
for mime, data in re.findall(r'data:([^;"\s]+);base64,([A-Za-z0-9+/=]+)', html):
    decoded = base64.b64decode(data, validate=True)
    embedded[hashlib.sha256(decoded).hexdigest()] = mime
    if mime.startswith('image/'):
        with Image.open(io.BytesIO(decoded)) as picture:
            picture.load()
source_map = json.loads((root / 'sources/m161/migration-assets.json').read_text())
media = {rel: target for rel, target in source_map.items() if rel.endswith(('.webp', '.woff'))}
assert len(media) == 130, 'Expected 128 exhibit images, hero and font'
for rel, target in media.items():
    assert hashlib.sha256((root / target).read_bytes()).hexdigest() in embedded, rel
assert len(embedded) == 130, 'Unexpected or missing offline media'
destination.parent.mkdir(parents=True, exist_ok=True)
destination.write_bytes(html_bytes)
print(json.dumps({'bytes': len(payload), 'sha256': hashlib.sha256(payload).hexdigest(),
                  'html_bytes': len(html_bytes), 'images': 129, 'font': 1, 'zip_crc': True}))
