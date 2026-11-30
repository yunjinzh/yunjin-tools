#!/usr/bin/env python3
"""Prepare the saved Terraforma static site for the shared Pages asset store."""
import argparse
from pathlib import Path
import shutil


def prepare(source, output):
    source, output = source.resolve(), output.resolve()
    if source == output or source.is_relative_to(output) or output.is_relative_to(source):
        raise ValueError('Keep the original source separate from its deployment adaptation')
    script = (source / 'app.js').read_text()
    original = "asset=n=>window.TERRA_LOCAL?.[n]||new URL(n,document.baseURI).href"
    adapted = "asset=n=>window.TERRA_LOCAL?.[n]||(window.__resolveToolURL||String)(new URL(n,document.baseURI).href)"
    if script.count(original) != 1:
        raise ValueError('Unexpected saved Terraforma asset resolver')
    geometry = (source / 'geometry.js').read_text()
    dimensions = 'dx=width*k,dy=height*k;'
    aligned = 'dx=Math.fround(width*k),dy=Math.fround(height*k);'
    if geometry.count(dimensions) != 1:
        raise ValueError('Unexpected saved Terraforma model dimensions')
    shutil.copytree(source, output, dirs_exist_ok=True)
    (output / 'app.js').write_text(script.replace(original, adapted, 1))
    # The base mesh is Float32. Clip against exactly the same bounds so that
    # serialization does not collapse a sub-ULP boundary sliver into four faces.
    (output / 'geometry.js').write_text(geometry.replace(dimensions, aligned, 1))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', required=True, type=Path)
    parser.add_argument('--output', required=True, type=Path)
    args = parser.parse_args()
    prepare(args.source, args.output)
    print('Prepared Terraforma; original source preserved.')
