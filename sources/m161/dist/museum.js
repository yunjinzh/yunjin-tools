(() => {
'use strict';
const $=id=>document.getElementById(id),all=Array.from(window.EXHIBITS||[]),byId=new Map(all.map(w=>[w.id,w])),pad=id=>String(id).padStart(3,'0');
const icon=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const data={
 region:{
  '华北':['NORTH CHINA',1,'#7c8163'],'东北':['NORTHEAST',15,'#83927f'],'华东':['EAST CHINA',21,'#587e73'],'华中':['CENTRAL CHINA',35,'#9a815a'],'华南':['SOUTH CHINA',39,'#659171'],'西南':['SOUTHWEST',53,'#9f7763'],'西北':['NORTHWEST',61,'#a68e63']},
 theme:{
  '宫苑礼制':['PALACES & COURTS',2,'#a88a5d'],'寺塔宗教':['TEMPLES & PAGODAS',8,'#98745c'],'街巷聚落':['STREETS & SETTLEMENTS',25,'#8d8b6e'],'山水地貌':['TERRAIN & WATERS',51,'#69826f'],'桥梁水工':['BRIDGES & WATERWORKS',5,'#738e89'],'城市地标':['CITY LANDMARKS',18,'#6d8291']}
};
function asset(kind,id){let key=kind+'/'+pad(id);return window.MUSEUM_MEDIA?.[key]||'media/'+key+'.webp'}
function isModal(){return Boolean(document.querySelector('dialog[open]'))}
function pageBody(){document.body.classList.toggle('locked',page==='room'||isModal())}
function openDialog(d){if(!d.open)d.showModal();if(engine)engine.keys.clear();pageBody()}
function closeDialog(d){if(d.open)d.close()}
function note(msg,ms=2800){const el=$('notice');el.textContent=msg;el.hidden=false;clearTimeout(note.timer);note.timer=setTimeout(()=>el.hidden=true,ms)}
let page='home',mode='region',hall='华北',localWorks=[],engine=null,failed=false,sceneKey='',mountedRoute=null,active=0;
let viewerList=[],vi=0,detailMode='hd',scale=1,ox=0,oy=0;
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
function setPage(p){
 if(p!=='room')engine?.sleep();page=p;
 for(const id of ['home','catalog','room'])$(id).hidden=id!==p;
 for(const b of document.querySelectorAll('[data-nav]')){b.classList.toggle('selected',b.dataset.nav===p);if(b.dataset.nav===p)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 if(p!=='room')$('mapPanel').hidden=true;pageBody();window.scrollTo(0,0);if(p==='home')requestAnimationFrame(railButtons);
}
function navigate(p){if(p==='room'){enterHall(mode,hall);return}setPage(p);if(p==='catalog')renderCatalog()}
function modePick(m){
 mode=m;if(!Object.hasOwn(data[m],hall))hall=Object.keys(data[m])[0];
 for(const b of document.querySelectorAll('[data-mode]')){b.classList.toggle('chosen',b.dataset.mode===mode);b.setAttribute('aria-pressed',String(b.dataset.mode===mode))}
 renderHalls();
}
function groups(m){return Object.entries(data[m]).map(([name,[en,cover,accent]])=>({name,en,cover,accent,works:all.filter(x=>x[m]===name)}))}
function renderHalls(){
 const g=groups(mode);$('hallRail').innerHTML=g.map(x=>'<button class="hallTile" data-hall="'+x.name+'"><img loading="lazy" src="'+asset('art',x.cover)+'" alt=""><span class="tileCount">'+x.works.length+' 件</span><span class="tileTitle"><small>'+x.en+'</small><b>'+x.name+(mode==='region'?'展厅':'')+'</b></span><span class="tileIcon">'+icon('cube')+'</span></button>').join('');
 $('hallRail').scrollLeft=0;$('railSummary').textContent=g.length+' 个'+(mode==='region'?'区域':'特色')+'展厅  ·  64 件馆藏';
 $('hallList').innerHTML=g.map(x=>'<button class="hallRow" data-hall="'+x.name+'"><img loading="lazy" src="'+asset('art',x.cover)+'" alt=""><span><b>'+x.name+'</b><small>'+x.en+'</small></span><aside>'+x.works.length+' 件</aside>'+icon('right')+'</button>').join('');
 for(const b of document.querySelectorAll('[data-hall]'))b.onclick=()=>{closeDialog($('hallDlg'));enterHall(mode,b.dataset.hall)};
 requestAnimationFrame(railButtons);
}
function railButtons(){let e=$('hallRail');$('railPrev').disabled=e.scrollLeft<2;$('railNext').disabled=e.scrollLeft+e.clientWidth>=e.scrollWidth-3}
function scrollRail(sign){let e=$('hallRail');let step=e.querySelector('button').getBoundingClientRect().width+16;e.scrollBy({left:sign*step* (innerWidth>800?2:1),behavior:reduced?'instant':'smooth'})}
function catalogOption(id,keys,base){$(id).innerHTML='<option value="">'+base+'</option>'+Object.keys(keys).map(x=>'<option>'+x+'</option>').join('')}
function renderCatalog(){
 const words=$('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean),rg=$('fRegion').value,th=$('fTheme').value;
 const matches=all.filter(w=>(!rg||w.region===rg)&&(!th||w.theme===th)&&words.every(q=>[w.name,w.en,w.city,w.theme,w.kind,w.region,...w.features].join(' ').toLowerCase().includes(q)));
 $('resultCount').textContent=matches.length+' / 64 件';$('empty').hidden=!!matches.length;
 $('catGrid').innerHTML=matches.map(w=>'<button class="catItem" data-id="'+w.id+'"><img loading="lazy" src="'+asset('art',w.id)+'" alt=""><small>'+w.city+' · '+w.kind+'</small><b>'+w.name+'</b></button>').join('');
 for(const b of $('catGrid').children)b.onclick=()=>openViewer(matches,matches.findIndex(w=>w.id===+b.dataset.id));
}
function renderPicks(){let list=[byId.get(7),byId.get(47),byId.get(45)];
 $('picks').innerHTML=list.map(w=>'<button class="pick"><span class="pickImg"><img loading="lazy" src="'+asset('art',w.id)+'" alt=""></span><hr><b>'+w.name+'</b><small>'+w.city+' / '+w.kind+'</small><p>'+w.desc+'</p></button>').join('');
 Array.from($('picks').children).forEach((b,i)=>b.onclick=()=>openViewer(list,i));
}
function setActive(i){active=i;let w=localWorks[i];if(!w)return;$('activeName').textContent=w.name;$('activeCity').textContent=w.city+' · '+w.kind;$('activeThumb').src=asset('art',w.id);$('activeCard').setAttribute('aria-label','查看'+w.name+'高清卡片')}
function setTour(on){$('tour').innerHTML=icon(on?'pause':'play')+'<span>'+(on?'暂停导览':'自动导览')+'</span>';$('tour').setAttribute('aria-pressed',String(on))}
let mapLength=0;
function mapX(z){return 17+((3.4-z)/(mapLength+3.4))*266}
function mapY(x){return 48+x*4.3}
function mapBuild(slots,length){mapLength=length;let s='<rect x="9" y="10" width="283" height="76" rx="3" fill="#e7e5d6" stroke="#89927c"/><path d="M16 48H281" stroke="#adb29b" stroke-dasharray="3 4"/>';
 slots.forEach((p,i)=>{s+='<g class="mapPoint" data-i="'+i+'" tabindex="0" role="button" aria-label="'+localWorks[i].name+'"><circle cx="'+mapX(p.z)+'" cy="'+mapY(p.x)+'" r="10" fill="transparent"/><circle class="mapDot" cx="'+mapX(p.z)+'" cy="'+mapY(p.x)+'" r="3.9" fill="#7b8875"/></g>'});
 $('floorMap').innerHTML=s+'<g id="walkPosition"><circle r="5" fill="#a56e36" stroke="#fff4cc"/><path d="m5 -2 5 2-5 2" fill="#a56e36"/></g>';
 for(const b of $('floorMap').querySelectorAll('[data-i]')){const select=()=>engine?.go(+b.dataset.i);b.onclick=select;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select()}}}
}
function mapMove(p,yaw,i){
 if($('mapPanel').hidden)return;let g=$('walkPosition');if(!g)return;
 g.setAttribute('transform','translate('+mapX(p.z)+' '+mapY(p.x)+') rotate('+(-yaw*180/Math.PI)+')');
 $('floorMap').querySelectorAll('.mapDot').forEach((d,n)=>d.setAttribute('fill',i===n?'#2d4d38':'#8e9b86'))
}
function enterHall(m,name){
 const group=groups(m).find(g=>g.name===name);if(!group)return;mode=m;hall=name;mountedRoute=[m,name];localWorks=group.works;
 setPage('room');$('roomTitle').textContent=name+(m==='region'?'展厅':'');$('roomEn').textContent=group.en;$('roomCount').textContent=group.works.length+' 件展品';
 const gh=$('gpuMessage');try{
  if(!engine){engine=new window.ExhibitionRoom($('stage'),{asset,active:setActive,tour:setTour,light:on=>{$('light').setAttribute('aria-pressed',String(on));$('light').title=on?'恢复自然光':'切换暖光展灯';$('light').setAttribute('aria-label',$('light').title)},read:i=>openViewer(localWorks,i),blocked:isModal,mapBuild,mapMove,finish:()=>note('本厅导览已结束，可选择其他展厅。'),textureFail:()=>note('一幅展图未载入，可打开高清卡片查看。'),fail:()=>{failed=true;gh.hidden=false},restore:()=>{failed=false;gh.hidden=true;if(page!=='room')engine.sleep()}})}
  if(!failed)gh.hidden=true;
  $('roomHint').textContent=engine.software?'轻量三维模式 · 拖动环顾，点击画框查看':'拖动环顾 · W A S D 或方向键行走 · 点击画框查看';
  if(sceneKey!==m+name||!engine.works?.length){engine.load(localWorks,group);sceneKey=m+name}else engine.wake();
 }catch(err){gh.hidden=false;console.warn('WebGL gallery:',err.message);if(engine)engine.sleep();sceneKey='';}
 $('roomHint').style.opacity=1;clearTimeout(enterHall.timer);enterHall.timer=setTimeout(()=>$('roomHint').style.opacity=0,6500);
}
function viewerWork(){return viewerList[vi]}
function openViewer(list,idx){if(!list?.length)return;engine?.stopTour();viewerList=list;vi=(idx+list.length)%list.length;detailMode='hd';openDialog($('viewer'));refreshViewer()}
function refreshViewer(){const w=viewerWork();if(!w)return;$('vMeta').textContent=w.city+' / '+w.kind+'　·　'+(vi+1)+' / '+viewerList.length;$('vTitle').textContent=w.name;$('vEnglish').textContent=w.en;$('vDesc').textContent=w.desc;
 $('vPrev').disabled=viewerList.length<2;$('vNext').disabled=viewerList.length<2;$('tabHd').classList.toggle('chosen',detailMode==='hd');$('tabArt').classList.toggle('chosen',detailMode!=='hd');
 $('zoomImg').alt=w.city+' · '+w.name+(detailMode==='hd'?'完整档案卡':'模型细节');$('zoomImg').src=asset(detailMode,w.id);resetZoom()}
function viewerStep(d){vi=(vi+d+viewerList.length)%viewerList.length;refreshViewer()}
function transform(){const a=$('imgArea'),im=$('zoomImg'),r=Math.min(im.clientWidth/(im.naturalWidth||1),im.clientHeight/(im.naturalHeight||1));
 const width=(im.naturalWidth||1)*r*scale,height=(im.naturalHeight||1)*r*scale;
 let mx=Math.max(0,(width-a.clientWidth)/2+18),my=Math.max(0,(height-a.clientHeight)/2+18);if(scale===1){mx=0;my=0}
 ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy));im.style.transform='translate('+ox+'px,'+oy+'px) scale('+scale+')';a.style.cursor=scale>1?'grab':'zoom-in';$('zoomReset').textContent=Math.round(scale*100)+'%';$('zoomOut').disabled=scale<=1;$('zoomIn').disabled=scale>=5;
}
function zoomTo(s,clientX,clientY){const a=$('imgArea').getBoundingClientRect(),nx=clientX===undefined?0:clientX-a.left-a.width/2,ny=clientY===undefined?0:clientY-a.top-a.height/2;
 const val=Math.max(1,Math.min(5,s)),ratio=val/scale;ox=nx-(nx-ox)*ratio;oy=ny-(ny-oy)*ratio;scale=val;transform()}
function resetZoom(){scale=1;ox=0;oy=0;transform()}
const points=new Map();let beforeSpan=0;
const area=$('imgArea');
area.onwheel=e=>{e.preventDefault();zoomTo(scale*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)};
area.ondblclick=e=>{if(e.target.closest('button'))return;zoomTo(scale>1?1:2.25,e.clientX,e.clientY)};
area.onpointerdown=e=>{if(e.target.closest('button'))return;area.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);beforeSpan=0};
area.onpointermove=e=>{const old=points.get(e.pointerId);if(!old)return;points.set(e.pointerId,[e.clientX,e.clientY]);
 if(points.size===2){let [a,b]=[...points.values()],dist=Math.hypot(a[0]-b[0],a[1]-b[1]);if(beforeSpan>0)zoomTo(scale*dist/beforeSpan,(a[0]+b[0])/2,(a[1]+b[1])/2);beforeSpan=dist}
 else if(points.size===1&&scale>1){ox+=e.clientX-old[0];oy+=e.clientY-old[1];transform()}};
area.onpointerup=area.onpointercancel=area.onlostpointercapture=e=>{points.delete(e.pointerId);beforeSpan=0};
function bind(id,f){$(id).addEventListener('click',f)}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>closeDialog($(b.dataset.close)));
document.querySelectorAll('dialog').forEach(d=>{d.onclose=()=>{pageBody();points.clear()};if(d.id!=='viewer')d.onclick=e=>{const b=d.getBoundingClientRect();if(e.target===d&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))d.close()}});
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>navigate(b.dataset.nav));
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>modePick(b.dataset.mode));
bind('brand',()=>navigate('home'));bind('help',()=>{engine?.stopTour();openDialog($('guideDlg'))});
bind('start',()=>enterHall(mode,hall));for(const id of ['all','moreWorks','fallbackCatalog'])bind(id,()=>navigate('catalog'));
bind('railPrev',()=>scrollRail(-1));bind('railNext',()=>scrollRail(1));$('hallRail').onscroll=railButtons;
bind('clearFilter',()=>{$('q').value=$('fRegion').value=$('fTheme').value='';renderCatalog()});
$('q').oninput=renderCatalog;$('fRegion').onchange=$('fTheme').onchange=renderCatalog;
bind('switchHall',()=>{engine?.stopTour();if(mountedRoute){[mode,hall]=mountedRoute}modePick(mode);openDialog($('hallDlg'))});bind('mapToggle',()=>{$('mapPanel').hidden=!$('mapPanel').hidden;if(engine)mapMove(engine.cam.position,engine.yaw,engine.index)});bind('mapClose',()=>$('mapPanel').hidden=true);
bind('light',()=>{if(engine){engine.setLighting(!engine.warm);note(engine.warm?'已切换暖光展灯':'已恢复自然光',1350)}});
bind('locate',()=>{let w=viewerWork();if(!w)return;closeDialog($('viewer'));let route=page==='room'&&mountedRoute&&localWorks.some(x=>x.id===w.id)?mountedRoute:['region',w.region];enterHall(...route);const idx=localWorks.findIndex(x=>x.id===w.id);if(idx>=0)engine?.go(idx)});
bind('full',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else note('此浏览器未提供全屏切换。')}catch{note('当前浏览器窗口限制全屏。')}});
bind('activeCard',()=>openViewer(localWorks,active));bind('readActive',e=>{e.stopPropagation();openViewer(localWorks,active)});
bind('prevStop',()=>engine?.go(active-1));bind('nextStop',()=>engine?.go(active+1));bind('tour',()=>engine?.setTour());
bind('vPrev',()=>viewerStep(-1));bind('vNext',()=>viewerStep(1));bind('zoomOut',()=>zoomTo(scale/1.35));bind('zoomIn',()=>zoomTo(scale*1.35));bind('zoomReset',resetZoom);
bind('tabHd',()=>{detailMode='hd';refreshViewer()});bind('tabArt',()=>{detailMode='art';refreshViewer()});$('zoomImg').onload=transform;
window.addEventListener('keydown',e=>{if($('viewer').open){if(e.key==='ArrowLeft'){e.preventDefault();viewerStep(-1)}if(e.key==='ArrowRight'){e.preventDefault();viewerStep(1)}}});
window.addEventListener('resize',()=>{railButtons();if($('viewer').open)transform()});
function textFetch(path){return fetch(path).then(r=>{if(!r.ok)throw Error('下载失败');return r.text()})}
function base64blob(path){return fetch(path).then(r=>{if(!r.ok)throw Error('资源未能载入');return r.blob()}).then(b=>new Promise((res,rej)=>{const reader=new FileReader();reader.onload=()=>res(reader.result);reader.onerror=rej;reader.readAsDataURL(b)}))}
function saveBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),120000)}
let packing=false;
async function offline(){
 if(window.MUSEUM_MEDIA){note('当前为完整离线展馆，已包含全部 64 件展品。');if($('guideDlg').open)closeDialog($('guideDlg'));return}
 if(packing)return;packing=true;const btns=[$('offlineHome'),$('offlineGuide')];btns.forEach(b=>b.disabled=true);
 const status=s=>btns.forEach(b=>b.textContent=s);
 try{status('打包展馆…');const files=['three.js','shell.js','canvas-room.js','engine.js','museum.js','media/catalog.js'];const [base,css,hero,font,...scripts]=await Promise.all([textFetch('index.html'),textFetch('museum.css'),base64blob('entrance.webp'),base64blob('serif.woff'),...files.map(textFetch)]);
 const media={},jobs=all.flatMap(w=>['art','hd'].map(k=>[k,w.id]));let next=0,finished=0;
 async function job(){while(next<jobs.length){let [k,id]=jobs[next++];media[k+'/'+pad(id)]=await base64blob(asset(k,id));finished++;status('打包展品 '+Math.floor(finished*100/jobs.length)+'%')}}
 await Promise.all(Array.from({length:5},job));let html=base.replace('<link rel="stylesheet" href="museum.css">',()=>'<style>'+css.replace('url(serif.woff)','url('+font+')')+'</style>').replace('src="entrance.webp"','src="'+hero+'"');
 html=html.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="default-src &apos;none&apos;; img-src data: blob:; font-src data:; style-src &apos;unsafe-inline&apos;; script-src &apos;unsafe-inline&apos;; connect-src &apos;none&apos;; object-src &apos;none&apos;">');
 const tag=code=>'<script>'+code.replace(/<\/script/gi,'<\\/script')+'<'+ '/script>';
 files.forEach((file,i)=>{let src=(file==='media/catalog.js'?'window.MUSEUM_MEDIA='+JSON.stringify(media)+';\n':'')+scripts[i];html=html.replace('<script src="'+file+'"><'+'/script>',()=>tag(src))});
 saveBlob(new Blob([html],{type:'text/html;charset=utf-8'}),'城与地形_三维展馆_离线版.html');status('已生成离线展馆');note('离线展馆已生成，请查看浏览器下载。');
 }catch(e){status('重试下载离线展馆');note('离线展馆下载中断，可重新下载。')}finally{packing=false;btns.forEach(b=>b.disabled=false)}
}
bind('offlineGuide',offline);bind('offlineHome',offline);
if(window.MUSEUM_MEDIA){for(const b of [$('offlineHome'),$('offlineGuide')])b.innerHTML=icon('cube')+'离线展馆已就绪'}
catalogOption('fRegion',data.region,'全部区域');catalogOption('fTheme',data.theme,'全部特色');modePick('region');renderPicks();
})();
