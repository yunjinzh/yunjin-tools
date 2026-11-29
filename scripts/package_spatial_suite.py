#!/usr/bin/env python3
"""Preserve the four original standalone tools as deterministic offline ZIPs."""
import argparse
from pathlib import Path
import zipfile


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, default=Path('sources/m157/dist'))
    parser.add_argument('--output', type=Path, default=Path('web/m157'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    original = ("down.href='./'+tool+'.html';down.download=tool+'.html';"
                "down.textContent='下载 HTML';down.title='下载可双击打开的单文件离线工具'")
    adapted = ("down.href='./'+tool+'.zip';down.download=tool+'.zip';"
               "down.textContent='下载离线 ZIP';down.title='解压后双击 HTML，打开单文件离线工具'")
    for name in ['index', 'world', 'scout', 'nature', 'lines']:
        source = args.source / f'{name}.html'
        text = source.read_text(encoding='utf-8')
        if text.count(original) != 1:
            raise ValueError(f'{source}: unexpected upstream download code')
        (args.output / source.name).write_text(text.replace(original, adapted), encoding='utf-8')
        if name == 'index':
            continue
        info = zipfile.ZipInfo(source.name, date_time=(2020, 1, 1, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        with zipfile.ZipFile(args.output / f'{name}.zip', 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
            archive.writestr(info, source.read_bytes(), compresslevel=9)
    print('Packaged four original standalone HTML tools; adapted online download links.')


if __name__ == '__main__':
    main()
