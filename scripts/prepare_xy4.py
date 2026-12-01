#!/usr/bin/env python3
"""Prepare the saved XY-4 viewer without uploaded survey media or photo crops."""
import argparse
import json
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
PROJECT = 'appgprj_6b0ee34aad048191b29b5c01ab1a4549'
ORIGINAL = 'https://xy4-core-drilling-workshop.yunjinzh.chatgpt.site'

# These schematic textures contain no source-photo pixels or measured readings.
SCHEMATICS = """
function schematicTexture(key){
 const colors={'env-floor':'#aaa99c','env-lime':'#c6c6b7','env-weatherwall':'#aaa89b','env-treebelt':'#56634c','dial-a':'#ecebdc','dial-b':'#ecebdc',plate:'#252d28',shift:'#252d28'};
 if(!Object.hasOwn(colors,key))return null;
 const c=document.createElement('canvas');c.width=c.height=256;
 const x=c.getContext('2d');x.fillStyle=colors[key];x.fillRect(0,0,256,256);
 if(key.startsWith('dial-')){
  x.strokeStyle='#414c42';x.lineWidth=3;
  for(let i=0;i<=20;i++){const a=Math.PI*(.8+i*.07);x.beginPath();x.moveTo(128+Math.cos(a)*91,128+Math.sin(a)*91);x.lineTo(128+Math.cos(a)*(i%5?81:71),128+Math.sin(a)*(i%5?81:71));x.stroke();}
  x.lineWidth=5;x.beginPath();x.moveTo(128,128);x.lineTo(80,78);x.stroke();
  x.fillStyle='#414c42';x.font='22px sans-serif';x.textAlign='center';x.fillText('示意',128,186);
 }else if(key==='plate'||key==='shift'){
  x.strokeStyle='#e5dfbe';x.lineWidth=5;x.strokeRect(8,8,240,240);
  x.fillStyle='#e5dfbe';x.font='bold 44px sans-serif';x.textAlign='center';x.fillText(key==='plate'?'XY-4':'挡位',128,105);x.font='24px sans-serif';x.fillText('示意',128,171);
 }
 return new THREE.CanvasTexture(c);
}
"""


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f'Unexpected upstream code: {old[:70]}')
    return text.replace(old, new, 1)


def replace_function(text, name, following, replacement):
    pattern = rf'function {name}\([^\n]*\)\{{.*?\n\}}\n(?={re.escape(following)})'
    text, count = re.subn(pattern, lambda _: replacement + '\n', text, flags=re.S)
    if count != 1:
        raise ValueError(f'Unexpected upstream function: {name}')
    return text


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, required=True, help='Original dist directory')
    parser.add_argument('--output', type=Path, required=True, help='Separate adapted static directory')
    args = parser.parse_args()
    source, output = args.source.resolve(), args.output.resolve()
    if source == output or source in output.parents or output in source.parents:
        raise ValueError('Keep source and deployment directories separate')
    exclusions = set(json.loads((ROOT/'sync/config.json').read_text())['source_file_exclusions'][PROJECT]['web'])
    shutil.copytree(source, output, dirs_exist_ok=True, ignore=lambda directory, names: [
        name for name in names if (Path(directory)/name).relative_to(source).as_posix() in exclusions])
    for rel in exclusions:
        (output/rel).unlink(missing_ok=True)
    media = output/'media.js'
    assets = json.loads(media.read_text().strip().removeprefix('const ASSET=').removesuffix(';'))
    media.write_text('const ASSET='+json.dumps({k:v for k,v in assets.items() if v not in exclusions}, ensure_ascii=False)+';\n')
    app = output/'application.js'
    text = app.read_text()
    text = f'const ORIGINAL_SITE={json.dumps(ORIGINAL)};\n'+SCHEMATICS+text
    text = replace_once(text, "const url=ASSET[key];if(!url)throw Error('纹理未打包 '+key);", "const generated=schematicTexture(key);if(generated){generated.colorSpace=THREE.SRGBColorSpace;generated.wrapS=generated.wrapT=THREE.RepeatWrapping;generated.repeat.set(rx,ry);texCache.set(id,generated);return generated;}\n const url=ASSET[key];if(!url)throw Error('纹理未打包 '+key);")
    text = replace_once(text, 'cabinet(-3.88,-3.85,.88,1.93,true);', 'cabinet(-3.88,-3.85,.88,1.93,false);')
    text = replace_function(text, 'comparePhoto', '\nconst STATIONS=', 'function comparePhoto(){showMedia(S.photo);}')
    start = text.index('function archiveThumb(')
    end = text.index('function rangeUI()', start)
    text = text[:start]+"function refSection(){return '<section class=\"section\"><h3>现场对照</h3><p class=\"notes\">照片、视频与实拍叠合请在原站查看。</p><button class=\"secondary\" data-action=\"openOriginal\">打开原站实拍档案 ↗</button></section>';}\n"+text[end:]
    text = replace_function(text, 'showMedia', 'function actions', '''function showMedia(i,open=true){
 S.photo=i;const dialog=$('archive');if(open&&!dialog.open)dialog.showModal();
 $('mediaViewer').innerHTML='<div class="original-media"><p>现场照片、巡视视频与实拍叠合请在原站查看。</p><button class="primary" data-action="openOriginal">打开原站实拍档案 ↗</button></div>';
 $('filmstrip').hidden=true;$('mediaFooter').textContent='三维拆解、车间漫游与识件练习可继续在本页使用。';
}''')
    text = replace_once(text, 'function actions(a){', "function actions(a){\n if(a==='openOriginal'){window.open(ORIGINAL_SITE,'_blank','noopener,noreferrer');return;}")
    text = replace_once(text, "document.documentElement.style.setProperty('--poster','url(\"'+ASSET.photo7+'\")');", "document.documentElement.style.setProperty('--poster','none');")
    text = replace_once(text, '外观依据七张现场照片及一段巡视视频，', '本页表盘、标牌及部分环境材质为简化示意。外观依据七张现场照片及一段巡视视频，')
    app.write_text(text)
    css = output/'style.css'
    css.write_text(css.read_text()+'\n#archive .archive-body{display:block}#archive .original-media{padding:32px;color:#f1f2e8;line-height:1.7;text-align:center}#archive .original-media button{margin-top:18px}#archive #mediaFooter{padding:16px 22px;font-size:14px}\n')
    print(f'Prepared XY-4 viewer; {len(exclusions)} uploaded media/photo-crop paths excluded.')


if __name__ == '__main__':
    main()
