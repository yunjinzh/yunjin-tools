#!/usr/bin/env python3
"""Prepare the published Strata classroom for Pages without uploaded media."""
import argparse
import json
import shutil
from pathlib import Path

PROJECT = 'appgprj_6b0f5257aa548191a38270eec6e1cbf8'
ORIGINAL = 'https://strata-twin-classroom.yunjinzh.chatgpt.site'
PHOTO_FILES = [
    'arch/reference.webp', 'arch/room.mp4', 'arch/roomstill.jpg',
    'cores/pale.jpg', 'cores/pale-fracture.jpg',
    'cores/slate.jpg', 'cores/slate-fracture.jpg',
    'cores/oxide.jpg', 'cores/oxide-fracture.jpg', 'cores/tray-metal.jpg',
]


def prepare(source, output):
    source, output = Path(source).resolve(), Path(output).resolve()
    if output.exists():
        raise SystemExit('Use a new output directory; never overwrite a checkout.')
    shutil.copytree(source, output, ignore=lambda folder, names: [
        name for name in names
        if (Path(folder) / name).relative_to(source).as_posix() in PHOTO_FILES
    ])

    # These are original mesh definitions with user-photo bytes removed.
    specimen_path = source / 'specimen.js'
    if not specimen_path.exists():
        specimen_path = source / 'specimen.sanitized.js'
    specimen = specimen_path.read_text()
    prefix = '  const data = '
    start = specimen.index(prefix) + len(prefix)
    data, count = json.JSONDecoder().raw_decode(specimen[start:])
    if len(data['materials']) != 6:
        raise SystemExit('Unexpected specimen material schema; review the new source.')
    for material in data['materials'].values():
        material.pop('texture', None)
    specimen = (specimen[:start] + json.dumps(data, separators=(',', ':'))
                + specimen[start + count:])
    specimen = specimen.replace(
        '/* Rock-core study viewer. All specimen meshes and photographs are embedded. */',
        '/* Rock-core study viewer. Original meshes; uploaded photograph bytes removed. */')
    start = specimen.index('  function surface(name){')
    end = specimen.index('  function makeGPU(', start)
    specimen = specimen[:start] + '''  function surface(name){
    if(surfMap.has(name))return surfMap.get(name);
    // Illustrative grain, generated from code; no photograph is embedded or loaded.
    const cn=document.createElement('canvas');cn.width=cn.height=512;
    const ctx=cn.getContext('2d',{willReadFrequently:true});
    const pic=ctx.createImageData(512,512),base=tints[name.replace(/(Body|Face)$/,'')]||tints.pale;
    let seed=81371;
    for(let i=0;i<pic.data.length;i+=4){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const grain=((seed>>>24)/255-.5)*24;
      for(let c=0;c<3;c++)pic.data[i+c]=base[c]*255+grain;
      pic.data[i+3]=255;
    }
    ctx.putImageData(pic,0,0);
    const result=Promise.resolve({canvas:cn,pixels:pic.data});
    surfMap.set(name,result);return result;
  }
''' + specimen[end:]
    (output / 'specimen.js').write_text(specimen)
    (output / 'specimen.sanitized.js').unlink(missing_ok=True)

    scene = json.loads((source / 'scene.json').read_text())
    colors = {'pale': '#c9ad96', 'slate': '#757d78', 'oxide': '#896657', 'tray': '#343934'}
    for name, material in scene['materials'].items():
        if material.get('texture') in PHOTO_FILES:
            material.pop('texture')
            material['color'] = next((v for k, v in colors.items() if name.startswith(k)), '#777777')
    (output / 'scene.json').write_text(json.dumps(scene, separators=(',', ':')) + '\n')

    viewer = (source / 'viewer.js').read_text()
    original_resolver = 'return (window.FILE_ASSETS && window.FILE_ASSETS[path]) || path;'
    assert viewer.count(original_resolver) == 1
    viewer = viewer.replace(original_resolver,
        'return (window.FILE_ASSETS && window.FILE_ASSETS[path]) || '
        '(window.__resolveToolURL || String)(new URL(path, document.baseURI).href);')
    viewer = viewer.replace('const i = new Image();',
                            'const i = new Image();\n          i.crossOrigin = "anonymous";')
    (output / 'viewer.js').write_text(viewer)

    app = (source / 'app.js').read_text()
    start = app.index('  function reference(kind = "video") {')
    end = app.index('  function catalog()', start)
    app = app[:start] + '''  function reference() {
    shell('reference', '空间档案', '现场对照',
      '<div class="sidecol"><p>实拍照片与教室环拍保留在原站，可在原站查看现场资料。</p>'+
      '<div class="actions"><button class="btn" id="openSource">打开原站查看</button>'+
      '<button class="btn" id="refgo">查看改造布局</button></div></div>');
    $('#openSource').onclick = () => window.open(''' + json.dumps(ORIGINAL) + ''', '_blank', 'noopener,noreferrer');
    $('#refgo').onclick = () => mapDialog();
  }
''' + app[end:]
    app = app.replace(
        '展品按照片中的颜色与完整程度分组。岩性、孔号和取样深度有待实物编录确认。',
        '近观颜色与颗粒为教学示意。岩性、孔号和取样深度有待实物编录确认。')
    (output / 'app.js').write_text(app)
    for path in PHOTO_FILES:
        assert not (output / path).exists(), path
    assert 'data:image/jpeg;base64,' not in specimen
    print(json.dumps({'project': PROJECT, 'excluded_media': len(PHOTO_FILES),
                      'removed_embedded_photographs': 6, 'output': str(output)}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', required=True, help='Original saved-commit dist directory')
    parser.add_argument('--output', required=True, help='New, separate output directory')
    args = parser.parse_args()
    prepare(args.source, args.output)
