(function(){
const $=id=>document.getElementById(id);
const mid=b=>[(b[1]+b[3])/2,(b[0]+b[2])/2];
const square=(lat,lon,meters)=>{const y=meters/222638.98,x=y/Math.cos(lat*Math.PI/180);return [lon-x,lat-y,lon+x,lat+y];};
const km=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(m>=10000?1:2)+' km';
const names=[
 ['纽约 · 曼哈顿下城',40.7085,-74.0103,1200,'city'],['日本 · 富士山',35.3606,138.7274,20000,'terrain'],['北京 · 故宫',39.9163,116.3972,1400,'city'],['上海 · 陆家嘴',31.2372,121.5005,1600,'city'],['广州 · 珠江新城',23.119,113.3211,1300,'city'],['法国 · 巴黎西岱岛',48.8541,2.3488,950,'city'],['尼泊尔 · 珠穆朗玛峰',27.9881,86.925,16000,'terrain']];
function crossings(points){
  const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const intersects=(a,b,c,d)=>{const o1=orient(a,b,c),o2=orient(a,b,d),o3=orient(c,d,a),o4=orient(c,d,b);return (o1>0)!==(o2>0)&&(o3>0)!==(o4>0);};
  for(let i=0;i<points.length;i++)for(let j=i+2;j<points.length;j++){if(i===0&&j===points.length-1)continue;if(intersects(points[i],points[(i+1)%points.length],points[j],points[(j+1)%points.length]))return true;}return false;
}
class AreaMap{
  constructor(apply,notify,suggestMode){this.apply=apply;this.notify=notify;this.suggestMode=suggestMode;this.ready=false;this.mode='square';this.points=[];this.slug=0;}
  initialize(){
    if(this.ready)return;this.ready=true;
    this.map=L.map('map',{zoomControl:false,zoomSnap:0,zoomDelta:.5,minZoom:2,maxZoom:19,attributionControl:true,preferCanvas:true,doubleClickZoom:false,worldCopyJump:false,maxBounds:[[-85,-540],[85,540]],maxBoundsViscosity:1});
    this.map.attributionControl.setPrefix(false);
    const boundsL=b=>[[b[1],b[0]],[b[3],b[2]]];
    this.land=L.geoJSON(window.ATLAS_LAND,{interactive:false,style:{color:'#5c716e',weight:1,fillColor:'#43534c',fillOpacity:1},attribution:'Natural Earth'}).addTo(this.map);
    this.tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:20,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'});
    // Physical land is beneath online raster tiles, so coastlines remain visible offline.
    this.map.createPane('raster');this.map.getPane('raster').style.zIndex=420;this.tiles.options.pane='raster';this.tiles.addTo(this.map);
    this.map.createPane('sampleCarto');this.map.getPane('sampleCarto').style.zIndex=425;
    this.localImage=L.imageOverlay(window.TERRA_LOCAL?.mapImage||'assets/manhattan-map.webp',boundsL(ATLAS_SAMPLE.bounds),{pane:'sampleCarto',opacity:1,interactive:false}).addTo(this.map);
    this.fujiImage=L.imageOverlay(window.TERRA_LOCAL?.fujiMap||'assets/fuji-map.webp',boundsL(ATLAS_FUJI.bounds),{pane:'sampleCarto',interactive:false}).addTo(this.map);
    this.map.createPane('selection');this.map.getPane('selection').style.zIndex=450;this.sel=L.layerGroup().addTo(this.map);
    L.control.zoom({position:'bottomleft',zoomInTitle:'放大地图',zoomOutTitle:'缩小地图'}).addTo(this.map);
    this.map.on('move zoom resize',()=>this.render());
    this.map.on('click',ev=>{if(this.mode==='square')return;const point=[ev.latlng.lng,ev.latlng.lat];if(this.mode==='rect'&&this.points.length===2)this.points=[];if(this.points.length>=80)return this.notify('多边形最多支持 80 个顶点。');this.points.push(point);this.render();});
    $('squareBtn').onclick=()=>this.choose('square');$('rectBtn').onclick=()=>this.choose('rect');$('polyBtn').onclick=()=>this.choose('poly');
    $('undoBtn').onclick=()=>{this.points.pop();this.render();};
    $('searchForm').onsubmit=e=>{e.preventDefault();this.search($('search').value.trim());};
    $('search').oninput=()=>{this.slug++;this.searchAbort?.abort();$('searchResults').hidden=true;};
    $('search').onfocus=()=>{if(!$('search').value.trim())this.showResults(names.slice(0,5));};
    this.map.on('mousedown',()=>{$('searchResults').hidden=true;});
    $('applyArea').onclick=()=>{const area=this.getArea();if(!area||this.invalid(area))return;
      const [lat,lon]=mid(area.bounds),near=this.lastPlace&&Math.hypot((lon-this.lastPlace[2])*Math.cos(lat*Math.PI/180),lat-this.lastPlace[1])*111319<Math.max(this.lastPlace[3],...TerraGeometry.metric(area.bounds))*.65;
      const stable=this.previous&&area.bounds.every((v,i)=>Math.abs(v-this.previous.bounds[i])<1e-5);
      this.apply({...area,name:near?this.lastPlace[0]:stable?this.previous.name:'自选地景',suggestedMode:near?this.lastPlace[4]:undefined});};
  }
  choose(mode,points=[]){this.mode=mode;this.points=points;
    for(const [id,key]of [['squareBtn','square'],['rectBtn','rect'],['polyBtn','poly']])$(id).classList.toggle('on',key===mode);
    $('undoBtn').hidden=mode==='square';this.render();}
  frame(){const z=this.map.getSize(),narrow=Math.min(z.x-44,z.y-135),size=Math.max(64,Math.min(narrow*.81,390));return {size,c:L.point(z.x/2,z.y/2+16)};}
  setExtent(b){
    const [lat,lon]=mid(b),{size,c}=this.frame(),zoom=12,px=this.map.project([lat,b[2]],zoom).x-this.map.project([lat,b[0]],zoom).x;
    const target=Math.max(2,Math.min(19,zoom+Math.log2(size/px)));
    const centerPixel=this.map.project([lat,lon],target).subtract(c.subtract(this.map.getSize().divideBy(2)));
    this.map.setView(this.map.unproject(centerPixel,target),target,{animate:false});this.render();
  }
  open(current){this.initialize();this.previous=current;this.map.invalidateSize({pan:false});$('searchResults').hidden=true;
    const [lat,lon]=mid(current.bounds);this.lastPlace=[current.name,lat,lon,Math.max(...TerraGeometry.metric(current.bounds)),current.mode];
    this.choose(current.polygon?'poly':current.rect?'rect':'square',current.polygon?.map(p=>p.slice())||(current.rect?[[current.bounds[0],current.bounds[1]],[current.bounds[2],current.bounds[3]]]:[]));this.setExtent(current.bounds);}
  getArea(){if(!this.map._loaded)return null;
    if(this.mode==='square'){const {c,size}=this.frame(),a=this.map.containerPointToLatLng([c.x-size/2,c.y+size/2]),b=this.map.containerPointToLatLng([c.x+size/2,c.y-size/2]);return {bounds:[a.lng,a.lat,b.lng,b.lat],polygon:null};}
    if(this.points.length<(this.mode==='rect'?2:3))return null;
    const x=this.points.map(p=>p[0]),y=this.points.map(p=>p[1]);
    return {bounds:[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)],polygon:this.mode==='poly'?this.points.map(p=>p.slice()):null,rect:this.mode==='rect'};
  }
  invalid(a){const [w,s,e,n]=a.bounds,dim=TerraGeometry.metric(a.bounds);if(s< -85||n>85)return '请选择南北纬 85° 之间的区域';
    if(Math.min(...dim)<20)return '选区边长至少 20 m';if(Math.max(...dim)>220000)return '请放大地图，最长边需在 220 km 以内';
    if(a.polygon){if(crossings(a.polygon))return '边界相交，请撤销并调整顶点';let ar=0;for(let i=0;i<a.polygon.length;i++){const p=a.polygon[i],q=a.polygon[(i+1)%a.polygon.length];ar+=(p[0]-w)*(q[1]-s)-(q[0]-w)*(p[1]-s);}if(Math.abs(ar)<(e-w)*(n-s)*.0001)return '多边形面积过小，请调整顶点';}return '';}
  render(){if(!this.sel||!this.map._loaded)return;
    this.sel.clearLayers();const area=this.getArea(),opts={pane:'selection',color:'#8ff1c9',fillColor:'#79dfad',fillOpacity:.11,weight:2,interactive:false};
    if(area){const [w,s,e,n]=area.bounds;const vertices=area.polygon||[[w,s],[e,s],[e,n],[w,n]];L.polygon(vertices.map(p=>[p[1],p[0]]),opts).addTo(this.sel);
      for(const p of vertices)L.circleMarker([p[1],p[0]],{...opts,radius:3,fillOpacity:1,fillColor:'#c9ffe4',weight:1}).addTo(this.sel);}
    else if(this.points.length){const seq=this.points.map(p=>[p[1],p[0]]);L.polyline(seq,opts).addTo(this.sel);for(const p of seq)L.circleMarker(p,{...opts,radius:3,fillOpacity:1}).addTo(this.sel);}
    const error=area?this.invalid(area):'';$('applyArea').disabled=!area||!!error;
    $('mapHint').textContent=error||(this.mode==='square'?'移动地图、缩放取景框':this.mode==='rect'?(area?'矩形已就绪，再点地图可重画':'依次点击矩形的两个对角'):'点击添加顶点，完成后生成模型');
    $('mapMetrics').textContent=area?TerraGeometry.metric(area.bounds).map(km).join(' × '):(this.points.length+' 个顶点');$('undoBtn').disabled=this.points.length===0;
  }
  showResults(list,msg){const el=$('searchResults');el.replaceChildren();if(msg){const p=document.createElement('p');p.textContent=msg;el.append(p);}
    for(const it of list){const btn=document.createElement('button');btn.textContent=it[0];btn.type='button';btn.onclick=()=>{this.lastPlace=it;this.suggestMode(it[4]);$('search').value=it[0];el.hidden=true;this.choose('square');this.setExtent(square(it[1],it[2],it[3]));};el.append(btn);}el.hidden=false;}
  async search(query){
    this.searchAbort?.abort();const id=++this.slug,abort=this.searchAbort=new AbortController();
    if(!query)return this.showResults(names);
    const coord=query.match(/^\s*(-?\d+(?:\.\d+)?)\s*[,，\s]\s*(-?\d+(?:\.\d+)?)\s*$/);
    if(coord){const lat=+coord[1],lon=+coord[2];if(Math.abs(lat)>85||Math.abs(lon)>180)return this.showResults([],'请输入有效的纬度、经度。');const label=lat.toFixed(4)+', '+lon.toFixed(4);this.lastPlace=[label,lat,lon,1600];this.choose('square');this.setExtent(square(lat,lon,1600));$('searchResults').hidden=true;return;}
    const local=names.filter(x=>x[0].includes(query));
    if(local.length)return this.showResults(local);
    this.showResults([],'正在搜索地名…');
    const time=setTimeout(()=>abort.abort(),9500);
    try{const url=new URL('https://nominatim.openstreetmap.org/search');url.search=new URLSearchParams({q:query,format:'jsonv2',limit:'5','accept-language':'zh-CN,en'});const res=await fetch(url,{signal:abort.signal});if(!res.ok)throw Error();const arr=(await res.json()).filter(p=>Math.abs(p.lat)<=85).map(p=>[p.display_name,+p.lat,+p.lon,1800]);if(id===this.slug)this.showResults(arr,arr.length?'':'未找到地点，可输入“纬度, 经度”定位。');}
    catch(e){if(id===this.slug)this.showResults([],'地名服务暂未响应，可输入“纬度, 经度”或直接移动地图。');}finally{clearTimeout(time);}
  }
}
window.AreaMap=AreaMap;window.terraGeo={square,mid,km};
})();
