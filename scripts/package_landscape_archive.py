#!/usr/bin/env python3
"""Prepare the saved landscape gallery and its self-contained offline download."""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import re
import shutil
import zipfile


ARCHIVE = 'landscape-archive-offline.zip'
HTML_NAME = '城与地形_三维展馆_离线版.html'
SCRIPTS = ['three.js', 'shell.js', 'canvas-room.js', 'engine.js', 'museum.js', 'media/catalog.js']


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError('Unexpected saved gallery markup: ' + old[:90])
    return text.replace(old, new, 1)


def data_url(path, mime):
    return 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def prepare(source, output):
    source, output = source.resolve(), output.resolve()
    if source == output or output.is_relative_to(source) or source.is_relative_to(output):
        raise ValueError('Keep the source and deployment adaptation in separate directories')
    original = (source / 'index.html').read_text()
    catalog = (source / 'media/catalog.js').read_text()
    works = json.loads(catalog.removeprefix('window.EXHIBITS = ').strip().removesuffix(';'))
    ids = [work['id'] for work in works]
    if len(set(ids)) != len(ids) or not ids:
        raise ValueError('Missing or duplicate gallery exhibit IDs')
    media = {f'{kind}/{ident:03d}': data_url(source / f'media/{kind}/{ident:03d}.webp', 'image/webp')
             for ident in ids for kind in ['art', 'hd']}
    font = data_url(source / 'serif.woff', 'font/woff')
    css = replace_once((source / 'museum.css').read_text(), 'url(serif.woff)', 'url(' + font + ')')
    standalone = replace_once(original, '<link rel="stylesheet" href="museum.css">', '<style>' + css + '</style>')
    standalone = replace_once(standalone, 'src="entrance.webp"', 'src="' + data_url(source / 'entrance.webp', 'image/webp') + '"')
    policy = "default-src 'none'; img-src data: blob:; font-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'; object-src 'none'"
    standalone = replace_once(standalone, '<head>', '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">')
    for file in SCRIPTS:
        code = (source / file).read_text()
        if file == 'media/catalog.js':
            code = 'window.MUSEUM_MEDIA=' + json.dumps(media, ensure_ascii=False, separators=(',', ':')) + ';\n' + code
        code = re.sub(r'</script', lambda _: r'<\/script', code, flags=re.I)
        standalone = replace_once(standalone, '<script src="' + file + '"></script>', '<script>' + code + '</script>')
    shutil.copytree(source, output, dirs_exist_ok=True)
    archive = output / ARCHIVE
    entry = zipfile.ZipInfo(HTML_NAME, date_time=(2020, 1, 1, 0, 0, 0))
    entry.external_attr = 0o644 << 16
    with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as bundle:
        bundle.writestr(entry, standalone.encode(), compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    script = (source / 'museum.js').read_text()
    pattern = r"async function offline\(\)\{[\s\S]*?\n\}\nbind\('offlineGuide',offline\)"
    replacement = """async function offline(){
 const a=document.createElement('a');a.href='landscape-archive-offline.zip';a.download='landscape-archive-offline.zip';a.click();
 note('解压下载的 ZIP 后，打开其中的 HTML 即可离线参观。');
}
bind('offlineGuide',offline)"""
    if len(re.findall(pattern, script)) != 1:
        raise ValueError('Unexpected saved gallery download function')
    script = re.sub(pattern, lambda _: replacement, script)
    # The gallery creates cards with innerHTML, so DOM src setters alone cannot
    # resolve its generated paths to the repository's shared asset store.
    script = replace_once(script,
                          "return window.MUSEUM_MEDIA?.[key]||'media/'+key+'.webp'",
                          "return window.MUSEUM_MEDIA?.[key]||(window.__resolveToolURL||((url)=>url))('media/'+key+'.webp')")
    (output / 'museum.js').write_text(script)
    online = replace_once(original, '下载单文件展馆，用桌面浏览器打开即可断网参观。',
                          '下载并解压离线 ZIP，用桌面浏览器打开其中的 HTML 即可断网参观。')
    (output / 'index.html').write_text(online)
    return {'archive': ARCHIVE, 'html': HTML_NAME, 'exhibits': len(works), 'embedded_images': len(media) + 1,
            'archive_bytes': archive.stat().st_size, 'html_bytes': len(standalone.encode()),
            'sha256': hashlib.sha256(archive.read_bytes()).hexdigest()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, required=True)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    print(json.dumps(prepare(args.source, args.output), ensure_ascii=False))


if __name__ == '__main__':
    main()
