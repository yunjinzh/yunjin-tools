#!/usr/bin/env python3
"""Prepare the saved static viewer without its user-uploaded reference plan."""
import argparse
from pathlib import Path
import re
import shutil


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, required=True, help='Original dist directory')
    parser.add_argument('--output', type=Path, required=True, help='Separate adapted static directory')
    args = parser.parse_args()
    if args.source.resolve() == args.output.resolve():
        raise ValueError('Keep original source separate from the deployment adaptation')
    shutil.copytree(args.source, args.output, dirs_exist_ok=True,
                    ignore=shutil.ignore_patterns('floorplan-reference.png'))
    # Remove an earlier copy if reusing a staging output directory.
    for file in args.output.rglob('floorplan-reference.png'):
        file.unlink()
    script = args.output / 'viewer.js'
    text = script.read_text(encoding='utf-8')
    # The saved esbuild bundle uses escaped Unicode in the image alt text.
    old = r'<img alt="[^"]+" id="sourceImg" src="assets/floorplan-reference\.png">'
    new = ('<p>原始户型图请在原站查看。</p><a class="subBtn" '
           'href="https://nanshu-apartment-431.yunjinzh.chatgpt.site" '
           'target="_blank" rel="noopener noreferrer">打开原站</a>')
    if len(re.findall(old, text)) != 1:
        raise ValueError('Unexpected upstream reference-image dialog')
    script.write_text(re.sub(old, lambda _: new, text), encoding='utf-8')
    print('Prepared static viewer; uploaded reference image excluded.')


if __name__ == '__main__':
    main()
