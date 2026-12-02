#!/usr/bin/env python3
"""Adapt the saved Pangu drill manual for Pages without uploaded field photos."""
import argparse
import json
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
PROJECT = 'appgprj_6b0f7cdda5648191820aaf14401b84da'
ORIGINAL = 'https://pangu-drill-atlas.yunjinzh.chatgpt.site'


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f'Unexpected upstream code: {old[:70]}')
    return text.replace(old, new, 1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, required=True, help='Original dist directory')
    parser.add_argument('--output', type=Path, required=True, help='Separate static directory')
    args = parser.parse_args()
    source, output = args.source.resolve(), args.output.resolve()
    if source == output or source in output.parents or output in source.parents:
        raise ValueError('Keep source and deployment directories separate')
    exclusions = set(json.loads((ROOT/'sync/config.json').read_text())['source_file_exclusions'][PROJECT]['web'])
    shutil.copytree(source, output, dirs_exist_ok=True, ignore=lambda directory, names: [
        name for name in names if (Path(directory)/name).relative_to(source).as_posix() in exclusions])
    for rel in exclusions:
        (output/rel).unlink(missing_ok=True)
    app = output/'app.js'
    text = app.read_text()
    text = replace_once(text, 'function asset(path){return pkt?.files[path]||path}',
                        'function asset(path){return pkt?.files[path]||(window.__resolveToolURL||String)(new URL(path,document.baseURI).href)}')
    text = replace_once(text, "gallery([['photos/ref1.jpg','正面全景'],['photos/ref2.jpg','导轨与动力头'],['photos/ref3.jpg','整机侧视与型号']])",
                        "'<p>现场照片请在原站资料索引查看。</p><button class=\"control\" data-original-photo=\"1\">打开原站实拍资料 ↗</button>'")
    text = replace_once(text, 'if(d.mode){if(!view)return;mode(d.mode);return}',
                        "if(d.originalPhoto){window.open('"+ORIGINAL+"','_blank','noopener,noreferrer');return}\n if(d.mode){if(!view)return;mode(d.mode);return}")
    text = replace_once(text, 'const im=new Image();im.src=asset(path);',
                        "const im=new Image();im.crossOrigin='anonymous';im.src=asset(path);")
    text = replace_once(text, '离线文件内置模型、实拍及文字。标有 ↗ 的厂家原始页需要网络。',
                        '本页提供模型、教学文字与三维图版。现场照片请在资料索引中打开原站查看；标有 ↗ 的外部资料需要网络。')
    app.write_text(text)
    print(f'Prepared Pangu drill manual; {len(exclusions)} uploaded photo paths excluded.')


if __name__ == '__main__':
    main()
