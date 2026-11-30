/* WGS84 web-mercator basemaps. Geometry is decoded locally; no external sprites, fonts or WebGL. */
(() => {
  'use strict';
  const SIZE=256, water='#a9cdd4', paper='#eeeae1', ink='#364a4c';
  const sourceNames={auto:'自动',open:'OpenFreeMap',versa:'VersaTiles',local:'内置地图'};
  const osmCredit='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
  const openCredit='<a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a> · <a href="https://openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a>';
  const versaCredit='<a href="https://versatiles.org/" target="_blank" rel="noopener">VersaTiles</a>';
  const credits=openCredit+' · '+versaCredit+' · '+osmCredit;
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
  const inRange=(a,b)=>a[0]<=b[2]&&a[2]>=b[0]&&a[1]<=b[3]&&a[3]>=b[1];
  const base64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const bytesOf=s=>fflate.unzlibSync(base64(s));
  const green=new Set(['forest','wood','grass','grassland','park','garden','recreation_ground','meadow','cemetery','village_green','national_park','nature_reserve','scrub','heath','allotments','pitch']);
  const roadLevels={motorway:5,trunk:5,primary:4,secondary:3,tertiary:2,minor:1,residential:1,unclassified:1,living_street:1,street:1,service:0,path:-1,track:-1,footway:-1,cycleway:-1,pedestrian:-1,steps:-1};
  const railKinds=new Set(['rail','railway','railroad','light_rail','tram','narrow_gauge']);
  const lineKinds=new Set(['road','streetLabel','river','rail','border']);
  const knownLayers={
    landcover:'land',landuse:'land',land:'land',park:'park',sites:'land',
    ocean:'water',water:'water',water_polygons:'water',waterway:'river',water_lines:'river',
    boundary:'border',boundaries:'border',building:'building',buildings:'building',
    transportation:'road',streets:'road',transportation_name:'streetLabel',street_labels:'streetLabel',
    place:'place',place_labels:'place',water_name:'waterLabel',water_polygons_labels:'waterLabel',water_lines_labels:'waterLabel'
  };
  const order=['land','park','water','river','building','border','rail','road','waterLabel','place','streetLabel'];
  function readGeometry(bytes){
    if(!bytes.length)return {empty:true,groups:{}};
    if(bytes[0]===31&&bytes[1]===139)bytes=fflate.gunzipSync(bytes);
    const v=TerraReadVectorTile(bytes),groups=Object.fromEntries(order.map(k=>[k,[]]));
    if(!Object.keys(v.layers).length)throw Error('无效矢量瓦片');
    for(const [name,layer] of Object.entries(v.layers)){
      const layerKind=knownLayers[name];if(!layerKind)continue;
      for(let i=0;i<layer.length;i++){
        const f=layer.feature(i),p=f.properties,cls=String(p.class||p.kind||'');
        let kind=layerKind;if(kind==='road'&&railKinds.has(cls))kind='rail';
        const label=String(p['name:zh-Hans']||p['name:zh']||p.name_zh||p.name||p.name_en||'');
        if((kind==='place'||kind==='waterLabel'||kind==='streetLabel')&&!label)continue;
        if(kind==='land'&&!green.has(cls)&&!['residential','commercial','industrial','farmland','sand','glacier','ice','retail','hospital','school','university'].includes(cls))continue;
        if(kind==='road'&&!(cls in roadLevels))continue;
        if(lineKinds.has(kind)&&f.type!==2)continue;
        if(['land','park','water','building'].includes(kind)&&f.type!==3)continue;
        const xy=f.loadGeometry(),unit=SIZE/f.extent,box=[Infinity,Infinity,-Infinity,-Infinity];
        const paths=xy.filter(path=>path.length).map(path=>{
          const out=new Float32Array(path.length*2);
          for(let j=0;j<path.length;j++){const x=out[j*2]=path[j].x*unit,y=out[j*2+1]=path[j].y*unit;box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);}
          return out;
        });
        if(!paths.length)continue;
        groups[kind].push({paths,box,cls,label,rank:Number(p.rank||p.scalerank||6),level:roadLevels[cls]??0,admin:Number(p.admin_level||0)});
      }
    }
    groups.road.sort((a,b)=>a.level-b.level);
    return {groups,empty:false};
  }
  function makeCanvas(){
    const c=document.createElement('canvas'),dpr=clamp(window.devicePixelRatio||1,1,2);c.width=c.height=SIZE*dpr;return c;
  }
  function linePath(ctx,paths,s,ox,oy,closed){
    ctx.beginPath();
    for(const path of paths){ctx.moveTo(path[0]*s-ox,path[1]*s-oy);for(let j=2;j<path.length;j+=2)ctx.lineTo(path[j]*s-ox,path[j+1]*s-oy);if(closed)ctx.closePath();}
  }
  function drawVector(canvas,tile,z,s=1,ox=0,oy=0){
    const ctx=canvas.getContext('2d'),d=canvas.width/SIZE,box=[ox/s,oy/s,(ox+SIZE)/s,(oy+SIZE)/s];
    ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle=paper;ctx.fillRect(0,0,SIZE,SIZE);
    if(tile.empty)return;
    const g=tile.groups,placed=[];
    function shapes(layer,style){
      for(const f of g[layer]){
        if(!inRange(f.box,box))continue;
        const st=style(f);if(!st)continue;
        linePath(ctx,f.paths,s,ox,oy,!!st.fill);
        if(st.fill){ctx.fillStyle=st.fill;ctx.fill('evenodd');}
        if(st.stroke){ctx.strokeStyle=st.stroke;ctx.lineWidth=st.width;ctx.stroke();}
      }
    }
    shapes('land',f=>({fill:green.has(f.cls)?'#c8dbbd':({industrial:'#dedfdc',commercial:'#e9dfd9',retail:'#eadfd6',sand:'#e6dfc5',farmland:'#dce3bf',residential:'#ece7df',hospital:'#eadbda',university:'#e5ddd3',school:'#e6e2d3',glacier:'#eff6f5'}[f.cls]||'#e6e9e1')}));
    shapes('park',()=>({fill:'#c4d8bd'}));shapes('water',()=>({fill:water}));
    ctx.lineCap='round';ctx.lineJoin='round';
    shapes('river',()=>({stroke:'#9fc5cf',width:z>=14?1.8:1.1}));
    if(z>=14)shapes('building',()=>({fill:'#d5cfc4',stroke:'#c4bdae',width:z>=17?.85:.45}));
    ctx.setLineDash([3,3]);shapes('border',f=>f.admin>6?null:{stroke:'#ada9af',width:.75});
    if(z>=10)shapes('rail',()=>({stroke:'#9b9a98',width:.85}));ctx.setLineDash([]);
    const width=f=>clamp((.65+Math.max(0,f.level)*.48)*Math.pow(1.27,z-12),.45,18);
    for(const casing of [true,false])shapes('road',f=>{
      if((f.level<0&&z<15)||(f.level===0&&z<13)||(f.level===1&&z<10))return null;
      const w=width(f);if(casing&&w<1.3)return null;
      return {stroke:casing?(f.level>=3?'#c9b59b':'#c8c1b7'):(f.level>=4?'#f2d99d':f.level===3?'#fae8c5':f.level<0?'#cbc1b3':'#fffdf7'),width:w+(casing?1.1:0)};
    });
    function label(text,x,y,size,color,rotation=0){
      if(text.length>48)return;ctx.font='500 '+size+'px system-ui,"Microsoft YaHei",sans-serif';
      const tw=ctx.measureText(text).width+5,th=size+3,co=Math.abs(Math.cos(rotation)),si=Math.abs(Math.sin(rotation)),hw=(tw*co+th*si)/2,hh=(tw*si+th*co)/2;
      const b=[x-hw,y-hh,x+hw,y+hh];if(b[0]<1||b[2]>255||b[1]<1||b[3]>255||placed.some(a=>inRange(a,b)))return;
      placed.push(b);ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='#f9f6ed';ctx.strokeText(text,0,0);ctx.fillStyle=color;ctx.fillText(text,0,0);ctx.restore();
    }
    for(const f of g.place.filter(f=>inRange(f.box,box)).sort((a,b)=>a.rank-b.rank)){
      if(z>11&&['country','continent','state','province'].includes(f.cls))continue;
      if(z<6&&!['continent','country','state','city'].includes(f.cls))continue;
      const p=f.paths[0];label(f.label,p[0]*s-ox,p[1]*s-oy,z<9?12:13,ink);
    }
    for(const f of g.waterLabel){if(!inRange(f.box,box))continue;const p=f.paths[0],j=2*Math.floor(p.length/4);label(f.label,p[j]*s-ox,p[j+1]*s-oy,11,'#477583');}
    if(z<12)return;
    for(const f of g.streetLabel){if(!inRange(f.box,box))continue;
      let best=null,length=0;
      for(const path of f.paths)for(let j=2;j<path.length;j+=2){
        const ax=path[j-2]*s-ox,ay=path[j-1]*s-oy,bx=path[j]*s-ox,by=path[j+1]*s-oy,dx=bx-ax,dy=by-ay;
        let start=0,end=1;for(const [a,b] of [[-dx,ax],[dx,SIZE-ax],[-dy,ay],[dy,SIZE-ay]]){
          if(Math.abs(a)<.00001){if(b<0)end=-1;continue;}const val=b/a;if(a<0)start=Math.max(start,val);else end=Math.min(end,val);
        }
        if(end<=start)continue;const n=Math.hypot(dx,dy)*(end-start);if(n>length){let angle=Math.atan2(dy,dx);if(angle>Math.PI/2)angle-=Math.PI;if(angle< -Math.PI/2)angle+=Math.PI;let m=(start+end)/2;best=[ax+m*dx,ay+m*dy,angle];length=n;}
      }
      if(best&&length>=Math.min(58,Math.max(18,f.label.length*3)))label(f.label,best[0],best[1],10,'#576260',best[2]);
    }
  }
  const project=([lon,lat])=>[(lon+180)/360,(1-Math.asinh(Math.tan(clamp(lat,-85.05,85.05)*Math.PI/180))/Math.PI)/2];
  let physical;
  function naturalAtlas(){
    if(physical)return physical;
    const src=JSON.parse(new TextDecoder().decode(bytesOf(window.TERRA_ATLAS_PACKED)));
    const shape=(rank,rings)=>{
      const bb=[Infinity,Infinity,-Infinity,-Infinity],paths=rings.map(ring=>{const list=[];for(const p of ring){const [x,y]=project(p);list.push(x,y);bb[0]=Math.min(bb[0],x);bb[1]=Math.min(bb[1],y);bb[2]=Math.max(bb[2],x);bb[3]=Math.max(bb[3],y);}return list;});return {rank,bb,paths};
    };
    const land=[];
    for(const f of ATLAS_LAND.features){const g=f.geometry;for(const p of g.type==='MultiPolygon'?g.coordinates:[g.coordinates])land.push(shape(0,p));}
    physical={land,rivers:src.rivers.map(([r,p])=>shape(r,[p])),lakes:src.lakes.map(([r,p])=>shape(r,[p])),cities:src.cities.map(([lon,lat,rank,pop,name])=>[...project([lon,lat]),rank,pop,name])};return physical;
  }
  function offline(canvas,c){
    const ctx=canvas.getContext('2d'),d=canvas.width/SIZE,n=2**c.z,scale=n*SIZE,x=c.x*SIZE,y=c.y*SIZE,box=[c.x/n,c.y/n,(c.x+1)/n,(c.y+1)/n];
    const parent=parentTile(c,12),key=[parent.z,parent.x,parent.y].join('-');
    if(c.z>=12&&window.TERRA_NYC_MAP?.[key]){
      let t=localCache.get(key);if(!t){t=readGeometry(bytesOf(TERRA_NYC_MAP[key]));localCache.set(key,t);}
      drawVector(canvas,t,c.z,parent.factor,parent.ox,parent.oy);return 'nyc';
    }
    const a=naturalAtlas();ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle=water;ctx.fillRect(0,0,SIZE,SIZE);
    function shapes(list,fill,stroke,width){
      for(const f of list){if(!inRange(box,f.bb)||f.rank>c.z+2)continue;linePath(ctx,f.paths,scale,x,y,!!fill);
        if(fill){ctx.fillStyle=fill;ctx.fill('evenodd');}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
    }
    shapes(a.land,'#e7e6d9','#9cb9ad',.7);shapes(a.lakes,water,null,0);shapes(a.rivers,null,'#95bbc4',.9);
    const labels=[];
    for(const [px,py,rank,pop,name] of a.cities){const tx=px*scale-x,ty=py*scale-y;if(tx<2||tx>254||ty<8||ty>248||rank>c.z+1||(c.z<5&&pop<140000*2**(5-c.z)))continue;
      ctx.font='12px system-ui,sans-serif';const w=ctx.measureText(name).width,b=[tx-2,ty-9,tx+w+8,ty+9];if(b[2]>255||labels.some(t=>inRange(t,b)))continue;
      labels.push(b);ctx.fillStyle='#6a7771';ctx.beginPath();ctx.arc(tx,ty,2,0,2*Math.PI);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#f6f3e7';ctx.textAlign='left';ctx.textBaseline='middle';ctx.strokeText(name,tx+5,ty);ctx.fillStyle=ink;ctx.fillText(name,tx+5,ty);}
    return 'natural';
  }
  // Both sample maps are georeferenced and may be painted only on a fallback tile.
  let sampleImages;
  function drawSamples(canvas,c){
    if(!sampleImages)sampleImages=[[ATLAS_SAMPLE,window.TERRA_LOCAL?.mapImage||'assets/manhattan-map.webp'],[ATLAS_FUJI,window.TERRA_LOCAL?.fujiMap||'assets/fuji-map.webp']].map(([sample,url])=>{
      const image=new Image(),ready=new Promise(resolve=>{image.onload=()=>resolve(true);image.onerror=()=>resolve(false);});image.src=url;
      const [w,s,e,n]=sample.bounds;return {image,ready,box:[...project([w,n]),...project([e,s])]};
    });
    const n=2**c.z,view=[c.x/n,c.y/n,(c.x+1)/n,(c.y+1)/n];
    if(c.z<10)return;
    for(const {box,image,ready} of sampleImages){if(!inRange(box,view)||(canvas.dataset.detail==='nyc'&&c.z<15))continue;
      const paint=()=>{if(!['local','pending'].includes(canvas.dataset.base))return;canvas.dataset.detail='sample';
        const ctx=canvas.getContext('2d'),d=canvas.width/SIZE;ctx.setTransform(d,0,0,d,0,0);
        ctx.drawImage(image,(box[0]*n-c.x)*SIZE,(box[1]*n-c.y)*SIZE,(box[2]-box[0])*n*SIZE,(box[3]-box[1])*n*SIZE);
      };
      if(image.complete&&image.naturalWidth)paint();else ready.then(ok=>{if(ok)paint();});
    }
  }
  const localCache=new Map();
  function parentTile(c,max){const z=Math.min(c.z,max),factor=2**(c.z-z),x=Math.floor(c.x/factor),y=Math.floor(c.y/factor);return {z,x,y,factor,ox:(c.x-x*factor)*SIZE,oy:(c.y-y*factor)*SIZE};}
  async function request(url,kind){
    const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),6500);
    try{const r=await fetch(url,{signal:abort.signal,credentials:'omit'});if(!r.ok){const e=Error('地图服务返回 '+r.status);e.status=r.status;const retry=r.headers.get('Retry-After');e.delay=retry?Math.max(0,Number.isFinite(+retry)?(+retry)*1000:Date.parse(retry)-Date.now()):0;throw e;}
      if(kind==='json')return await r.json();
      const bytes=new Uint8Array(await r.arrayBuffer());if(bytes.length>8e6||bytes[0]===137||bytes[0]===255||bytes[0]===60||bytes[0]===123)throw Error('地图服务返回非矢量内容');
      return readGeometry(bytes);
    }finally{clearTimeout(timer);}
  }
  const templates={versa:'https://tiles.versatiles.org/tiles/osm-vector/{z}/{x}/{y}'};
  let descriptor;async function getTemplate(source){
    if(templates[source])return templates[source];
    if(!descriptor)descriptor=request('https://tiles.openfreemap.org/planet','json').then(meta=>{
      const t=meta.tiles?.[0];if(typeof t!=='string'||!t.startsWith('https://tiles.openfreemap.org/')||!t.includes('{z}')||!t.includes('{x}')||!t.includes('{y}'))throw Error('底图索引无效');return templates.open=t;
    }).finally(()=>{descriptor=null;});
    return descriptor;
  }
  const pending=new Map(),cache=new Map(),cooldown={},rateLimit={};
  async function vectorTile(source,c){
    const p=parentTile(c,14),key=[source,p.z,p.x,p.y].join('/');let t=cache.get(key);
    if(t){cache.delete(key);cache.set(key,t);return {t,p};}
    if((cooldown[source]||0)>Date.now())throw Error('地图服务暂不可用');
    let result=pending.get(key);
    if(!result){result=(async()=>{
      try{const template=await getTemplate(source);const url=template.replace('{z}',p.z).replace('{x}',p.x).replace('{y}',p.y);const t=await request(url,'tile');cache.set(key,t);if(cache.size>52)cache.delete(cache.keys().next().value);return t;}
      catch(e){if(e.status===404&&source==='open')delete templates.open;if(e.status!==404)cooldown[source]=Math.max(cooldown[source]||0,Date.now()+Math.max(12000,e.delay||0));if(e.status===429)rateLimit[source]=cooldown[source];throw e;}
      finally{pending.delete(key);}
    })();pending.set(key,result);}
    return {t:await result,p};
  }
  class Basemap{
    constructor(map,choice,status,retry){
      this.map=map;this.choice=choice;this.status=status;this.retry=retry;this.generation=0;
      const manager=this;
      const Layer=L.GridLayer.extend({
        createTile(coords,done){
          const canvas=makeCanvas(),version=manager.generation;canvas.dataset.base='pending';canvas.dataset.tile=[coords.z,coords.x,coords.y].join('/');
          canvas.dataset.detail=offline(canvas,coords);drawSamples(canvas,coords);
          // Leaflet needs createTile to return before invoking its completion callback.
          queueMicrotask(async()=>{
            if(version!==manager.generation||!canvas.isConnected)return;
            done(null,canvas);
            const mode=choice.value,sources=mode==='local'?[]:mode==='auto'?['open','versa']:[mode];
            let actual='local';for(const source of sources){
              if(version!==manager.generation||!canvas.isConnected)break;
              try{const {t,p}=await vectorTile(source,coords);if(version!==manager.generation||!canvas.isConnected)break;
                if(t.empty)continue;drawVector(canvas,t,coords.z,p.factor,p.ox,p.oy);actual=source;break;
              }catch{/* Keep the geographic underlay and try the next independent provider. */}
            }
            if(version!==manager.generation||!canvas.isConnected)return;canvas.dataset.base=actual;manager.updateStatus();
          });return canvas;
        }
      });
      this.layer=new Layer({pane:'basemap',maxZoom:19,keepBuffer:1,updateWhenIdle:true,updateWhenZooming:false,attribution:credits+' · <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>'});
      this.layer.on('loading load tileunload',()=>this.updateStatus());this.layer.addTo(map);
      map.on('moveend zoomend',()=>this.updateStatus());
      choice.onchange=()=>this.refresh();retry.onclick=()=>this.refresh(true);
      window.addEventListener('online',()=>{if(choice.value!=='local')this.refresh();});
      this.updateStatus();
    }
    refresh(force=false){this.generation++;if(force){for(const k of Object.keys(cooldown))if(!(rateLimit[k]>Date.now()))delete cooldown[k];}// Re-attach so GridLayer rounds fractional display zoom to an integer tile zoom.
      this.layer.remove();this.layer.addTo(this.map);this.updateStatus();}
    updateStatus(){
      if(this.frame)return;this.frame=requestAnimationFrame(()=>{
        this.frame=0;const mode=this.choice.value,map=this.map;if(!map._loaded)return;
        const bounds=map.getContainer().getBoundingClientRect(),count={};let detail=false;
        for(const tile of this.layer.getContainer()?.querySelectorAll('canvas[data-base]')||[]){const r=tile.getBoundingClientRect();if(r.right<=bounds.left||r.left>=bounds.right||r.bottom<=bounds.top||r.top>=bounds.bottom)continue;
          if(tile.dataset.detail==='sample'||tile.dataset.detail==='nyc')detail=true;const type=tile.dataset.base;count[type]=(count[type]||0)+1;}
        const online=['open','versa'].filter(k=>count[k]).map(k=>sourceNames[k]).join(' + ');
        const localName=detail?'内置地图':'内置全球概览';
        this.status.textContent=mode==='local'?localName:online?(online+(count.local?' · 部分使用内置地图':'')):count.pending?'正在加载街道…':count.local?'街道服务未返回 · '+localName:'正在加载底图…';
        this.retry.hidden=mode==='local'||(!count.local&&!count.pending)||!!count.pending;
      });
    }
  }
  window.TerraBasemap=Basemap;
})();
