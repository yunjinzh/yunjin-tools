(()=>{
'use strict';
const $=id=>document.getElementById(id), $$=s=>Array.from(document.querySelectorAll(s)), asset=n=>window.TERRA_LOCAL?.[n]||(window.__resolveToolURL||String)(new URL(n,document.baseURI).href);
for(const el of $$('[data-icon]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={ivory:'象牙白',clay:'陶土',slate:'青石'},defaults={size:160,base:3,building:1,relief:1,mode:'city',nozzle:.4,quality:'standard'};
const view=new ReliefView($('viewport'));let p={...defaults},color='ivory',mode='model',model=null,record=null,version=0,job=null,dirty=false,delay=null,noticeTimer=null,working=false;
const sampleArea=(sample,mode)=>({name:sample.name,mode,bounds:terraGeo.square(...sample.center,sample.widthMeters),polygon:null});
const areaMap=new AreaMap(area=>run(area,true),notify,which=>{if(which&&which!==p.mode){p.mode=which;p.relief=which==='terrain'?1.5:1;syncControls();}});
const cache=new Map();
function notify(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').hidden=true,4800);}
function openDialog(title,html){$('dlgTitle').textContent=title;$('dlgBody').innerHTML=html;if(!$('dialog').open)$('dialog').showModal();}
function closeDialog(){$('dialog').close();}
$('dlgClose').onclick=closeDialog;$('dialog').onclick=e=>{if(e.target===$('dialog')){const r=$('dialog').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();}};
function activateTab(next){
  if(working)return;
  const wasMap=mode==='map';mode=next;const map=next==='map';
  if(wasMap&&!map&&record){p={...record.settings};dirty=false;syncControls();}$('stage').classList.toggle('mapping',map);
  for(const id of ['map','mapPanel','mapFooter'])$(id).hidden=!map;
  $('viewTab').classList.toggle('on',!map);$('mapTab').classList.toggle('on',map);
  if(map&&record)areaMap.open({...record.area,mode:p.mode});else view.render();status();
}
$('viewTab').onclick=()=>activateTab('model');
function edit(){if(working)return;if(dirty)restore();activateTab('map');}
$('mapTab').onclick=edit;$('editArea').onclick=edit;$('locationThumb').onclick=edit;
$('fitBtn').onclick=()=>view.reset();$('wireBtn').onclick=()=>{if(model)$('wireBtn').classList.toggle('on',view.setWire());};
$('fullBtn').onclick=async()=>{const stage=$('stage');try{if(document.fullscreenElement)await document.exitFullscreen();else if(stage.requestFullscreen)await stage.requestFullscreen();else stage.classList.toggle('pseudoFull');}catch{stage.classList.toggle('pseudoFull');}};
window.addEventListener('keydown',e=>{if(e.key==='Escape')$('stage').classList.remove('pseudoFull');});
$('homeNav').onclick=()=>{activateTab('model');window.scrollTo({top:0,behavior:'smooth'});};
function geoText([lat,lon]){const x=((lon+180)%360+360)%360-180;return Math.abs(lat).toFixed(4)+'° '+(lat<0?'S':'N')+'   '+Math.abs(x).toFixed(4)+'° '+(x<0?'W':'E');}
function range(id,value,text){const el=$(id);el.value=value;el.style.setProperty('--pct',((value-+el.min)/(+el.max- +el.min)*100)+'%');$(id+'Out').textContent=text;}
function syncControls(){const city=p.mode==='city';$('cityMode').classList.toggle('on',city);$('terrainMode').classList.toggle('on',!city);$('cityMode').setAttribute('aria-pressed',city);$('terrainMode').setAttribute('aria-pressed',!city);
  range('size',p.size,p.size+' mm');range('base',p.base,p.base.toFixed(1)+' mm');const val=city?p.building:p.relief;range('gain',val,val.toFixed(1)+' ×');$('gainLabel').textContent=city?'建筑高度倍率':'地形高度倍率';
  $('quality').value=p.quality;$('nozzle').value=String(p.nozzle).replace(/^0/,'');for(const b of $$('.swatch')){b.classList.toggle('on',b.dataset.color===color);b.setAttribute('aria-pressed',b.dataset.color===color);}}
function markDirty(){dirty=true;$('exportBtn').disabled=true;$('exportHint').textContent='参数已更改，正在更新模型…';}
function schedule(){clearTimeout(delay);if(!record)return;if(mode==='map'){status();return;}invalidate();markDirty();delay=setTimeout(()=>run(record.area,false),170);}
for(const [id,key]of [['size','size'],['base','base'],['gain','auto']]){$(id).oninput=e=>{p[key==='auto'?(p.mode==='city'?'building':'relief'):key]=+e.target.value;syncControls();schedule();};}
for(const [id,which] of [['cityMode','city'],['terrainMode','terrain']])$(id).onclick=()=>{if(which===p.mode)return;p.mode=which;if(which==='terrain'&&p.relief===1)p.relief=1.5;syncControls();schedule();};
$('quality').onchange=e=>{p.quality=e.target.value;schedule();};$('nozzle').onchange=e=>{p.nozzle=+e.target.value;schedule();};$('bed').onchange=$('bedZ').onchange=()=>status();
for(const b of $$('.swatch'))b.onclick=()=>{color=b.dataset.color;syncControls();view.setColor(color);};
$('resetBtn').onclick=()=>{p={...defaults,mode:p.mode,relief:p.mode==='terrain'?1.5:1};color='ivory';$('bed').value='220';$('bedZ').value='250';$('format').value='3mf';syncControls();view.setColor(color);schedule();};
const within=(b,outer)=>b[0]>=outer[0]-1e-8&&b[1]>=outer[1]-1e-8&&b[2]<=outer[2]+1e-8&&b[3]<=outer[3]+1e-8;
function invalidate(){version++;if(job){job.abort?.abort();job.worker?.terminate();job.reject?.(new DOMException('cancelled','AbortError'));job=null;}working=false;$('busy').hidden=true;}
function restore(){clearTimeout(delay);invalidate();if(record){p={...record.settings};dirty=false;syncControls();status();}}
$('cancelBuild').onclick=()=>{restore();notify('已取消，保留上一次生成的模型。');};
async function getData(area,settings,signal,update){
  if(within(area.bounds,ATLAS_SAMPLE.bounds))return ATLAS_SAMPLE;
  if(settings.mode==='terrain'&&within(area.bounds,ATLAS_FUJI.bounds))return ATLAS_FUJI;
  const res=settings.quality==='fine'?220:settings.quality==='draft'?72:145;
  const key=area.bounds.map(n=>n.toFixed(7)).join('/')+'_'+settings.mode+'_'+res;
  if(cache.has(key))return cache.get(key);
  let data;
  try{data=await AtlasData.load({bounds:area.bounds,mode:settings.mode,resolution:res,signal,onProgress:update});}
  catch(e){if(signal.aborted)throw e;if(within(area.bounds,ATLAS_FUJI.bounds)){data={...ATLAS_FUJI,warnings:['建筑服务不可用，已使用内置富士山真实高程生成地形。']};}else throw e;}
  if(cache.size>7)cache.delete(cache.keys().next().value);cache.set(key,data);return data;
}
function compute(task,req){
  return new Promise((resolve,reject)=>{
    const worker=task.worker=new Worker(asset('worker.js'),{type:'module'});task.reject=reject;
    worker.onmessage=e=>{worker.terminate();task.worker=null;task.reject=null;e.data.ok?resolve(e.data.result):reject(Error(e.data.error));};
    worker.onerror=e=>{worker.terminate();task.worker=null;task.reject=null;reject(Error(e.message||'几何计算引擎未能加载，请刷新后重试。'));};
    worker.postMessage({geo:asset('geometry.js'),manifold:asset('vendor/manifold.js'),wasm:asset('vendor/manifold.wasm'),req});
  });
}
async function run(area,change){
  clearTimeout(delay);invalidate();const key=version,task=job={abort:new AbortController()};working=true;markDirty();const settings={...p};
  $('busyText').textContent='正在读取选区数据…';$('busy').hidden=false;const progress=t=>{if(version===key)$('busyText').textContent=t;};
  try{
    const data=await getData(area,settings,task.abort.signal,progress);if(key!==version)return;
    progress('正在合并实体并检查网格边界…');
    const next=await compute(task,{bounds:area.bounds,polygon:area.polygon||null,settings,data:{dem:data.dem,buildings:settings.mode==='city'?data.buildings:[]}});
    if(key!==version)return;
    if(!next.stats.faces||!next.stats.manifold)throw Error('模型未通过闭合网格检查。');
    record={area:{...area,mode:settings.mode},settings,data};model=next;working=false;dirty=false;job=null;$('busy').hidden=true;
    if(change){activateTab('model');view.reset();}view.setModel(model);updateDisplay();
    if((data.warnings||[]).length&&change){const list=data.warnings;openDialog('选区数据说明',list.map(x=>'<p>'+esc(x)+'</p>').join('')+'<button id="warnOk" class="primary dialogAction">查看模型</button>');$('warnOk').onclick=closeDialog;}
  }catch(e){if(key!==version)return;restore();openDialog('此次生成未完成','<p>'+esc(e.message||'请重新选择范围后再试。')+'</p><p>上一次成功生成的模型仍可预览和导出。</p><button class="outline dialogAction" id="retryBtn">重新生成此选区</button>');$('retryBtn').onclick=()=>{closeDialog();p={...settings};syncControls();run(area,change);};}
}
function status(){
  if(mode==='map'){ $('exportBtn').disabled=true;$('exportHint').textContent='确认地图范围后点击“生成模型”';return;}
  if(!model||dirty||working)return;
  const s=model.stats,bed=+$('bed').value,large=Math.max(s.dx,s.dy)>bed+.02||s.dz>+$('bedZ').value+.02;
  $('exportBtn').disabled=false;$('exportHint').classList.toggle('warn',large);
  $('exportHint').innerHTML='<i></i>'+(large?'模型超出打印机成形空间':s.manifold?'闭合网格已校验':'网格待检查')+' · '+s.dx.toFixed(0)+' × '+s.dy.toFixed(0)+' × '+s.dz.toFixed(1)+' mm';
}
let thumbRaster;
function miniMap(){
  if(!record)return;
  const el=$('miniMap'),c=el.getContext('2d'),w=el.width,h=el.height,[west,south,east,north]=record.area.bounds;
  c.clearRect(0,0,w,h);c.fillStyle='#20353b';c.fillRect(0,0,w,h);
  const city=within(record.area.bounds,ATLAS_SAMPLE.bounds),g=record.data.dem;
  if(city&&thumbRaster?.complete&&thumbRaster.naturalWidth){
    const [aw,as,ae,an]=ATLAS_SAMPLE.bounds,ww=thumbRaster.width,hh=thumbRaster.height,merc=l=>Math.log(Math.tan((90+l)*Math.PI/360)),rectW=(east-west)/(ae-aw)*ww*1.65,rectH=rectW*h/w;
    const x=((west+east)*.5-aw)/(ae-aw)*ww-rectW/2,y=(merc(an)-merc((north+south)*.5))/(merc(an)-merc(as))*hh-rectH/2;c.drawImage(thumbRaster,x,y,rectW,rectH,0,0,w,h);
  }else if(g){
    const z=(x,y)=>TerraGeometry.sample(g,(west+east)/2+(east-west)*(x/w-.5)*1.65,(north+south)/2-(north-south)*(y/h-.5)*1.65);
    for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3){const slope=(z(x+3,y)-z(x,y))-(z(x,y+3)-z(x,y)),a=Math.min(85,Math.max(-27,slope*.8));c.fillStyle='rgb('+[48,72,68].map(v=>Math.round(v+a)).join(',')+')';c.fillRect(x,y,3,3);}
  }
  c.strokeStyle='#8be9c6';c.fillStyle='#71cfa51e';c.lineWidth=3;const points=record.area.polygon||[[west,south],[east,south],[east,north],[west,north]];
  const dims=TerraGeometry.metric(record.area.bounds);const px=w/1.65,py=city?px*dims[1]/dims[0]:h/1.65;
  c.beginPath();points.forEach(([lon,lat],i)=>{const x=w/2+((lon-west)/(east-west)-.5)*px,y=h/2-(.5-(north-lat)/(north-south))*py;i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();c.fill();c.stroke();
}
function updateDisplay(){const a=record.area,s=model.stats, dims=TerraGeometry.metric(a.bounds);$('placeTitle').textContent=a.name.split(' · ').pop();$('placeCoords').textContent=geoText(terraGeo.mid(a.bounds));$('areaName').textContent=a.name;
  $('geoDims').textContent=Math.min(...dims)>990?(dims[0]/1000).toFixed(1)+' × '+(dims[1]/1000).toFixed(1)+' km':Math.round(dims[0])+' × '+Math.round(dims[1])+' m';
  $('scaleText').textContent='1 : '+Math.round(s.scale).toLocaleString('en-US');$('faceText').textContent=s.faces.toLocaleString('en-US');$('stageScale').textContent='单位 mm';
  $('liveLabel').textContent=view.r?'实时模型':'软件渲染';miniMap();status();}
function specs(obj){return obj.map(([a,b])=>'<div class="spec"><span>'+esc(a)+'</span><b>'+esc(b)+'</b></div>').join('');}
function sampleDialog(){openDialog('模型样本','<div class="sampleCards">'+[[ATLAS_SAMPLE,'nyc','城市建筑 · 1.2 km'],[ATLAS_FUJI,'fuji','地形浮雕 · 20 km']].map(([s,id,tag])=>'<button class="sampleCard" data-preset="'+id+'"><img alt="" src="'+esc(asset('assets/'+id+'-thumb.webp'))+'"><b>'+esc(s.name)+'</b><small>'+tag+'</small></button>').join('')+'</div><p style="margin-top:12px">两个样区均已内置真实地理数据，可直接调整参数并导出。</p>');
  for(const el of $$('.sampleCard'))el.onclick=()=>{const city=el.dataset.preset==='nyc';closeDialog();p={...p,mode:city?'city':'terrain',relief:city?1:1.5};syncControls();run(sampleArea(city?ATLAS_SAMPLE:ATLAS_FUJI,p.mode),true);};}
$('samplesNav').onclick=sampleDialog;
$('sliceBtn').onclick=()=>{if(model&&!dirty&&!working)TerraSlices.show(model,openDialog);else notify('等待模型更新后即可查看分层。');};
$('guideNav').onclick=()=>openDialog('使用指南','<h3>选择位置</h3><p>在“地图选区”搜索地名或输入“纬度, 经度”。移动取景框，或在地图上依次点击矩形对角、多边形顶点，点击“生成模型”。</p><h3>观察与调校</h3><p>拖动旋转模型，滚轮或双指缩放。键盘方向键可旋转，Home 键复位。主要尺寸均按毫米显示。城市模式可调建筑倍率，地形模式可放大高差。</p><h3>切片与打印</h3><p>优先选择 3MF，可保存毫米单位与单色材质。使用 STL 时在切片器中选择毫米。将平底朝下，核对热床尺寸和首层预览，再检查塔尖、狭窄屋顶能否生成连续走线。</p><h3>数据范围</h3><p>地图支持南北纬 85° 范围，单次选区长边 20 m 至 220 km。建筑适合街区级范围。两处内置样区可离线使用，其他区域需要联网。</p>');
function sourceTags(data){return (data.sources||[]).map(x=>typeof x==='string'?x:x.name).join(' / ');}
$('sourceBtn').onclick=()=>{
  const d=record?.data;if(!d)return;const links=(d.sources||[]).map(src=>typeof src==='string'?'<p>'+esc(src)+'</p>':'<p><a href="'+esc(src.url)+'" target="_blank" rel="noopener">'+esc(src.name)+'</a>'+(src.detail?'<br>'+esc(src.detail):'')+'</p>').join('');
  openDialog('当前模型的数据来源','<h3>'+esc(record.area.name)+'</h3>'+links+'<h3>建模说明</h3><p>建筑按轮廓和屋顶高度生成，内院按孔洞处理。高度可来自数据记录、楼层换算或缺省估值。地形来自 DEM 采样网格。</p>'+
  (d.warnings||[]).map(s=>'<p class="warning">'+esc(s)+'</p>').join('')+'<p style="margin-top:12px"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OSM 授权</a> · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">高程来源清单</a> · <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a></p>');};
function report(exports=false){if(!model||dirty||working)return notify('等待当前模型更新后即可检查。');const s=model.stats,fmt=$('format').value.toUpperCase(),bed=+$('bed').value,oversize=Math.max(s.dx,s.dy)>bed+.02;
  const extra=(record.data.warnings||[]).map(w=>'<p class="warning">'+esc(w)+'</p>').join('');
  openDialog(exports?'导出打印模型':'打印检查','<p><b class="good">✓ 网格闭合检查通过</b>　'+s.faces.toLocaleString('en-US')+' 个三角面</p>'+specs([
    ['当前模型',record.area.name],['成品尺寸',[s.dx,s.dy,s.dz].map(n=>n.toFixed(1)).join(' × ')+' mm'],['底板厚度',p.base.toFixed(1)+' mm'],['热床平面占用',oversize?'超出 '+bed+' mm 热床':'适配 '+bed+' × '+bed+' mm'],['打印高度',s.dz>+$('bedZ').value?'超出 '+$('bedZ').value+' mm 限高':'在 '+$('bedZ').value+' mm 限高内'],['建筑数量',s.buildings+' 个，其中 '+s.estimated+' 个估高'],['网格体积',(s.volume/1000).toFixed(1)+' cm³']])+
    (s.thin?'<p class="warning">'+s.thin+' 个建筑轮廓的外包框窄边小于 '+(p.nozzle*2).toFixed(1)+' mm，请在切片预览检查细节。</p>':'')+
    (oversize?'<p class="warning">当前尺寸超出热床，请缩小成品长边或更换热床设置。</p>':'')+(s.dz>+$('bedZ').value?'<p class="warning">模型超出打印高度，请降低倍率或缩小成品尺寸。</p>':'')+extra+
    '<p style="margin-top:10px">'+(fmt==='STL'?'STL 使用毫米坐标。导入时请选择毫米，平底朝下。':'3MF 保存毫米单位和当前单色材质。导入切片器后检查首层与细部走线。')+'</p>'+
    (exports?'<button class="primary dialogAction" id="downloadNow">'+icon('download')+' 下载 '+fmt+'</button>':''));
  if(exports)$('downloadNow').onclick=download;}
$('checkNav').onclick=()=>report(false);$('exportBtn').onclick=()=>report(true);
async function download(){if(dirty||working||!model)return;const btn=$('downloadNow');btn.disabled=true;btn.textContent='正在打包…';await new Promise(r=>setTimeout(r,26));try{
  const format=$('format').value,bytes=format==='stl'?TerraExport.stl(model):TerraExport.threeMF(model,{name:record.area.name,description:geoText(terraGeo.mid(record.area.bounds))+' | '+sourceTags(record.data),material:labels[color],hex:terraPalette[color]});
  const url=URL.createObjectURL(new Blob([bytes],{type:format==='stl'?'model/stl':'application/vnd.ms-package.3dmanufacturing-3dmodel+xml'}));const link=document.createElement('a');link.href=url;link.download=record.area.name.replace(/[^\p{L}\p{N}._-]+/gu,'-').slice(0,55)+'_'+p.size+'mm.'+format;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);closeDialog();notify(format.toUpperCase()+' 打印文件已生成。');
  }catch(e){btn.disabled=false;btn.textContent='重新下载';notify('导出失败：'+e.message);}}
function unpack(s,T){const bytes=Uint8Array.from(atob(s),c=>c.charCodeAt(0)),v=fflate.unzlibSync(bytes);return new T(v.buffer,v.byteOffset,v.byteLength/T.BYTES_PER_ELEMENT);}
const baked=window.TERRA_INITIAL,initial=sampleArea(ATLAS_SAMPLE,'city');p={...defaults};syncControls();
model={vertices:unpack(baked.v,Float32Array),indices:unpack(baked.i,Uint32Array),stats:baked.stats};record={area:initial,settings:{...p},data:ATLAS_SAMPLE};
view.setModel(model);updateDisplay();thumbRaster=new Image();thumbRaster.onload=miniMap;thumbRaster.src=window.TERRA_LOCAL?.mapImage||'assets/manhattan-map.webp';
})();
