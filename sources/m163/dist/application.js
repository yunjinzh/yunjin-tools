const INFO={
 motor:{title:'动力电机',sub:'散热、转动与动力输出',icon:'motor',photo:2,anchor:[-1.63,1.34,.11],offset:[-1.26,.05,0],lesson:'先从蓝色风罩找到电机尾端，再沿散热筋走到输出轴。分解外壳，比较转子和定子绕组的位置。'},
 drive:{title:'联接传动',sub:'联轴器、轴系与护罩',icon:'drive',photo:3,anchor:[-.66,1.24,.08],offset:[-.55,.61,-.44],lesson:'从电机轴向右观察，找到两段轴相接的位置。分解支承与外罩，沿共同轴线观察传动件。'},
 hoist:{title:'升降卷扬',sub:'卷筒、钢丝绳与制动',icon:'hoist',photo:6,anchor:[.42,2.20,.04],offset:[-.15,1.07,-.26],lesson:'观察绳圈怎样沿卷筒排布，找到限制绳层向两侧移动的挡盘，再比较制动带和操纵联杆的位置。'},
 spindle:{title:'回转与给进',sub:'卡盘、立轴与导向',icon:'spindle',photo:4,anchor:[1.93,2.66,.08],offset:[1.12,.40,.15],lesson:'从顶部卡盘沿立轴向下找到钻杆。转到侧面，区分中央转动部件和两侧起导向作用的部件。'},
 panel:{title:'操纵与仪表',sub:'双表、手柄与阀体',icon:'panel',photo:0,anchor:[.81,1.22,.64],offset:[.25,.08,1.23],lesson:'先辨认两只圆表，再观察下方成排的球头手柄。对照铭牌与实拍图，识别机型。'},
 frame:{title:'机架与底座',sub:'纵梁、支座与检视盖',icon:'frame',photo:4,anchor:[-.94,.45,.55],offset:[0,-.12,0],lesson:'绕到主机背面，找到检视盖。再从端面观察纵梁、横梁和钻杆下方的预留空间。'}
};
const MEDIA=[
 ['操作面正视','双表位于操纵面板上方，左侧蓝色电机与中段传动件沿主机长轴布置。',.018,.075],
 ['塔内斜视','钻塔斜撑位于前景。通过构架的空隙，可以观察卷筒和操纵手柄。',-.43,.13],
 ['电机端视','从风罩格栅向里观察，电机、传动段与卷扬装置沿视线依次重叠。',-Math.PI/2,.21],
 ['传动侧后视','背侧护罩、支座和塔脚共同限定了机组的布置边界。',-2.23,.18],
 ['回转侧后视','钻杆穿过平台开口，背面检视盖、立轴和导向构件同时可见。',2.72,.16],
 ['钻杆与工位','钻杆堆放在塔架端部的地面，两辆手推车分列通道两侧。',Math.PI/2,.13],
 ['铭牌侧近景','铭牌、双表、钢丝绳与立轴导柱同框，是核对主机相对比例的主要视角。',.42,.14],
 ['车间巡视视频','11.5 秒现场巡视，沿工位观察屋面、工作台、钻塔与通道的关系。',0,0]
];
const QUESTIONS=[
 {mod:'motor',ask:'请在整机上点出，哪一组部件向钻机提供旋转动力？',reason:'蓝色机壳上的散热筋、尾部风罩与轴伸端，是识别动力电机的三个外部特征。'},
 {mod:'hoist',ask:'钢丝绳绕在哪个总成上？请在整机上点选。',reason:'卷扬总成用卷筒收放钢丝绳，钢丝绳在两侧挡盘之间排布。'},
 {mod:'spindle',ask:'请找到钻杆穿过的竖直总成。',reason:'沿钻杆向上，可以依次找到立轴、导向构件与顶部卡盘。'},
 {mod:'panel',ask:'请点出能同时找到双表和成排球头手柄的位置。',reason:'操纵面板集中布置显示仪表和操纵杆。双表的外圈与球头手柄有明显的轮廓差别。'},
 {mod:'motor',id:'motor-rotor',ask:'在分解的电动机中，找到与输出轴同轴转动的转子。',reason:'转子位于定子内孔中，中心轴向外传递转矩。此内部结构按通用电机原理示意。'},
 {mod:'hoist',id:'hoist-rope',ask:'在分解的卷扬总成中，点出盘绕在筒体上的钢丝绳。',reason:'绳圈沿卷筒轴向排列，表面连续的螺旋线有助于它和挡盘、制动带区分。'}
];
const PATHS={
 motor:'M3 9h3V7h11l3 3v6l-3 2H6v-2H3zm5 0v6m3-6v6m3-6v6m6-3h2M5 20h13',
 drive:'M2 10h5v4H2m5-6h4v8H7zm4 2h3m0-3h4v10h-4zm4 3h4v4h-4',
 hoist:'M3 5h3v14H3zm15 0h3v14h-3zM6 8h12M6 16h12M8 9v6m3-6v6m3-6v6m3-6v6',
 spindle:'M7 3h10v3H7zm2 3v12m6-12v12M6 11h12v3H6zm3 7h6v2H9zm3 2v2',
 panel:'M2 5h20v14H2z M7 8a2 2 0 1 0 .01 0m9 0a2 2 0 1 0 .01 0M7 14v2m3-2v2m3-2v2m3-2v2',
 frame:'M2 15h20v4H2zm2 0V8h3v7m10 0V8h3v7M7 10h10M1 21h22',
 cube:'m12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5m-9 5v10',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 layers:'m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 9 9 5 9-5',reset:'M4 10a8 8 0 1 1 1 7m-2-6 1-7m-1 7 7-1',
 pin:'M12 22s7-8.6 7-14a7 7 0 1 0-14 0c0 5.4 7 14 7 14zm0-16a2.5 2.5 0 1 1-.01 0',
 cut:'M3 4h16v16H3zM6 16l9-9m-4 10 5-5M1 22 22 1',photo:'M3 5h18v14H3zm2 12 5-6 4 4 3-3 3 5M16 8h.01',
 back:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',down:'m6 9 6 6 6-6',close:'m5 5 14 14m0-14L5 19',
 walk:'M13 3a1.5 1.5 0 1 0 .01 0m-2 5 4 1 4 4m-8-5-4 5-3 1m8-4-1 6 5 6m-5-6-5 6',
 eye:'M2 12s3-6 10-6 10 6 10 6-3 6-10 6S2 12 2 12zm10-3a3 3 0 1 0 .01 0',
 book:'M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2zm9 2v15',
 play:'m8 5 11 7-11 7z',target:'M12 2v4m0 12v4M2 12h4m12 0h4m-6-13a9 9 0 1 0 .01 0',tower:'m3 21 9-19 9 19m-15-6h12M9 9h6m-8 6 10 5m0-5L7 20',
 zoomin:'M11 4a7 7 0 1 0 .01 0m5 12 5 5m-14-10h7m-3.5-3.5v7',zoomout:'M11 4a7 7 0 1 0 .01 0m5 12 5 5m-14-10h7',check:'m4 12 5 5L20 6',video:'M3 6h12v12H3zm12 4 6-3v10l-6-3'
};
function icon(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="'+PATHS[k]+'"/></svg>';}
const $=s=>document.getElementById(s);
const btn=(action,label,ic='',cls='secondary')=>'<button class="'+cls+'" data-action="'+action+'">'+(ic?icon(ic):'')+label+'</button>';

// Depth-buffered software renderer for teaching PCs with disabled WebGL.
// Geometry, camera, picking, clipping and part transforms are shared with the WebGL path.
function createSoftwareRenderer(canvas){
 const bytes=Uint8Array.from(atob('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'),c=>c.charCodeAt(0));
 const core=new WebAssembly.Instance(new WebAssembly.Module(bytes),{env:{abort(){throw Error('渲染缓冲区错误');}}}).exports;
 const mem=core.memory,ctx=canvas.getContext('2d',{alpha:false}),shSize=672;
 let cursor=65536;function reserve(bytes){const ptr=cursor;cursor=(cursor+bytes+15)&~15;if(cursor>mem.buffer.byteLength)mem.grow(Math.ceil((cursor-mem.buffer.byteLength)/65536)+8);return ptr;}
 function upload(array){const ptr=reserve(array.byteLength);new Uint8Array(mem.buffer,ptr,array.byteLength).set(new Uint8Array(array.buffer,array.byteOffset,array.byteLength));return ptr;}
 const matrices=reserve(304),shadow=reserve(shSize*shSize*4),geo=new WeakMap(),maps=new WeakMap(),colors=new WeakMap();
 let temp=0,tempBytes=0,frame=0,depth=0,pixelsAllocated=0,w=0,h=0,sig='',imageData;
 const mvp=new THREE.Matrix4(),lvp=new THREE.Matrix4(),pv=new THREE.Matrix4(),mv=new THREE.Matrix4(),lm=new THREE.Matrix4(),norm=new THREE.Matrix3(),color=new THREE.Color(),frustum=new THREE.Frustum(),lc=new THREE.OrthographicCamera(-5,5,5,-5,.1,25);
 function cacheGeo(g){
  if(geo.has(g))return geo.get(g);let p=g.attributes.position;if(!p)return null;
  if(!g.attributes.normal)g.computeVertexNormals();
  const indexed=g.index?new Uint32Array(g.index.array):null;
  const a={p:upload(new Float32Array(p.array)),n:upload(new Float32Array(g.attributes.normal.array)),uv:g.attributes.uv?upload(new Float32Array(g.attributes.uv.array)):0,idx:indexed?upload(indexed):0,ni:indexed?.length||0,count:p.count};
  const need=p.count*48+208;if(need>tempBytes){tempBytes=Math.ceil(need/65536)*65536;temp=reserve(tempBytes);}
  geo.set(g,a);return a;
 }
 function bitmap(t){
  if(!t||!t.image||!t.image.width)return null;const img=t.image;if(maps.has(img))return maps.get(img);
  const b=document.createElement('canvas');let scale=Math.min(1,(img.width/img.height>3?1600:720)/Math.max(img.width,img.height));b.width=Math.max(1,Math.round(img.width*scale));b.height=Math.max(1,Math.round(img.height*scale));
  const c=b.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0,b.width,b.height);
  const levels=reserve(8*12);let previous=b;
  for(let i=0;i<8;i++){
   let mip=previous;if(i){mip=document.createElement('canvas');mip.width=Math.max(1,previous.width>>1);mip.height=Math.max(1,previous.height>>1);mip.getContext('2d',{willReadFrequently:true}).drawImage(previous,0,0,mip.width,mip.height);}
   const data=mip.getContext('2d').getImageData(0,0,mip.width,mip.height),ptr=upload(data.data);
   new Uint32Array(mem.buffer,levels+i*12,3).set([ptr,mip.width,mip.height]);previous=mip;
  }
  const item={ptr:levels,w:b.width,h:b.height};maps.set(img,item);return item;
 }
 function setSize(ww,hh){
  const scale=Math.min(1.14,Math.sqrt(820000/Math.max(1,ww*hh)));w=Math.max(2,Math.round(ww*scale));h=Math.max(2,Math.round(hh*scale));canvas.width=w;canvas.height=h;
  if(w*h>pixelsAllocated){pixelsAllocated=Math.max(900000,Math.ceil(w*h/32768)*32768);frame=reserve(pixelsAllocated*4);depth=reserve(pixelsAllocated*4);}
  imageData=ctx.createImageData(w,h);core.buffers(frame,depth,w,h,shadow,shSize);
 }
 function setMat(ptr,m){new Float32Array(mem.buffer,ptr,m.elements.length).set(m.elements);}
 function render(sc,cam){
  if(!w||!h)return;sc.updateMatrixWorld();cam.updateMatrixWorld();
  pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);frustum.setFromProjectionMatrix(pv);
  lc.position.set(-4.05,8.9,4.75);lc.lookAt(0,1,0);lc.updateMatrixWorld();lvp.multiplyMatrices(lc.projectionMatrix,lc.matrixWorldInverse);
  const drawList=[],shadowList=[];sc.traverseVisible(o=>{
   if(!o.isMesh||o.material?.transparent||Array.isArray(o.material))return;
   if(o.userData.pick&&o.castShadow)shadowList.push(o);
   if(!o.frustumCulled||frustum.intersectsObject(o))drawList.push(o);
  });
  let nextSig=[S.mode,S.mod,S.actual.toFixed(4),S.solo?S.sel:'',S.cut].join('/');if(nextSig!==sig){
   core.clearShadow();for(const o of shadowList){const g=cacheGeo(o.geometry);lm.multiplyMatrices(lvp,o.matrixWorld);setMat(matrices,lm);core.shadowMesh(g.p,g.count,g.idx,g.ni,matrices,temp);}
   sig=nextSig;
  }
  core.background(S.mode==='room'?1:0);
  for(const o of drawList){
   const g=cacheGeo(o.geometry);if(!g)continue;const m=o.material;
   mvp.multiplyMatrices(pv,o.matrixWorld);lm.multiplyMatrices(lvp,o.matrixWorld);norm.getNormalMatrix(o.matrixWorld);
   setMat(matrices,mvp);setMat(matrices+64,lm);setMat(matrices+128,o.matrixWorld);setMat(matrices+192,norm);new Float32Array(mem.buffer,matrices+256,3).set([cam.position.x,cam.position.y,cam.position.z]);
   let c=colors.get(m);if(!c){color.copy(m.color||new THREE.Color(0xffffff)).convertLinearToSRGB();c=[color.r*255,color.g*255,color.b*255];colors.set(m,c);}
   let tex=bitmap(m.map),matMetal=m.metalness||0;
   core.material(c[0],c[1],c[2],matMetal,m.emissive?.r>.25?m.emissiveIntensity:0,tex?.ptr||0,tex?.w||1,tex?.h||1,m.map?.repeat.x||1,m.map?.repeat.y||1,m.side===THREE.DoubleSide?1:0,m.clippingPlanes?.length?m.clippingPlanes[0].constant:99999,o.userData.stageGround?1:0);
   core.draw(g.p,g.n,g.uv,g.count,g.idx,g.ni,matrices,temp);
  }
  imageData.data.set(new Uint8ClampedArray(mem.buffer,frame,w*h*4));ctx.putImageData(imageData,0,0);
 }
 function capture(transparent=false){
  if(!transparent)return canvas.toDataURL('image/png');
  const copy=new ImageData(new Uint8ClampedArray(imageData.data),w,h),z=new Float32Array(mem.buffer,depth,w*h);
  for(let i=0;i<z.length;i++)if(z[i]===0)copy.data[i*4+3]=0;
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(copy,0,0);return c.toDataURL('image/png');
 }
 return {software:true,capture,capabilities:{getMaxAnisotropy:()=>1},setSize,render,domElement:canvas};
}

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const stage=document.querySelector('#viewport'),canvas=document.querySelector('#canvas');
const scene=new THREE.Scene(),machine=new THREE.Group(),env=new THREE.Group(),tower=new THREE.Group(),studio=new THREE.Group();
scene.add(machine,env,tower,studio);
let renderer,renderError=false;
try{
 renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance',stencil:false});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.localClippingEnabled=true;
}catch(err){try{renderer=createSoftwareRenderer(canvas);}catch(fallbackError){console.error(fallbackError);renderError=true;document.body.classList.add('no-webgl');}}
const camera=new THREE.PerspectiveCamera(36,1,.035,100);
const modules={},parts={},texCache=new Map(),geoCache=new Map();
const photoKeys=['photo1','photo2','photo3','photo4','photo5','photo6','photo7'];
const loader=new THREE.TextureLoader();let surfaceLoading=false;
THREE.DefaultLoadingManager.onStart=()=>{surfaceLoading=true;document.body.classList.add('loading-assets');};
THREE.DefaultLoadingManager.onLoad=()=>{surfaceLoading=false;document.body.classList.remove('loading-assets');dirty=true;};
function imgTex(key,rx=1,ry=1){
 const id=key+'|'+rx+'|'+ry;
 if(texCache.has(id))return texCache.get(id);
 const url=ASSET[key];if(!url)throw Error('纹理未打包 '+key);
 const t=loader.load(url,()=>{dirty=true});t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=renderer?Math.min(8,renderer.capabilities.getMaxAnisotropy()):1;texCache.set(id,t);return t;
}
let dirty=true;
function metal(color,roughness=.58,metalness=.35,map=null){
 const m=new THREE.MeshStandardMaterial({color,roughness,metalness});
 if(map){m.map=imgTex(map);m.bumpMap=imgTex('grain');m.bumpScale=.0035;}
 return m;
}
const M={green:metal(0xffffff,.62,.28,'paint-green'),greenDark:metal(0xdce5cc,.66,.32,'paint-deepgreen'),blue:metal(0xffffff,.52,.34,'paint-blue'),blueDark:metal(0xa6c0c9,.62,.35,'paint-blue'),black:metal(0xcbcbc8,.65,.52,'cast-black'),iron:metal(0xc2c3bf,.58,.63,'cast-iron'),steel:metal(0xa4a8a3,.38,.76),chrome:metal(0xdce0d9,.24,.86),brass:metal(0xc0a366,.42,.65),copper:metal(0xad542b,.39,.68),rust:metal(0xd8c4a9,.74,.36,'raw-rust'),rubber:metal(0x292d2b,.88,.02),cream:metal(0xd5cead,.58,.18),red:metal(0x923f31,.66,.25)};
function part(mod,id,name,desc,offset,evidence='实拍可见'){
 if(parts[id])throw Error('重复零件编号 '+id);
 if(!modules[mod]){modules[mod]=new THREE.Group();modules[mod].name=mod;machine.add(modules[mod]);}
 const g=new THREE.Group();g.name=name;g.userData={mod,id,name,desc,evidence,offset:V(...offset)};
 parts[id]=g;modules[mod].add(g);return g;
}
function mesh(p,g,m,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
function cached(k,f){let g=geoCache.get(k);if(!g){g=f();geoCache.set(k,g);}return g;}
function box(p,m,x,y,z,w,h,d){let a=mesh(p,cached('box',()=>new THREE.BoxGeometry()),m,x,y,z);a.scale.set(w,h,d);return a;}
function bevel(p,m,x,y,z,w,h,d,r=.018){
 return mesh(p,cached('rb'+[w,h,d,r],()=>new RoundedBoxGeometry(w,h,d,2,Math.min(r,w*.45,h*.45,d*.45))),m,x,y,z);
}
function cyl(p,m,x,y,z,rt,rb,len,axis='y',seg=48){
 const o=mesh(p,cached('c'+[rt,rb,len,seg],()=>new THREE.CylinderGeometry(rt,rb,len,seg)),m,x,y,z);
 if(axis==='x')o.rotation.z=-Math.PI/2;else if(axis==='z')o.rotation.x=Math.PI/2;return o;
}
function rod(p,m,a,b,r,seg=12){
 const v=V(...a),d=V(...b).sub(v),o=mesh(p,cached('rod'+seg,()=>new THREE.CylinderGeometry(1,1,1,seg)),m);o.position.copy(v).addScaledVector(d,.5);o.scale.set(r,d.length(),r);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;
}
function tor(p,m,x,y,z,r,t,axis='z'){
 const o=mesh(p,cached('t'+[r,t],()=>new THREE.TorusGeometry(r,t,10,56)),m,x,y,z);if(axis==='y')o.rotation.x=-Math.PI/2;else if(axis==='x')o.rotation.y=Math.PI/2;return o;
}
function sphere(p,m,x,y,z,r){let a=mesh(p,cached('sphere',()=>new THREE.SphereGeometry(1,20,14)),m,x,y,z);a.scale.setScalar(r);return a;}
function bolt(p,x,y,z,r,axis='y',m=M.steel){return cyl(p,m,x,y,z,r,r,r*.79,axis,6);}
function hose(p,m,points,r){const curve=new THREE.CatmullRomCurve3(points.map(a=>V(...a)));return mesh(p,new THREE.TubeGeometry(curve,Math.max(20,points.length*7),r,8,false),m);}
function face(p,mat,x,y,z,w,h){return mesh(p,new THREE.PlaneGeometry(w,h),mat,x,y,z);}
function sticker(key){return new THREE.MeshStandardMaterial({map:imgTex(key),metalness:.12,roughness:.66,side:THREE.DoubleSide});}
// Combine immutable geometry within each selectable part. Cells keep the workshop frustum-cullable.
function batch(root, spatial=false){
 root.updateWorldMatrix(true,true);
 const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),bins=new Map(),remove=[];
 root.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||!o.visible||o.userData.keep)return;
  let cell='';if(spatial){let a=V().setFromMatrixPosition(o.matrixWorld);cell=[Math.floor(a.x/4),Math.floor(a.z/4),Math.floor(a.y/3)].join('.');}
  let key=[o.material.uuid,cell,o.castShadow,o.receiveShadow,o.geometry.attributes.color?.itemSize||0].join('/');
  if(!bins.has(key))bins.set(key,{items:[],m:o.material,cast:o.castShadow,recv:o.receiveShadow});
  bins.get(key).items.push({o,matrix:new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld)});remove.push(o);
 });
 bins.forEach(b=>{
  if(b.items.length===1){remove.splice(remove.indexOf(b.items[0].o),1);return;}
  const geometries=b.items.map(({o,matrix})=>{
   let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(matrix);
   Object.keys(g.attributes).filter(k=>!['position','normal','uv','color'].includes(k)).forEach(k=>g.deleteAttribute(k));
   if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
   g.clearGroups();return g;
  });
  const geo=mergeGeometries(geometries,false);
  if(!geo){b.items.forEach(({o})=>{const i=remove.indexOf(o);if(i>=0)remove.splice(i,1)});return;}
  const obj=new THREE.Mesh(geo,b.m);obj.castShadow=b.cast;obj.receiveShadow=b.recv;root.add(obj);geometries.forEach(g=>g.dispose());
 });
 remove.forEach(o=>o.removeFromParent());
}

// XY-4 power unit. Longitudinal shafts share the X axis. Subparts are authored
// in the assembled coordinate frame so that the same meshes serve both views.
function buildPower() {
  const H = 1.09;
  const TAU = Math.PI * 2;
  const V = (x,y,z) => new THREE.Vector3(x,y,z);
  const emit = (p,g,m) => mesh(p,g,m,0,0,0);
  const at = (g,x,y,z) => g.translate(x,y,z);
  const axisX = (r,length,n=48) => new THREE.CylinderGeometry(r,r,length,n).rotateZ(-Math.PI/2);
  const brick = (x,y,z,w,h,d) => at(new THREE.BoxGeometry(w,h,d),x,y,z);

  // Batch repeated ribs, blades and mesh wires without breaking picking by part.
  function batch(p,mat,geometries) {
    if (!geometries.length) return;
    const positions=[], normals=[], uvs=[];
    for(const source of geometries) {
      const g=source.index ? source.toNonIndexed() : source;
      const v=g.getAttribute('position'), n=g.getAttribute('normal'), uv=g.getAttribute('uv');
      for(let i=0;i<v.count;i++) {
        positions.push(v.getX(i),v.getY(i),v.getZ(i));
        normals.push(n.getX(i),n.getY(i),n.getZ(i));
        uvs.push(uv ? uv.getX(i) : 0,uv ? uv.getY(i) : 0);
      }
      if(g!==source)g.dispose();
      source.dispose();
    }
    const out=new THREE.BufferGeometry();
    out.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    out.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
    out.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
    emit(p,out,mat);
  }
  function turned(p,mat,profile,cy=H,cz=0,segments=72) {
    // Each [x,r] pair adds one shoulder, retaining recesses and open bores.
    const path=profile.map(([x,r])=>new THREE.Vector2(r,x));
    const geo=new THREE.LatheGeometry(path,segments);
    geo.rotateZ(-Math.PI/2); geo.translate(0,cy,cz);
    emit(p,geo,mat);
  }
  function annulus(p,m,x,rOuter,rInner,l,cy=H,cz=0) {
    const a=x-l/2,b=x+l/2;
    turned(p,m,[[a,rInner],[a,rOuter],[b,rOuter],[b,rInner],[a,rInner]],cy,cz);
  }
  function ringBoltPositions(p,x,rad,count,mat=M.iron) {
    for(let i=0;i<count;i++){
      const angle=TAU*(i+.5)/count;
      bolt(p,x,H+Math.cos(angle)*rad,Math.sin(angle)*rad,.012,'x',mat);
    }
  }
  function strip(points,r,curveSegments=24,tubeSegments=6,closed=false) {
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points,closed,'centripetal'),curveSegments,r,tubeSegments,closed);
  }
  function extrudeXY(outline,depth,z) {
    const shape=new THREE.Shape();
    outline.forEach(([x,y],i)=>i ? shape.lineTo(x,y) : shape.moveTo(x,y));
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:6}).translate(0,0,z);
  }
  function roundedBox(w,h,d,r) {
    const x=-w/2,y=-h/2,s=new THREE.Shape();
    s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
    s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);
    s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
    return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:r*.16,bevelThickness:r*.16,bevelSegments:2,curveSegments:4}).translate(0,0,-d/2);
  }
  const motor=(id,title,body,delta,verify)=>part('motor',id,title,body,delta,verify||'实拍可见');
  const drive=(id,title,body,delta,verify)=>part('drive',id,title,body,delta,verify||'实拍可见');

  // The exposed channel rails sit above the drilling machine's green plinth.
  const feet=motor('motor-feet','机脚与安装滑座','比较机脚、压紧螺栓和槽钢的位置。它们把电机壳体固定在主机底座上，同时保留轴端的对中位置。',[0,-.12,0]);
  for(const x of [-1.87,-1.40]) {
    box(feet,M.rust,x,.731,0,.123,.021,.70);
    box(feet,M.rust,x,.70,0,.014,.064,.70);
    box(feet,M.rust,x,.668,0,.123,.012,.70);
    for(const z of [-.26,.26]) {
      cyl(feet,M.iron,x,.758,z,.011,.011,.062,'y',12);
      cyl(feet,M.rust,x,.758,z,.022,.022,.014,'y',6);
    }
  }
  for(const z of [-.176,.176]){
    box(feet,M.blueDark,-1.644,.765,z,.66,.047,.12);
    for(const x of [-1.87,-1.41]){
      const web=extrudeXY([[x-.065,.789],[x+.065,.789],[x+.028,.884],[x-.022,.914]],.033,z-.016);
      emit(feet,web,M.blue);
      bolt(feet,x,.795,z+Math.sign(z)*.035,.014,'y',M.rust);
    }
    box(feet,M.blueDark,-1.643,.80,z-.045*Math.sign(z),.59,.052,.07);
  }

  const housing=motor('motor-casing','铸造机壳与散热筋','沿轴向排列的散热筋扩大壳体与空气接触的面积。壳体包住定子，顶部的吊环可作为辨认外形的标志。',[0,.20,.82]);
  turned(housing,M.blue,[[-1.933,.232],[-1.933,.253],[-1.921,.268],[-1.888,.274],[-1.861,.254],[-1.334,.254],[-1.320,.269],[-1.287,.269],[-1.278,.262],[-1.278,.232],[-1.933,.232]]);
  // Front/rear faces of industrial frame are flatter than a circular motor:
  // parallel-sided cast fins extend the silhouettes to the side faces.
  const fins=[];
  for(let j=-6;j<=6;j++) {
    const off=j*.0348;
    const r=Math.sqrt(.253*.253-off*off);
    const outer=.294-Math.max(Math.abs(j)-4,0)*.011;
    for(const side of [-1,1]){
      const d=outer-r;
      const g=roundedBox(.520-.006*Math.abs(j),.013,d+.016,.005);
      g.translate(-1.606,H+off,side*(r+d*.5-.003));fins.push(g);
    }
  }
  for(let j=-4;j<=4;j++){
    const off=j*.043; const r=Math.sqrt(.253*.253-off*off);
    for(const side of [-1,1]){
      const top=.288-Math.abs(j)*.002;
      if(top<=r) continue;
      const g=roundedBox(.511-(Math.abs(j)>2?.014:0),top-r+.012,.014,.004);
      g.translate(-1.608,H+side*(top+r)*.5,off);fins.push(g);
    }
  }
  batch(housing,M.blue,fins);
  for(const x of [-1.866,-1.338])annulus(housing,M.blueDark,x,.267,.246,.012);
  // Cast eye lifting ring, short threaded stem and raised boss.
  cyl(housing,M.blue,-1.625,H+.293,0,.044,.054,.025);
  cyl(housing,M.iron,-1.625,H+.318,0,.017,.018,.035,'y',14);
  tor(housing,M.iron,-1.625,H+.365,0,.036,.0085,'z');
  // Small unmarked metal plate: the individual rating values are illegible in the photograph.
  box(housing,M.steel,-1.744,H+.269,.121,.119,.004,.041);
  for(const x of [-1.795,-1.690]) bolt(housing,x,H+.274,.122,.004,'y',M.iron);

  const cover=motor('motor-endbell','驱动端盖','输出轴穿过端盖中心。端盖的环形凸台、加强筋和周缘紧固点共同形成轴端支承的外形。',[.61,.30,.36]);
  turned(cover,M.blue,[[-1.29,.053],[-1.29,.25],[-1.280,.270],[-1.260,.281],[-1.24,.281],[-1.222,.264],[-1.211,.245],[-1.202,.207],[-1.188,.146],[-1.169,.110],[-1.145,.103],[-1.14,.086],[-1.145,.058],[-1.29,.053]]);
  const ribs=[];
  for(let k=0;k<6;k++){
    const a=TAU*(k+.18)/6;
    const profile=[[-1.227,.116],[-1.164,.102],[-1.209,.233],[-1.239,.255]];
    ribs.push(extrudeXY(profile,.016,-.008).rotateX(a).translate(0,H,0));
  }
  batch(cover,M.blue,ribs);
  annulus(cover,M.blueDark,-1.139,.10,.058,.014);
  annulus(cover,M.rubber,-1.13,.073,.053,.009);
  ringBoltPositions(cover,-1.242,.253,6,M.blueDark);

  const shroud=motor('motor-fanhood','风罩与进风格栅','从电机尾部端视，蓝色罩壳的圆形网面清晰可见。透过格栅可以找到风扇的位置。',[-1.06,.02,0]);
  turned(shroud,M.blue,[[-2.166,.220],[-2.169,.242],[-2.163,.269],[-2.149,.286],[-2.131,.298],[-2.096,.306],[-1.949,.303],[-1.902,.296],[-1.896,.288],[-1.905,.282],[-2.089,.291],[-2.125,.284],[-2.143,.269],[-2.153,.245],[-2.153,.220],[-2.166,.220]]);
  const grid=[];
  for(let i=-13;i<=13;i++){
    const b=i*.0156;
    const len=2*Math.sqrt(.223*.223-b*b);
    grid.push(brick(-2.160,H+b,0,.0045,.0032,len));
    grid.push(brick(-2.157,H,b,.0045,len,.0033));
  }
  batch(shroud,M.blueDark,grid);
  tor(shroud,M.blueDark,-2.159,H,0,.220,.003,'x');
  annulus(shroud,M.blueDark,-1.903,.302,.286,.012);
  for(let k=0;k<5;k++){
    const a=TAU*(k+.28)/5;
    const outer=.303;
    const loc=[-1.91,H+Math.cos(a)*outer,Math.sin(a)*outer];
    sphere(shroud,M.iron,loc[0],loc[1],loc[2],.009);
  }
  // Flaked enamel on upper rear cowl; dimensions and placement sampled qualitatively from the reference.
  const chips=[]; let seed=7413;
  function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
  for(let k=0;k<28;k++){
    const a=(rand()-.42)*2.7, x=-2.105+rand()*.147;
    const rr=.306-(x+2.096)*.017;
    const w=.0023+rand()*.0052,h=.0016+rand()*.0033;
    const leaf=new THREE.Shape();
    leaf.moveTo(-w*.9,0);leaf.lineTo(-w*.33,h*.8);leaf.lineTo(w*.38,h);
    leaf.lineTo(w,-h*.32);leaf.lineTo(-w*.3,-h*.63);leaf.closePath();
    const g=new THREE.ShapeGeometry(leaf);
    g.rotateX(a-Math.PI/2).translate(x,H+Math.cos(a)*(rr+.001),Math.sin(a)*(rr+.001));
    chips.push(g);
  }
  batch(shroud,M.steel,chips);

  const fan=motor('motor-fan','轴端冷却风扇','风扇连接在轴端。观察叶片方向与风罩的位置关系，再对照机壳外侧的纵向散热筋。',[-.60,.51,-.12],'原理示意');
  cyl(fan,M.black,-2.022,H,0,.062,.062,.071,'x');
  cyl(fan,M.blueDark,-2.008,H,0,.13,.13,.019,'x');
  const blades=[];
  for(let i=0;i<11;i++){
    const pos=[],norm=[],geo=new THREE.BufferGeometry();
    for(let s=0;s<8;s++){
      const a=i*TAU/11+s*.026, b=a+.026, r=.057+s*.020, t=r+.020;
      const p=(x,rad,ag)=>[x,H+Math.cos(ag)*rad,Math.sin(ag)*rad];
      const aa=p(-2.048+s*.001,r,a),bb=p(-1.992,r,a+.11),cc=p(-1.992,t,b+.11),dd=p(-2.048+(s+1)*.001,t,b);
      pos.push(...aa,...bb,...cc,...aa,...cc,...dd,...cc,...bb,...aa,...dd,...cc,...aa);
    }
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.computeVertexNormals();blades.push(geo);
  }
  batch(fan,M.black,blades);

  const stator=motor('motor-stator','定子铁芯与绕组','定子固定在机壳内。铜色线圈沿铁芯槽口分布，通入交流电后建立旋转磁场；中心的圆孔留给转子。',[-.03,.83,-.12],'原理示意');
  annulus(stator,M.iron,-1.605,.229,.178,.423);
  const laminations=[];
  for(let j=0;j<28;j++){
    const x=-1.807+j*.0149;
    const ring=new THREE.TorusGeometry(.228,.0014,4,48).rotateY(Math.PI/2).translate(x,H,0);
    laminations.push(ring);
  }
  batch(stator,M.steel,laminations);
  const teeth=[],coils=[];
  for(let i=0;i<24;i++){
    const a=TAU*i/24;
    teeth.push(brick(-1.605,.169,0,.427,.023,.022).rotateX(a).translate(0,H,0));
    // Hairpin wire ends turn between neighbouring stator slots. The bore stays open.
    if(i%2===0) for(let j=0;j<3;j++){
      const t=a+j*.020, u=t+.30;
      const radial=(x,r,ang)=>V(x,H+r*Math.cos(ang),r*Math.sin(ang));
      const line=[radial(-1.817,.170,t),radial(-1.841-j*.006,.180,t+.032),radial(-1.86-j*.006,.193,(t+u)*.5),
        radial(-1.84-j*.006,.181,u-.029),radial(-1.811,.17,u),radial(-1.398,.17,u),radial(-1.37+j*.006,.182,u-.030),
        radial(-1.354+j*.006,.193,(t+u)*.5),radial(-1.374+j*.006,.18,t+.03),radial(-1.4,.17,t)];
      coils.push(strip(line,.0033,64,5,true));
    }
  }
  batch(stator,M.steel,teeth);
  batch(stator,M.copper,coils);

  const rotor=motor('motor-rotor','转子与输出轴','转子位于定子孔中，转矩经同轴的输出端传向联接段。分解时沿轴线比较轴肩、铁芯和两端的配合位置。',[.82,.04,-.19],'原理示意');
  turned(rotor,M.steel,[[-2.055,.001],[-2.055,.026],[-2.025,.026],[-2.022,.035],[-1.91,.035],[-1.907,.044],[-1.830,.044],[-1.826,.060],[-1.40,.06],[-1.394,.048],[-1.25,.048],[-1.241,.054],[-1.12,.054],[-1.116,.047],[-1.023,.047],[-1.021,.001]]);
  cyl(rotor,M.iron,-1.606,H,0,.145,.145,.425,'x',72);
  const coreGrooves=[], rotBars=[];
  for(let i=0;i<26;i++)coreGrooves.push(new THREE.TorusGeometry(.145,.0011,4,64).rotateY(Math.PI/2).translate(-1.81+i*.0162,H,0));
  for(let i=0;i<24;i++){
    const a=TAU*i/24;
    const r=.1452;
    rotBars.push(strip(Array.from({length:5},(_,j)=>V(-1.816+j*.105,H+Math.cos(a+j*.032)*r,Math.sin(a+j*.032)*r)),.0022,8,4));
  }
  batch(rotor,M.steel,coreGrooves);batch(rotor,M.brass,rotBars);
  for(const x of [-1.823,-1.388]) {
    cyl(rotor,M.iron,x,H,0,.147,.147,.012,'x',64);
    tor(rotor,M.brass,x,H,0,.132,.006,'x');
  }
  box(rotor,M.iron,-1.075,H+.047,0,.064,.009,.014);

  const terminals=motor('motor-terminals','接线盒与引线','转到电机背面可看见接线盒。盒体位于机壳外侧，电缆由盒体引出，风罩位于相邻的轴端。',[0,.29,-.70]);
  emit(terminals,at(roundedBox(.236,.183,.105,.023),-1.66,H+.035,-.275),M.blue);
  emit(terminals,at(roundedBox(.247,.191,.014,.021),-1.66,H+.035,-.333),M.blueDark);
  for(const dx of [-.096,.096])for(const dy of [-.065,.065])bolt(terminals,-1.66+dx,H+.035+dy,-.345,.008,'z',M.iron);
  cyl(terminals,M.iron,-1.695,H-.076,-.294,.027,.023,.045,'y',6);
  emit(terminals,strip([V(-1.695,H-.092,-.291),V(-1.70,.91,-.321),V(-1.78,.811,-.332),V(-1.91,.747,-.307),V(-2.025,.698,-.354)],.012,30,8),M.rubber);

  // Visually observed: central rounded cowl, narrower wrap guard, a long
  // belt cover on the far side, and a rust-brown shaft end between them.
  const support=drive('drive-support','传动支座','观察绿色支架下的安装底脚和螺栓。支架固定外壳，使它与电机输出端保持相对位置。',[0,-.13,-.07]);
  for(const z of [-.203,.203]) {
    box(support,M.greenDark,-.542,.689,z,.36,.036,.095);
    for(const x of [-.669,-.426])bolt(support,x,.715,z,.016,'y',M.rust);
    emit(support,extrudeXY([[-.716,.708],[-.367,.708],[-.403,.778],[-.461,.968],[-.571,.982],[-.626,.823]],.049,z-.0245),M.green);
  }
  const coupling=drive('drive-coupling','轴端联接件','观察电机轴与传动轴之间的轮毂和接合面。两个端部在同一轴线上，联接件将转矩从电机传到主机。',[-.26,.34,.25]);
  turned(coupling,M.rust,[[-1.117,.047],[-1.117,.069],[-1.096,.082],[-1.041,.083],[-1.029,.120],[-1.011,.132],[-.979,.139],[-.962,.132],[-.962,.049],[-1.117,.047]]);
  annulus(coupling,M.rubber,-.949,.132,.050,.022);
  turned(coupling,M.iron,[[-.937,.048],[-.937,.131],[-.922,.136],[-.9,.125],[-.878,.093],[-.841,.093],[-.834,.078],[-.836,.048],[-.937,.048]]);
  ringBoltPositions(coupling,-.965,.104,6,M.rust);

  const hoop=drive('drive-hoop','弧形防护罩','浅绿色弧罩跨过联接段，两侧窄支脚落到底板。沿轴向观察，可以看到罩体与旋转件之间留有间隙。',[0,.68,.11]);
  function arch(p,x,wide,r,cy,cz,mat,start=-Math.PI*.52,span=Math.PI*1.04,thick=.016) {
    // Centred on the top of the shaft; left/right ends lead into straight legs.
    const pos=[];
    const vertex=(side,rad,a)=>[x+side*wide*.5,cy+Math.cos(a)*rad,cz+Math.sin(a)*rad];
    const face=(a,b,c,d)=>pos.push(...a,...b,...c,...a,...c,...d);
    for(let i=0;i<48;i++) {
      const a=start+i*span/48,b=start+(i+1)*span/48;
      const q=[vertex(-1,r,a),vertex(1,r,a),vertex(1,r,b),vertex(-1,r,b)];
      const qi=[vertex(-1,r-thick,a),vertex(1,r-thick,a),vertex(1,r-thick,b),vertex(-1,r-thick,b)];
      face(q[0],q[3],q[2],q[1]);face(qi[0],qi[1],qi[2],qi[3]);
      face(q[0],q[1],q[2],q[3]);face(qi[0],qi[3],qi[2],qi[1]);
      face(q[0],qi[0],qi[3],q[3]);face(q[1],q[2],qi[2],qi[1]);
    }
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();emit(p,g,mat);
  }
  arch(hoop,-.84,.16,.180,H,0,M.green);
  for(const z of [-.172,.172]) {
    box(hoop,M.green,-.84,.900,z,.16,.363,.015);
    box(hoop,M.greenDark,-.84,.715,z,.176,.018,.066);
    for(const x of [-.894,-.786])bolt(hoop,x,.733,z,.012,'y',M.rust);
  }

  const bell=drive('drive-bell','传动壳体与端部法兰','联接件右侧可见扩径的绿色铸造壳体。周缘凸缘和紧固点勾勒出壳体的分界。',[.09,.39,.64]);
  turned(bell,M.green,[[-.805,.095],[-.805,.120],[-.791,.138],[-.751,.142],[-.721,.155],[-.665,.196],[-.607,.232],[-.577,.253],[-.563,.270],[-.529,.279],[-.510,.270],[-.508,.251],[-.476,.252],[-.434,.231],[-.425,.195],[-.381,.173],[-.345,.164],[-.329,.176],[-.302,.17],[-.300,.140],[-.353,.137],[-.427,.165],[-.480,.216],[-.55,.237],[-.589,.217],[-.647,.176],[-.73,.118],[-.784,.095],[-.805,.095]]);
  annulus(bell,M.greenDark,-.513,.275,.244,.013);
  for(let n=0;n<8;n++){const a=TAU*(n+.5)/8;bolt(bell,-.534,H+Math.cos(a)*.253,Math.sin(a)*.253,.013,'x',M.greenDark);}
  const shaft=drive('drive-shaft','传动轴与轴肩','拆开罩壳后可以观察到示意轴上的直径变化。轴肩给配合件提供轴向定位，轴芯与外部联接件共轴。',[.48,.02,-.22],'原理示意');
  turned(shaft,M.chrome,[[-.974,.001],[-.974,.046],[-.832,.046],[-.827,.058],[-.731,.058],[-.729,.064],[-.629,.064],[-.626,.076],[-.460,.076],[-.450,.059],[-.34,.059],[-.334,.049],[-.226,.049],[-.224,.001]]);
  box(shaft,M.iron,-.911,H+.048,0,.064,.01,.015);

  const bearing=drive('drive-bearing','滚动轴承示意','剖视分解中可辨认内圈、外圈和滚动体。内圈随轴配合，外圈由壳体支承，滚动体位于两圈之间。',[.23,.73,-.37],'原理示意');
  for(const x of [-.723,-.397]){
    annulus(bearing,M.chrome,x,.116,.099,.033);
    annulus(bearing,M.steel,x,.078,.059,.034);
    const balls=[];
    for(let j=0;j<11;j++) {
      const a=TAU*j/11;
      balls.push(new THREE.SphereGeometry(.0122,12,8).translate(x,H+.088*Math.cos(a),.088*Math.sin(a)));
    }
    batch(bearing,M.chrome,balls);
    for(const t of [-.009,.009])tor(bearing,M.brass,x+t,H,0,.087,.0028,'x');
  }

  const sideGuard=drive('drive-sidecover','侧面带传动护罩','转到机组背面，观察斜向伸出的罩体。它覆盖从上方轴端通往低处的传动区。',[0,.29,-.81]);
  // Closed-end capsule in the YZ plane, extruded along the machine axis.
  const startY=H,startZ=-.015, endY=.813,endZ=-.478, topR=.161,bottomR=.087;
  const dy=endY-startY,dz=endZ-startZ,ang=Math.atan2(dz,dy);
  const pts=[];
  for(let i=0;i<=24;i++){const a=ang+Math.PI/2+i*Math.PI/24;pts.push([startY+Math.cos(a)*topR,startZ+Math.sin(a)*topR]);}
  for(let i=0;i<=24;i++){const a=ang-Math.PI/2+i*Math.PI/24;pts.push([endY+Math.cos(a)*bottomR,endZ+Math.sin(a)*bottomR]);}
  const cross=new THREE.Shape();pts.forEach(([y,z],i)=>i?cross.lineTo(-z,y):cross.moveTo(-z,y));cross.closePath();
  // Open toward the main machine, rolled rim on its far face.
  function coverSkin(p,xc,depth,points,mat){
    const positions=[];
    for(let j=0;j<points.length;j++){
      const a=points[j],b=points[(j+1)%points.length],l=xc-depth/2,r=xc+depth/2;
      positions.push(l,...a,l,...b,r,...b,l,...a,r,...b,r,...a,r,...b,l,...b,l,...a,r,...a,r,...b,l,...a);
    }
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.computeVertexNormals();emit(p,g,mat);
  }
  const sideX=-.755;
  coverSkin(sideGuard,sideX,.081,pts,M.greenDark);
  const faceG=new THREE.ExtrudeGeometry(cross,{depth:.009,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:1}).rotateY(Math.PI/2);
  faceG.translate(sideX-.049,0,0);emit(sideGuard,faceG,M.green);
  for(const [yy,zz] of [[H+.078,-.02],[.806,-.49]])bolt(sideGuard,sideX-.054,yy,zz,.012,'x',M.iron);

  const belt=drive('drive-belt','带轮与传动带示意','内部以一对带轮演示柔性传动的路径。观察环形带怎样跨越两个不同位置的轴心；轮径与张紧量仅供原理认知。',[-.19,.53,-.47],'原理示意');
  function sheave(x,cy,cz,rad){
    const w=.045;
    turned(belt,M.iron,[[x-w,.043],[x-w,rad],[x-w*.73,rad],[x-w*.42,rad-.013],[x-.004,rad],[x+.004,rad],[x+w*.42,rad-.013],[x+w*.73,rad],[x+w,rad],[x+w,.043],[x-w,.043]],cy,cz);
    annulus(belt,M.rust,x,rad-.015,.024,.013,cy,cz);
  }
  sheave(sideX,startY,startZ,.125);
  sheave(sideX,endY,endZ,.061);
  // Exact common external tangents of unequal circles.
  const L=Math.hypot(dy,dz), alpha=Math.acos((.125-.061)/L), a1=ang+alpha,a2=ang-alpha;
  const beltline=[];
  for(let i=0;i<=32;i++){
    const a=a1+i*(TAU-2*alpha)/32;
    beltline.push(V(sideX,startY+Math.cos(a)*.125,startZ+Math.sin(a)*.125));
  }
  for(let i=0;i<=32;i++){
    const a=a2+i*2*alpha/32;
    beltline.push(V(sideX,endY+Math.cos(a)*.061,endZ+Math.sin(a)*.061));
  }
  for(const ofs of [-.019,.019]){
    const points=beltline.map(v=>[v.y,v.z]);
    coverSkin(belt,sideX+ofs,.014,points,M.rubber);
  }
}

// Hoist and spindle assets. Positive z faces the instrument panel.
function buildHoist() {
  const tau = Math.PI * 2;
  const H = (id, label, note, delta, evidence) => part('hoist', id, label, note, delta, evidence || '实拍可见');
  const S = (id, label, note, delta, evidence) => part('spindle', id, label, note, delta, evidence || '实拍可见');

  // A turned section can have a central through-hole and actual stepped shoulders.
  function turned(parent, mat, x, y, z, axis, section, resolution = 64) {
    const points = section.map(([height, radius]) => new THREE.Vector2(radius, height));
    const geometry = new THREE.LatheGeometry(points, resolution);
    if (axis === 'x') geometry.rotateZ(-Math.PI / 2);
    if (axis === 'z') geometry.rotateX(Math.PI / 2);
    return mesh(parent, geometry, mat, x, y, z);
  }

  function throughCircle(shape, x, y, radius) {
    const hole = new THREE.Path();
    hole.absarc(x, y, radius, 0, tau, true);
    shape.holes.push(hole);
  }

  function extrude(parent, mat, x, y, z, axis, shape, depth, bevel = .003) {
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth, curveSegments: 32, bevelEnabled: bevel > 0,
      bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2
    });
    geometry.translate(0, 0, -depth / 2);
    if (axis === 'x') geometry.rotateY(-Math.PI / 2); // profile x corresponds to world z
    if (axis === 'y') geometry.rotateX(-Math.PI / 2);
    return mesh(parent, geometry, mat, x, y, z);
  }

  function polygon(points) {
    const shape = new THREE.Shape();
    shape.moveTo(...points[0]);
    for (const point of points.slice(1)) shape.lineTo(...point);
    shape.closePath();
    return shape;
  }

  function arcStrip(parent, material, x, y, z, axis, ri, ro, start, stop, width) {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, ro, start, stop, false);
    shape.absarc(0, 0, ri, stop, start, true);
    shape.closePath();
    return extrude(parent, material, x, y, z, axis, shape, width, .002);
  }

  function ringOfBolts(parent, center, axis, radius, count, size, material, phase = 0) {
    const [x, y, z] = center;
    for (let i = 0; i < count; ++i) {
      const a = phase + i * tau / count;
      const u = radius * Math.cos(a), v = radius * Math.sin(a);
      if (axis === 'x') bolt(parent, x, y + v, z + u, size, 'x', material);
      if (axis === 'y') bolt(parent, x + u, y, z + v, size, 'y', material);
      if (axis === 'z') bolt(parent, x + u, y + v, z, size, 'z', material);
    }
  }

  function pipe(parent, mat, points, r, segments = 32) {
    const path = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    return mesh(parent, new THREE.TubeGeometry(path, segments, r, 8, false), mat);
  }

  function spring(parent, x, y, z, height, radius, wire, turns) {
    const points = [];
    for (let i = 0; i <= turns * 12; i++) {
      const t = i / (turns * 12), a = t * turns * tau;
      points.push([x + radius * Math.cos(a), y + height * t, z + radius * Math.sin(a)]);
    }
    pipe(parent, M.black, points, wire, turns * 14);
  }

  const ax = .41, ay = 1.9;
  const pedestal = H('hoist-pedestal', '卷扬支承架', '两端的铸造支座跨在机箱上方。沿支座的底脚向上观察，可以找到卷筒轴的中心线。', [0, -.16, -.60]);
  for (const x of [-.055, .897]) {
    const s = new THREE.Shape();
    s.moveTo(-.32,-.435); s.lineTo(.32,-.435); s.lineTo(.32,-.375);
    s.lineTo(.245,-.345); s.lineTo(.133,.014);
    s.quadraticCurveTo(.115,.128,.025,.139); s.lineTo(-.035,.139);
    s.quadraticCurveTo(-.120,.11,-.140,.010);
    s.lineTo(-.277,-.347); s.lineTo(-.32,-.375); s.closePath();
    throughCircle(s,0,0,.070);
    const arch = new THREE.Path();
    arch.moveTo(-.133,-.357); arch.lineTo(.132,-.357); arch.lineTo(.050,-.161);
    arch.quadraticCurveTo(0,-.124,-.055,-.166); arch.closePath(); s.holes.push(arch);
    extrude(pedestal, M.greenDark, x, ay, 0, 'x', s, .075, .007);
    box(pedestal, M.green, x, 1.465, 0, .16, .055, .69);
    for (const z of [-.27,.27]) {
      bolt(pedestal, x, 1.505, z, .027, 'y', M.iron);
    }
    turned(pedestal, M.green, x, ay, 0, 'x', [
      [-.064,.070],[-.064,.116],[-.046,.128],[.049,.128],[.064,.116],[.064,.070],[-.064,.070]
    ]);
    ringOfBolts(pedestal, [x-.071,ay,0], 'x', .100, 4,.012,M.iron,.78);
  }

  const drum = H('hoist-barrel', '卷筒筒体', '钢丝绳绕在筒体外圆。展开绳层后，沿筒壁可以看到轴孔与两侧挡盘所在的位置。', [0, .30, -.12]);
  turned(drum, M.iron, ax, ay, 0, 'x', [
    [-.307,.092],[-.307,.262],[-.288,.278],[-.265,.264],[.265,.264],
    [.288,.278],[.307,.262],[.307,.092],[-.307,.092]
  ]);
  for (const side of [-1,1]) {
    turned(drum,M.black,ax+side*.249,ay,0,'x',[
      [-.022,.260],[-.022,.274],[.022,.274],[.022,.260],[-.022,.260]
    ]);
  }
  const shaft = H('hoist-axle', '卷筒支承轴', '观察贯穿卷筒和两侧支座的同一轴线。外露轴端按照片造型，内部轴肩为说明装配关系而简化。', [-.55, .18, .14], '原理示意');
  turned(shaft,M.steel,ax,ay,0,'x',[
    [-.587,0],[-.587,.049],[-.576,.065],[-.456,.065],[-.456,.082],
    [-.285,.082],[-.285,.091],[.283,.091],[.283,.082],[.465,.082],
    [.465,.058],[.583,.058],[.583,0]
  ]);
  box(shaft,M.iron,ax-.163,ay+.090,0,.158,.011,.026);
  for (const x of [ax-.398, ax+.400]) {
    turned(shaft,M.black,x,ay,0,'x',[[-.013,.082],[-.013,.102],[.013,.102],[.013,.082],[-.013,.082]],48);
  }

  const rope = H('hoist-rope', '钢丝绳绕层', '绕层表面的绳股连续绕过卷筒。沿一圈跟踪可以看出相邻圈并排排列，挡盘限制绳层向两端散开。', [0,.78,.06]);
  turned(rope,M.iron,ax,ay,0,'x',[
    [-.267,.264],[-.267,.289],[.267,.289],[.267,.264],[-.267,.264]
  ]);
  // One continuous swept mesh, with a stranded surface and tangentially laid turns.
  {
    const turns=18, loops=turns*88, sides=14, length=.519, radius=.301, wire=.0148;
    const positions=[], colors=[], indices=[], uv=[];
    const tint=new THREE.Color();
    for (let i=0; i<=loops; i++) {
      const u=i/loops, a=tau*turns*u, cy=Math.cos(a), sz=Math.sin(a);
      for (let j=0; j<=sides; j++) {
        const v=j/sides, b=tau*v;
        const strand=0.5+0.5*Math.cos(6*b - 26*a);
        const r=wire*(.945+.055*strand);
        const radial=radius+r*Math.cos(b);
        positions.push(ax-length/2+length*u+r*Math.sin(b), ay+radial*cy, radial*sz);
        const value=.52+.37*strand+.07*Math.sin(2.3*a);
        tint.setRGB(value*.82,value*.86,value*.83);
        colors.push(tint.r,tint.g,tint.b); uv.push(u*turns,v);
        if (i<loops && j<sides) {
          const k=i*(sides+1)+j,l=k+sides+1;
          indices.push(k,l,k+1, k+1,l,l+1);
        }
      }
    }
    const geom = new THREE.BufferGeometry();
    geom.setIndex(indices); geom.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geom.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geom.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geom.computeVertexNormals();
    const cableSurface=new THREE.MeshStandardMaterial({color:0x3d4744,roughness:.52,metalness:.63,vertexColors:true,side:THREE.DoubleSide});
    mesh(rope,geom,cableSurface);
  }

  const rims=H('hoist-flanges','卷筒挡盘','卷筒两端的大圆盘界定缠绳宽度。转到电机端观察，能看清盘面上的开孔、轮毂和外缘。',[.03,.03,.70]);
  for (const x of [ax-.299,ax+.299]) {
    const s=new THREE.Shape();
    s.absarc(0,0,.416,0,tau,false);
    throughCircle(s,0,0,.092);
    for (let i=0;i<6;i++){
      const a=(i+.1)*tau/6;
      throughCircle(s,.287*Math.cos(a),.287*Math.sin(a),.060);
    }
    extrude(rims,M.black,x,ay,0,'x',s,.039,.004);
    turned(rims,M.greenDark,x,ay,0,'x',[
      [-.032,.380],[-.032,.412],[-.026,.423],[.025,.423],[.032,.412],[.032,.380],[-.032,.380]
    ]);
    turned(rims,M.iron,x,ay,0,'x',[
      [-.053,.091],[-.053,.128],[-.041,.142],[-.024,.154],[.024,.154],[.041,.137],[.053,.125],[.053,.091],[-.053,.091]
    ]);
  }

  const bands = H('hoist-bands','制动带与支耳','沿圆盘的外缘可见带形构件。将制动带移开，观察它包围圆周的位置，并与前侧的拉杆对照。',[0,.60,-.58]);
  const lever = H('hoist-linkage','制动手柄与弹簧','两个长手柄分别伸出。沿手柄根部向下，依次辨认枢轴、竖直拉杆、回位弹簧和调节螺母。',[.06,.31,.89]);
  for (const [j,x] of [ax-.323,ax+.323].entries()) {
    arcStrip(bands,M.green,x,ay,0,'x',.426,.459,-.36,Math.PI*1.30,.078);
    arcStrip(bands,M.rust,x,ay,0,'x',.422,.428,-.36,Math.PI*1.30,.064);
    const by=1.98, bz=.425;
    for (const dx of [-.042,.042]) {
      const ear=polygon([[-.064,-.03],[.036,-.046],[.071,.083],[.044,.128],[-.023,.119]]);
      throughCircle(ear,.022,.078,.018);
      extrude(bands,M.greenDark,x+dx,by,bz,'x',ear,.014);
    }
    cyl(lever,M.iron,x,by+.075,bz+.027,.028,.028,.134,'x',28);
    tor(lever,M.steel,x-.068,by+.075,bz+.027,.021,.003,'x');
    rod(lever,M.steel,[x,1.510,bz],[x,2.038,bz],.012);
    spring(lever,x,1.57,bz,.270,.035,.0075,11);
    for (const yy of [1.548,1.867]) {
      cyl(lever,M.iron,x,yy,bz,.049,.049,.017,'y',36);
      cyl(lever,M.steel,x,yy+.020,bz,.032,.032,.025,'y',6);
    }
    const tip = j ? [x+.035,2.56,.220] : [x-.09,2.14,1.00];
    const base=[x,by+.092,bz+.027], neck=base.map((v,k)=>v+(tip[k]-v)*.72);
    rod(lever,M.iron,base,tip,.018,20);
    rod(lever,M.black,neck,tip,.022,20); sphere(lever,M.black,...tip,.022);
  }

  const sx=1.92;
  const casting=S('spindle-case','回转传动壳体','右侧圆拱形铸件将水平传动端与立轴总成连接。辨认壳体分合面、紧固螺栓和前侧的两支短手柄。',[-.38,.02,-.60]);
  {
    const shape=new THREE.Shape();
    shape.moveTo(-.27,-.243);shape.lineTo(.278,-.243);shape.lineTo(.278,.014);
    shape.quadraticCurveTo(.244,.243,.064,.271);
    shape.quadraticCurveTo(-.093,.294,-.224,.186);
    shape.quadraticCurveTo(-.286,.128,-.275,-.014);shape.closePath();
    throughCircle(shape,0,0,.116);
    extrude(casting,M.green,1.284,1.855,0,'x',shape,.509,.012);
    const base=polygon([[-.272,0],[.296,0],[.295,.10],[.211,.256],[.194,.301],[-.178,.301],[-.202,.233],[-.270,.11]]);
    extrude(casting,M.green,1.286,1.440,0,'x',base,.518,.009);
    box(casting,M.greenDark,1.29,1.472,0,.636,.058,.636);
    box(casting,M.greenDark,1.29,1.813,0,.555,.029,.573);
    for (const x of [1.045,1.53]) for(const z of [-.242,.242]) bolt(casting,x,1.509,z,.023,'y',M.iron);
    for (const x of [1.147,1.425]) {
      const leverPlate=polygon([[-.041,-.060],[.034,-.060],[.051,-.019],[.049,.047],[.029,.066],[-.036,.061],[-.053,.039]]);
      extrude(casting,M.iron,x,1.954,.253,'z',leverPlate,.018);
      cyl(casting,M.steel,x,1.960,.274,.028,.028,.020,'z');
      rod(casting,M.chrome,[x,1.968,.286],[x-.012,1.823,.354],.009);
      sphere(casting,M.black,x-.013,1.818,.357,.020);
    }
    for(const x of [1.565,1.640]){
      turned(casting,x>1.60?M.black:M.greenDark,x,1.855,0,'x',[
        [-.034,.118],[-.034,.219],[-.017,.238],[.016,.238],[.034,.223],[.034,.118],[-.034,.118]
      ]);
      ringOfBolts(casting,[x+.038,1.855,0],'x',.195,8,.015,M.iron,.27);
    }
  }

  const carrier=S('spindle-carriage','回转器支承与导向座','绿色横向支座将立轴和两侧导向件连在一起。转动视角，从上方观察中间通孔与钻杆的对中关系。',[.40,-.16,-.48]);
  const guidePoints=[[-.118,-.160],[.118,.160],[-.118,.160],[.118,-.160]];
  for (const [y,size] of [[1.29,.93],[1.82,1],[2.316,.97]]) {
    const s = new THREE.Shape();
    const width=.246*size,depth=.233*size,corner=.086;
    s.moveTo(-width+corner,-depth);
    s.lineTo(width-corner,-depth);s.quadraticCurveTo(width,-depth,width,-depth+corner);
    s.lineTo(width,depth-corner);s.quadraticCurveTo(width,depth,width-corner,depth);
    s.lineTo(-width+corner,depth);s.quadraticCurveTo(-width,depth,-width,depth-corner);
    s.lineTo(-width,-depth+corner);s.quadraticCurveTo(-width,-depth,-width+corner,-depth);
    throughCircle(s,0,0,.113);
    for (const [dx,dz] of guidePoints) throughCircle(s,dx,-dz,.029);
    extrude(carrier,M.green,sx,y,0,'y',s,y===1.82?.114:.088,.009);
    for(const [dx,dz] of [[-.184,-.107],[.184,.107]]) bolt(carrier,sx+dx,y+.059,dz,.018,'y',M.iron);
  }
  turned(carrier,M.greenDark,sx,2.405,0,'y',[
    [-.055,.113],[-.055,.188],[.047,.202],[.062,.188],[.062,.113],[-.055,.113]
  ]);
  turned(carrier,M.black,sx,1.60,0,'y',[
    [-.218,.113],[-.218,.162],[-.16,.174],[.192,.174],[.22,.160],[.22,.113],[-.218,.113]
  ]);

  // Small enamel model badge on the spindle-end face, visible in the end-on survey.
  {
    const badgeX=sx+.250, badgeY=1.829;
    box(carrier,M.steel,badgeX,badgeY,0,.014,.098,.192);
    box(carrier,M.red,badgeX+.009,badgeY,0,.007,.089,.183);
    if(typeof document!=='undefined') {
      const cv=document.createElement('canvas');cv.width=256;cv.height=120;
      const context=cv.getContext('2d');
      if(context){
        context.fillStyle='#6d302c';context.fillRect(0,0,256,120);
        context.strokeStyle='#c5bda4';context.lineWidth=3;
        context.strokeRect(6,6,244,108);
        context.fillStyle='#d5cbb0';context.font='bold 61px Georgia, serif';
        context.textAlign='center';context.textBaseline='middle';
        context.fillText('XY-4',126,63);
        const badgeTex=new THREE.CanvasTexture(cv);
        badgeTex.colorSpace=THREE.SRGBColorSpace;
        const mat=new THREE.MeshStandardMaterial({map:badgeTex,metalness:.36,roughness:.57});
        const face=new THREE.PlaneGeometry(.180,.087).rotateY(Math.PI/2);
        mesh(carrier,face,mat,badgeX+.014,badgeY,0);
      }
    }
    for(const dz of [-.087,.087])for(const dy of [-.039,.039])
      bolt(carrier,badgeX+.015,badgeY+dy,dz,.005,'x',M.iron);
  }

  const cylinders=S('spindle-feed','给进缸体','立轴两侧可以看到深色缸筒和端部接头。给进机构沿立轴方向施力，与立轴的回转运动配合。',[.63,-.08,.38]);
  const rods=S('spindle-guides','导柱与外露杆件','抛光杆与深色缸体交错排列。转到正面并向上看，可辨认外露杆穿过导向座的位置。',[.46,.62,-.16]);
  for(const [index,[dx,dz]] of guidePoints.entries()){
    const x=sx+dx,z=dz;
    const sleeve=index<2;
    if(sleeve){
      turned(cylinders,M.black,x,1.22,z,'y',[
        [-.56,.032],[-.56,.064],[-.542,.077],[-.50,.077],[-.49,.067],[.49,.067],
        [.51,.078],[.553,.078],[.562,.032],[-.56,.032]
      ],48);
      cyl(cylinders,M.iron,x,1.766,z,.060,.071,.037,'y');
      tor(cylinders,M.black,x,1.79,z,.043,.007,'y');
      cyl(rods,M.chrome,x,2.056,z,.040,.040,.545,'y');
    } else {
      cyl(rods,M.chrome,x,1.474,z,.022,.022,1.71,'y',32);
      for(const y of [1.281,1.826,2.325]){
        turned(rods,M.steel,x,y,z,'y',[
          [-.014,.022],[-.014,.035],[.014,.035],[.014,.022],[-.014,.022]
        ],28);
      }
    }
  }
  {
    const manifold=guidePoints[0];
    const x=sx+manifold[0], z=manifold[1];
    cyl(cylinders,M.brass,x,1.078,z-.071,.035,.035,.055,'z',6);
    pipe(cylinders,M.rubber,[[x,1.078,z-.085],[x+.034,.99,-.37],[sx+.055,.78,-.47],[sx-.20,.80,-.49],[1.57,1.08,-.38]],.018);
  }

  const chuck=S('spindle-chuck','上部卡盘外壳','顶部黑色罩壳、金属环带和绿色底座沿同一轴线叠置。拆分后可从上方观察中央过杆孔。',[.05,.81,.06]);
  turned(chuck,M.green,sx,2.48,0,'y',[
    [-.060,.104],[-.060,.185],[-.042,.205],[.031,.205],[.052,.228],[.075,.228],[.075,.104],[-.06,.104]
  ]);
  turned(chuck,M.steel,sx,2.641,0,'y',[
    [-.095,.104],[-.095,.228],[-.086,.247],[-.065,.247],[-.061,.238],[.072,.238],
    [.080,.246],[.091,.246],[.096,.104],[-.095,.104]
  ]);
  // Surface grooves distinguish the exposed metallic band from the dark top cover.
  for(const yy of [2.578,2.588,2.694]){
    tor(chuck,M.iron,sx,yy,0,.238,.0025,'y');
  }
  turned(chuck,M.black,sx,2.794,0,'y',[
    [-.061,.104],[-.061,.239],[-.052,.247],[.048,.247],[.058,.238],[.062,.215],
    [.062,.109],[.053,.102],[-.061,.104]
  ]);
  ringOfBolts(chuck,[sx,2.547,0],'y',.211,8,.012,M.iron,.35);
  tor(chuck,M.iron,sx,2.851,0,.110,.005,'y');

  // Flexible return line along the back of the head. Its open curve remains legible in side view.
  cyl(chuck,M.iron,sx,2.570,-.233,.023,.023,.036,'z',6);
  pipe(carrier,M.rubber,[[sx,2.570,-.248],[sx+.036,2.509,-.278],
    [sx+.09,2.199,-.287],[sx+.114,1.70,-.321],[sx+.140,1.26,-.343],
    [sx+.115,1.017,-.355],[sx+.011,.965,-.374],[sx-.070,.986,-.365]],.012);

  const inner=S('spindle-sleeve','中空立轴与夹持界面','沿空心轴向下看，中央留出钻杆通道。上方分块用来表示夹紧接触，实机的夹持件形状与数量待拆检核验。',[-.18,.38,.75],'原理示意');
  turned(inner,M.steel,sx,1.611,0,'y',[
    [-.845,.060],[-.845,.091],[-.807,.105],[-.685,.105],[-.662,.097],[.52,.097],
    [.548,.110],[.704,.110],[.718,.098],[.866,.098],[.875,.060],[-.845,.060]
  ]);
  for(let i=0;i<3;i++){
    const a=i*tau/3;
    arcStrip(inner,M.brass,sx,2.575,0,'y',.055,.092,a+.065,a+tau/3-.065,.101);
  }
  for(const y of [1.346,1.913]){
    turned(inner,M.brass,sx,y,0,'y',[[-.022,.096],[-.022,.11],[.022,.11],[.022,.096],[-.022,.096]],48);
  }

  const gears=S('spindle-gears','换向齿轮副','两只示意锥齿轮的轴线相交，用于说明水平输入与立轴回转的换向关系。实际齿形、齿数与装配尺寸需以图纸核验。',[-.29,.61,.28],'原理示意');
  function bevel(parent, x,y,z, axis, root, tip, height, teeth, bore) {
    const vertices=[],indices=[];
    const n=teeth*6;
    const levels=[[-height*.50,root*.79,0],[-height*.40,root,1],[height*.46,tip,1],[height*.50,tip*.87,0]];
    const toothProfile=[0,.06,.92,1,.87,.05];
    for(const [h,rr,amplitude] of levels){
      for(let i=0;i<n;i++){
        const a=i*tau/n;
        const r=rr*(.88+.12*toothProfile[i%6]*amplitude);
        vertices.push(r*Math.cos(a),h,r*Math.sin(a));
      }
    }
    for(let l=0;l<levels.length-1;l++)for(let i=0;i<n;i++){
      const a=l*n+i,b=l*n+(i+1)%n,c=(l+1)*n+i,d=(l+1)*n+(i+1)%n;
      indices.push(a,c,b,b,c,d);
    }
    for(const l of [0,levels.length-1]){
      const base=vertices.length/3;
      for(let i=0;i<n;i++){
        const a=i*tau/n;
        vertices.push(bore*Math.cos(a),levels[l][0],bore*Math.sin(a));
      }
      for(let i=0;i<n;i++){
        const j=(i+1)%n,a=l*n+i,b=l*n+j,c=base+i,d=base+j;
        if(l===0) indices.push(a,b,c,b,d,c); else indices.push(a,c,b,b,c,d);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setIndex(indices);geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.computeVertexNormals();
    if(axis==='x')geo.rotateZ(-Math.PI/2);else if(axis==='-y')geo.rotateX(Math.PI);
    mesh(parent,geo,M.steel,x,y,z);
  }
  bevel(gears,sx,1.756,0,'y',.205,.139,.082,28,.10);
  bevel(gears,1.728,1.876,0,'x',.119,.073,.091,16,.045);
  cyl(gears,M.steel,1.42,1.876,0,.046,.046,.59,'x');

  const drill=S('spindle-rod','钻杆与下端套口','沿设备的竖直中心线向下追踪，钻杆穿过下端套口，伸向平台开口。切换到俯视可查看两者的同轴关系。',[.78,-.36,-.08]);
  turned(drill,M.rust,sx,1.32,0,'y',[
    [-1.275,0],[-1.275,.037],[-1.259,.044],[-1.192,.044],[-1.184,.051],
    [-.91,.051],[-.895,.047],[1.285,.047],[1.297,.040],[1.297,0]
  ],48);
  turned(drill,M.black,sx,.704,0,'y',[
    [-.105,.053],[-.105,.119],[-.085,.139],[-.042,.139],[-.035,.149],[.071,.149],
    [.082,.139],[.098,.139],[.105,.124],[.105,.053],[-.105,.053]
  ]);
  cyl(drill,M.iron,sx+.135,.70,0,.038,.038,.032,'x',12);
}

function buildBody(){
 const greenSkin=metal(0xffffff,.69,.23,'skin-cabinet'),faceSkin=metal(0xffffff,.65,.25,'skin-panel'),darkSkin=metal(0xf5f2dd,.64,.4,'skin-black');
 function plateShape(parent,m,coords,holes,depth,z){
  const s=new THREE.Shape();coords.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();
  for(const a of holes){const h=new THREE.Path();if(a.length===3){h.absarc(a[0],a[1],a[2],0,2*Math.PI,true);}else{const [x,y,w,he]=a;h.moveTo(x,y);h.lineTo(x,y+he);h.lineTo(x+w,y+he);h.lineTo(x+w,y);h.closePath();}s.holes.push(h);}
  return mesh(parent,new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:1,bevelSize:.005,bevelThickness:.005,curveSegments:20}),m,0,0,z);
 }
 const bed=part('frame','frame-rail','纵向底梁','沿黑色底座两侧寻找纵梁。梁端的圆孔、上翼缘和竖向加强板，在正面与背面照片中都能找到。',[0,-.48,0]);
 for(const z of [-.48,.48]){
  plateShape(bed,darkSkin,[[-2.38,.19],[-2.26,.105],[1.82,.105],[1.94,.20],[1.94,.57],[1.88,.63],[-2.38,.63]],[[-2.12,.30,.075],[1.74,.28,.083]],.072,z-.036);
  box(bed,M.black,-.21,.625,z,4.34,.044,.17);
  for(let x=-1.84;x<1.7;x+=.58)box(bed,M.black,x,.36,z+(z>0?.039:-.039),.024,.49,.024);
 }
 const cross=part('frame','frame-cross','横梁与安装耳','从主机端部观察横梁如何把两条纵梁连成底座。立轴下方留有钻杆通过的空间。',[0,-.30,-.60]);
 for(let x of [-2.19,-1.36,-.42,.51,1.49]){box(cross,M.black,x,.41,0,.14,.31,1);box(cross,M.iron,x,.58,0,.21,.036,1.08);}
 for(let z of [-.40,.40]){
  plateShape(cross,M.iron,[[1.65,.18],[2.19,.18],[2.27,.25],[2.27,.44],[1.65,.44]],[[2.14,.31,.075]],.075,z);
 }
 const deck=part('frame','frame-sill','斜腹板机座','左侧浅绿色腹板有长方形开口。透过开口可以看见黑色底梁和上方电机支承的相对位置。',[-.46,0,.60]);
 for(let z of [-.455,.44]){
  plateShape(deck,greenSkin,[[-2.31,.64],[-2.21,.88],[-.26,.88],[-.21,.63]],[[-2.14,.697,.175,.10],[-1.49,.697,.20,.10],[-.66,.697,.195,.10]],.065,z);
  for(let x of [-2.22,-1.70,-1.13,-.49])bolt(deck,x,.648,z+.015,.029);
 }
 const h=part('frame','frame-body','主箱体','观察升降机支架和回转器下方的承载面。箱体背面有检视盖，正面安装了操纵面板。',[0,.3,-.85]);
 for(let z of [-.49,.47])bevel(h,greenSkin,.705,1.025,z,2.03,.80,.085,.033);
 for(let x of [-.295,1.705])bevel(h,greenSkin,x,1.03,0,.075,.80,.97,.022);
 bevel(h,M.greenDark,.70,1.408,0,2.07,.068,1.06);
 bevel(h,M.greenDark,.70,.665,0,2.1,.065,1.09);
 for(let x of [-.22,.10,.53,1.03,1.62])for(let z of [-.46,.46])bolt(h,x,1.456,z,.029);
 const rear=part('frame','frame-cover','背面检视盖','两处浅浮凸筋和一圈紧固件标出了检视盖边界。拆解视图可从盖板侧观察箱体。',[.15,0,-1.05]);
 bevel(rear,greenSkin,.72,1.02,-.552,1.69,.60,.068,.024);
 for(let x of [.32,1.13])for(let sign of [-1,1])rod(rear,M.greenDark,[x-.24,.91,-.592],[x,1.10+sign*.035,-.592],.019);
 for(let x of [-.04,.33,.76,1.16,1.48])for(let y of [.773,1.265])bolt(rear,x,y,-.59,.022,'z',M.iron);
 const panel=part('panel','panel-face','仪表安装面板','先看双表的金属表圈，再沿下缘找到铰链。面板下半部的纵向开槽为手柄留出移动空间。',[0,.07,.76]);
 bevel(panel,faceSkin,.69,1.044,.554,1.22,.69,.058,.032);
 for(let x of [.118,1.266])for(let y of [.743,1.35])bolt(panel,x,y,.591,.016,'z',M.iron);
 for(let x of [.27,1.17]){cyl(panel,M.iron,x,.704,.586,.019,.019,.12,'x',20);box(panel,M.steel,x,.73,.582,.098,.046,.012);}
 const g=part('panel','panel-dials','双表与表圈','两只圆表并排嵌在面板上。观察表盘、指针与表圈，再从背面看接头。本实物的量程和读数未核验。',[-.46,.61,.68]);
 let i=0;
 for(let x of [.344,1.033]){
  let y=1.22;cyl(g,M.iron,x,y,.60,.135,.135,.064,'z');
  tor(g,M.chrome,x,y,.642,.123,.012,'z');cyl(g,M.cream,x,y,.646,.113,.113,.012,'z');
  const circle=mesh(g,new THREE.CircleGeometry(.11,64),sticker(i++?'dial-b':'dial-a'),x,y,.654);
  tor(g,M.steel,x,y,.655,.111,.0038);cyl(g,M.brass,x,y,.523,.027,.033,.09,'z',12);
 }
 const lever=part('panel','panel-levers','操纵手柄组','从操纵面看，黑色球头位于一排纵槽前方。转到侧面，观察各手柄的支点和伸出方向。',[.49,-.10,.82]);
 for(let j=0;j<5;j++){
  const x=.37+j*.117,top=.91+.036*(j%3),endx=x-.034-.058*(j===0);
  bevel(lever,M.black,x,.948,.586,.029,.167,.014,.009);
  cyl(lever,M.iron,x,.913,.599,.022,.022,.044,'z',20);
  rod(lever,M.steel,[x,.92,.61],[endx,top,.76+j*.009],.011,12);sphere(lever,M.black,endx,top,.76+j*.009,.032);
 }
 cyl(lever,M.black,1.189,.923,.612,.047,.047,.074,'z',24);
 const tags=part('panel','panel-tags','铭牌与挡位标牌','黑底铭牌的型号栏可辨认出 XY-4。上下观察，找到铭牌铆钉，再对照实拍核查它与双表的位置。',[.87,.34,.36]);
 const pm=sticker('plate'),sm=sticker('shift');
 bevel(tags,M.brass,1.51,1.292,.525,.277,.244,.022,.008);face(tags,pm,1.51,1.292,.542,.268,.235);
 bevel(tags,M.cream,-.162,1.298,.519,.127,.137,.008,.005);face(tags,sm,-.162,1.298,.526,.12,.13);
 for(let x of [1.391,1.629])for(let y of [1.19,1.39])bolt(tags,x,y,.548,.006,'z',M.brass);
 for(let j=0;j<4;j++){box(tags,M.cream,.41+j*.16,.807,.589,.067,.029,.008);box(tags,M.iron,.41+j*.16,.808,.594,.043,.011,.002);}
 const sh=part('panel','panel-selector','侧置长手柄','从双表左侧找到一支独立长手柄，再沿杆身向里找球铰位置。注意它与面板下方的短手柄组分属不同位置。',[-.82,0,.46]);
 cyl(sh,M.black,-.158,1.136,.521,.081,.081,.048,'z');sphere(sh,M.iron,-.158,1.136,.56,.039);rod(sh,M.steel,[-.158,1.136,.56],[-.216,.962,.759],.017);sphere(sh,M.black,-.216,.962,.759,.038);
 const valve=part('panel','panel-valve','阀芯与阀体','教学示意用剖开的阀体和阶梯阀芯解释手柄位移怎样改变油路的连通关系。本机的阀芯数量、油路连接和挡位映射待图纸核验。',[.08,-.38,-.42],'原理示意');
 bevel(valve,M.iron,.69,.946,.384,.76,.15,.14,.022);
 for(let j=0;j<4;j++){let x=.43+.17*j;cyl(valve,M.chrome,x,.945,.38,.017,.017,.28,'z',16);for(let z of [.285,.35,.41])cyl(valve,M.brass,x,.945,z,.031,.031,.028,'z',18);bolt(valve,x,1.037,.365,.028);}
 const pipes=part('panel','panel-lines','接头与示意油管','从仪表背部的管接头开始，沿管线观察它与阀体的位置关系。这里展示的是原理连接，本机的实际走管尚待核对。',[-.33,-.24,-.64],'原理示意');
 for(let j=0;j<4;j++){let x=.37+j*.18;hose(pipes,M.rubber,[[x,1.19,.46],[x,1.13,.28],[x+.08,.90,.20],[x+.21,.84,.33]],.013);cyl(pipes,M.brass,x,1.19,.482,.021,.021,.045,'z',6);}
}

// Adjustment of the relative assembly positions from the two unobstructed views.
function alignSurvey(){
 const deck=parts['frame-sill'];
 for(const z of [-.355,.355]){
   box(deck,M.greenDark,-1.18,.916,z,2.11,.073,.083);
   box(deck,M.rust,-1.77,.957,z,1.18,.026,.118);
 }
 for(const x of [-2.03,-1.49,-.59,-.35])box(deck,M.greenDark,x,.925,0,.13,.078,.77);
 function apply(root,sx,sy,sz,dx,dy,dz,keepDials=false){
  const g=new THREE.Group();g.position.set(dx,dy,dz);g.scale.set(sx,sy,sz);
  const old=[...root.children];root.add(g);
  if(keepDials){
   for(const obj of old){const xx=obj.position.x<.65?.344:1.033;obj.position.x+=dx+xx*(sx-1);obj.position.y+=dy+1.22*(sy-1);}
   g.removeFromParent();return;
  }
  for(const obj of old)g.add(obj);
 }
 for(const p of Object.values(parts)){
  const {mod,id}=p.userData;
  if(mod==='motor')apply(p,1,1,1,-.13,.30,0);
  else if(mod==='drive'){const s=1.34;apply(p,s,1,1,.15+(1-s)*(-.29),.30,0);}
  else if(mod==='hoist')apply(p,1,1,1,.10,.262,0);
  else if(mod==='spindle'){
   if(id==='spindle-case')apply(p,1,1,1,0,.262,0);
   else apply(p,1,1.23,1,0,0,0);
  }
  else if(mod==='panel'||id==='frame-body'||id==='frame-cover'){apply(p,.91,1.32,1,.15-.29*(1-.91),.63*(1-1.32),0,id==='panel-dials');}
 }
 parts['motor-endbell'].userData.offset.set(.50,.72,.35);parts['motor-rotor'].userData.offset.set(1.13,-.02,-.19);
 for(const [k,v] of Object.entries({motor:[-1.78,1.56,.18],drive:[-.60,1.55,.15],hoist:[.52,2.47,.06],spindle:[1.93,3.27,.08],panel:[.88,1.41,.64]}))INFO[k].anchor=v;
 machine.updateMatrixWorld(true);
}

const FITTED_PHOTOS={"0":{"pos":[-0.3469928814336921,2.6066165075923022,7.307687888952349],"up":[-0.06241829949479803,0.9915941858311226,-0.1133354600912305],"back":[-0.019872162982501596,0.112299604512297,0.9934756645055673],"fov":54.38555787957526,"points":12},"6":{"pos":[4.6936436949930425,2.061747047794935,5.842216877815004],"up":[-0.08099229298059445,0.9966778759443801,-0.008570885645283362],"back":[0.5988761334493407,0.05553624753690774,0.7989137012182772],"fov":46.21265371654515,"points":12}};
function buildWorkshop() {
  const tau = Math.PI * 2;
  const vec = p => new THREE.Vector3(...p);
  const material = (color, roughness=.84, metalness=0) => new THREE.MeshStandardMaterial({color,roughness,metalness});
  const textureMat = (name, repeatX=1, repeatY=1, options={}) => {
    const map = imgTex('env-'+name,repeatX,repeatY);
    map.anisotropy = 8;
    return new THREE.MeshStandardMaterial({color:0xffffff,map,roughness:.9,metalness:0,...options});
  };
  const plaster = textureMat('lime',2.5,1,{color:0xe1dfd2});
  const dirtyWall = textureMat('weatherwall',1,1);
  const leafPhoto = textureMat('treebelt',2.65,1,{side:THREE.DoubleSide,emissive:0x23281c,emissiveIntensity:.45});
  const decking=[0xffffff,0xf1ddd6,0xe9cdc4,0xe6d6c5].map(c=>textureMat('grating',1,1,{color:c,metalness:.22,roughness:.77}));
  const iron=material(0x4d514a,.76,.42), flake=material(0x784d36,.95,.24), steelDark=material(0x343b38,.7,.47);
  const bare=material(0x918877,.76,.3), towerGreen=material(0x436852,.71,.36), towerEdge=material(0x697e64,.69,.35);
  const steelGray=material(0x838987,.79,.26), roofSteel=material(0x979b93,.82,.28), trim=material(0xc7c6ae,.83,.15);
  const deep=material(0x3f433c,.98), cream=material(0xe3dbbc,.83,.18), white=material(0xcacabe,.85,.13);
  const yellow=material(0xd2a629,.72,.23), ochre=material(0x886c35,.9,.25), blue=material(0x286779,.73,.35);
  const red=material(0x963e32,.76,.35), gasket=material(0x272b28,.91), glass=material(0x647a78,.34,.24), darkGlass=material(0x455958,.47,.13);
  const tubeColors=[0x87634b,0x96735d,0x78675c,0x9a795a,0x776d60,0x695a4d].map(c=>material(c,.94,.27));
  const chalk=material(0xd2c9b7,.95);
  const surf=(parent,mat,x,y,z,w,h,yaw=0)=>{
    const o=mesh(parent,new THREE.PlaneGeometry(w,h),mat,x,y,z);
    o.rotation.y=yaw;
    return o;
  };
  const floorSheet=(parent,mat,x,z,w,d,y=.01)=>{
    const geom=new THREE.PlaneGeometry(w,d);
    const o=mesh(parent,geom,mat,x,y,z);
    o.rotation.x=-Math.PI/2;
    return o;
  };
  const curve=(parent,mat,coords,r,segments=24)=>{
    const path=new THREE.CatmullRomCurve3(coords.map(vec));
    return mesh(parent,new THREE.TubeGeometry(path,segments,r,6,false),mat);
  };
  const oriented=(parent,mat,a,b,w,depth)=>{
    const av=vec(a),bv=vec(b),v=bv.clone().sub(av);
    const o=box(parent,mat,(av.x+bv.x)/2,(av.y+bv.y)/2,(av.z+bv.z)/2,w,v.length(),depth);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
    return o;
  };
  const strip=(parent,mat,verts,indices,uv)=>{
    const geom=new THREE.BufferGeometry();
    geom.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
    if(uv)geom.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geom.setIndex(indices);geom.computeVertexNormals();
    return mesh(parent,geom,mat);
  };
  let seed=2881;
  const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
  // A recessed equipment well, open beneath the base and flanked by removable steel grating.
  box(env,deep,-.03,.025,0,5.04,.12,1.51);
  for(const z of [-.75,.75])box(env,steelDark,-.03,.104,z,5.0,.20,.065);
  const floor=textureMat('floor',10,7);
  floorSheet(env,floor,1.8,.5,38,24,-.016);
  // Longitudinal joints are visibly thinner than the edge angle, as on the concrete floor.
  for(const x of [-11.4,-7.7,-4.1,4.7,8.35,12.15])box(env,iron,x,-.010,0,.012,.016,18);
  for(const z of [-5.25,4.12,7.4])box(env,iron,1.6,-.009,z,32,.014,.012);
  const plate=(cx,cz,w,d,idx)=>{
    box(env,iron,cx,.151,cz,w,.102,d);
    floorSheet(env,decking[idx%4],cx,cz,w-.013,d-.013,.207);
    for(const s of [-1,1])box(env,flake,cx,.215,cz+s*(d/2-.012),w-.012,.012,.017);
  };
  let i=0;
  for(const z of [-1,1]){
    for(let a=0;a<8;a++)for(let b=0;b<2;b++){
      const x=-3.40+a*.98+.49;
      const zz=z*(.72+b*.74+.37);
      plate(x,zz,.975,.736,(i++ + (a%3))%4);
    }
  }
  for(let z=0;z<2;z++){
    plate(-2.95,-.36+z*.72,.89,.717,i++);
    for(let j=0;j<2;j++)plate(2.79+j*.98,-.36+z*.72,.974,.717,i++);
  }
  // Structural rails visible at the platform lip.
  for(const z of [-2.2,2.2]){
    box(env,steelDark,.49,.116,z,7.86,.16,.07);
    for(let a=0;a<7;a++)box(env,flake,-3.19+a*1.16,.060,z,.20,.10,.12);
  }
  // Low rear enclosure, with a mossy coping and foliage seen through its open upper band.
  const backZ=-4.35;
  box(env,plaster,1.85,1.39,backZ,25,2.78,.22);
  surf(env,dirtyWall,1.85,1.39,backZ+.116,25,2.78);
  box(env,material(0x696e51,.98),1.85,2.79,backZ,25,.15,.29);
  box(env,material(0x929277,.96),1.85,2.874,backZ,25,.04,.32);
  // The tree line uses image-derived variation, with individual silhouettes and hanging vines.
  const foliageRow=(yBase,z,span,peak,seedOffset)=>{
    const vertices=[],faces=[],uv=[],N=127;
    for(let k=0;k<=N;k++){
      const t=k/N,xx=-11.5+t*span;
      const upper=peak+.30*Math.sin(k*.205+seedOffset)+.28*Math.sin(k*.396+seedOffset*3)+.21*rand();
      const yy=yBase+upper;
      vertices.push(xx,yBase,z,xx,yy,z+.09*Math.sin(k*.25));
      uv.push(t,0,t,upper/(peak+.72)); if(k<N){const q=2*k;faces.push(q,q+2,q+1,q+1,q+2,q+3);}
    }strip(env,leafPhoto,vertices,faces,uv);
  };
  foliageRow(2.64,-5.20,27.5,2.74,.38);
  foliageRow(3.0,-5.99,28.8,3.35,.84);
  const bark=material(0x615d49,.98);
  for(let a=0;a<13;a++){
    const x=-10.6+a*2.02+(rand()-.5)*.75;
    const x1=x+(rand()-.5)*.8;
    rod(env,bark,[x,1.05,-5.55],[x1,4.25,-5.42],.065+rand()*.048);
    for(let k=0;k<3;k++){
      const xx=x1+(rand()-.5)*2.8;
      rod(env,bark,[x1,3.55+rand()*.8,-5.40],[xx,5.65+rand(),-5.42+rand()*.4],.025+rand()*.025,7);
    }
  }
  const rootMat=material(0x584b3d,.98);
  for(let n=0;n<59;n++){
    const x=-9.7+23*rand();
    if(x>2 && x<4.3)continue;
    const from=3.13+rand()*1.22, end=1.63+rand()*1.25, zz=-4.20+.02*rand();
    curve(env,rootMat,[[x,from,zz-.16],[x+.09,3.0,zz],[x+.15+rand()*.1,2.7,zz+.02],[x-.03+rand()*.3,end,zz]],.004+rand()*.006,8);
  }
  // Perimeter construction: the open bay connects the machine floor and the workbench aisle.
  const officeZ=7.65;
  function frameWindow(x,y,z,w,h,yaw){
    const g=new THREE.Group();env.add(g);g.position.set(x,y,z);g.rotation.y=yaw;
    box(g,deep,0,0,-.005,w+.11,h+.13,.055);
    box(g,darkGlass,0,0,.029,w-.035,h-.036,.022);
    for(const a of [-1,1]){
      box(g,trim,a*w/2,0,.064,.06,h+.06,.085);
      box(g,trim,0,a*h/2,.065,w+.10,.065,.08);
    }
    box(g,trim,0,h*.18,.07,w,.055,.09);
    for(let k=1;k<3;k++)box(g,trim,-w/2+w*k/3,0,.071,.043,h,.09);
    // Sky reflections differ pane-by-pane.
    const hg=h*.32-.055;
    for(let k=0;k<3;k++)box(g,glass,-w*.335+k*w/3,h*.334,.046,w/3-.064,hg,.015);
    box(g,chalk,0,-h/2-.057,.06,w+.21,.087,.23);
  }
  box(env,plaster,.2,2.90,officeZ,21.6,5.8,.28);
  for(const x of [-8.15,-2.9,2.8,7.7])frameWindow(x,1.78,officeZ-.147,2.32,1.52,Math.PI);
  const longFrame=(x,y,z,w,h,mat,yaw=0)=>{
    const g=new THREE.Group();env.add(g);g.position.set(x,y,z);g.rotation.y=yaw;
    box(g,iron,0,0,-.015,w+.042,h+.042,.038);
    surf(g,mat,0,0,.009,w,h);
    return g;
  };
  box(env,plaster,-8.75,2.66,1.65,.29,5.32,12);
  frameWindow(-8.592,1.76,2.89,2.18,1.63,Math.PI/2);
  frameWindow(-8.592,1.84,-2.69,1.87,1.54,Math.PI/2);
  const door=new THREE.Group();env.add(door);door.position.set(-8.573,0,-.18);door.rotation.y=Math.PI/2;
  box(door,deep,0,1.15,-.009,1.60,2.30,.10);
  for(const s of [-1,1]){
    box(door,red,s*.795,1.15,.046,.102,2.35,.12);
    box(door,material(0x633a35,.82,.09),s*.448,1.10,.061,.65,2.17,.065);
    box(door,red,s*.451,1.84,.103,.58,.51,.02);
    box(door,red,s*.451,.52,.103,.58,.84,.02);
  }
  box(door,red,0,2.29,.047,1.68,.13,.13);
  rod(door,bare,[.28,1.06,.122],[.14,1.06,.122],.014);
  longFrame(-8.56,2.68,-.18,1.58,.255,textureMat('studio'),Math.PI/2);
  longFrame(-8.557,2.46,-1.63,.85,1.87,textureMat('motto'),Math.PI/2);
  longFrame(5.68,2.12,-4.215,3.52,.43,textureMat('safety'));
  longFrame(1.52,1.51,-4.21,.52,.685,textureMat('electric'));
  longFrame(7.02,1.22,-4.211,.56,.81,textureMat('notice'));
  longFrame(8.10,1.22,-4.211,.56,.81,textureMat('notice'));
  // Concrete high beams carry weathered corrugated sheets; the shaft has a clear opening above it.
  const colWhite=textureMat('lime',1.3,2,{color:0xe4e1ce});
  const pillar=(x,z,h,w=.36)=>{
    box(env,colWhite,x,h/2,z,w,h,w);
    box(env,cream,x,.115,z,w+.094,.23,w+.094);
  };
  for(const x of [-8.52,-4.82,4.89,10.32]){
    pillar(x,-3.96,5.78);pillar(x,7.10,5.78);
    box(env,colWhite,x,5.62,1.54,.34,.38,11.32);
  }
  for(const z of [-3.97,7.1])box(env,colWhite,1.10,5.59,z,20.18,.44,.37);
  const roofHeight=z=>6.88-.128*Math.abs(z-.96);
  const roofMat=roofSteel.clone();roofMat.side=THREE.DoubleSide;
  const canopy=(xmin,xmax,zmin,zmax)=>{
    const pos=[],uv=[],idx=[],N=Math.ceil((xmax-xmin)/.051);
    for(let k=0;k<=N;k++){
      const x=xmin+(xmax-xmin)*k/N;
      const wave=.035*Math.cos((x+12)*tau/.229);
      for(const z of [zmin,zmax]){pos.push(x,roofHeight(z)+wave,z);uv.push(x*.2,z*.2);}
      if(k<N){const q=2*k;idx.push(q,q+1,q+2,q+2,q+1,q+3);}
    }
    strip(env,roofMat,pos,idx,uv);
  };
  for(const [a,b] of [[-9.0,-2.48],[3.65,11.02]]){
    canopy(a,b,-4.63,.96);canopy(a,b,.96,7.59);
  }
  canopy(-2.48,3.65,-4.63,-1.98);
  canopy(-2.48,3.65,2.43,7.59);
  for(const z of [-4.28,-3.10,-1.99,.89,2.41,3.65,4.87,6.13,7.29]){
    const spans=(z> -1.98 && z<2.42)?[[-9,-2.48],[3.65,11.02]]:[[-9,11.02]];
    spans.forEach(([a,b])=>box(env,iron,(a+b)/2,roofHeight(z)-.10,z,b-a,.115,.087));
  }
  for(const x of [-8.51,-5.55,-2.51,3.67,7.03,10.31]){
    rod(env,steelDark,[x,roofHeight(-4.41)-.20,-4.41],[x,roofHeight(.96)-.20,.96],.069);
    rod(env,steelDark,[x,roofHeight(.96)-.20,.96],[x,roofHeight(7.37)-.20,7.37],.069);
    rod(env,iron,[x,5.75,-4.41],[x,5.75,7.37],.045);
    for(let k=0;k<7;k++){
      const z=-4.30+k*1.60;
      rod(env,iron,[x,5.76,z],[x,roofHeight(z+.83)-.22,z+.83],.025,8);
      rod(env,iron,[x,roofHeight(z+.83)-.22,z+.83],[x,5.76,z+1.60],.025,8);
    }
  }
  // Slender conduits, a run of fluorescent batten housings and natural spill from the adjoining bay.
  for(const x of [-6.60,6.04]){
    for(const z of [-2.88,4.16]){
      const h=roofHeight(z)-.42;
      box(env,steelGray,x,h,z,1.13,.057,.16);
      box(env,material(0xe4e6d5,.37),x,h-.039,z,1.02,.025,.10);
    }
  }
  for(const z of [-3.93,7.08])box(env,iron,1.0,4.22,z+.15,19.3,.031,.032);
  // Tapered derrick: main legs, splice plates and upper bracing are kept separate from the building.
  const lx=[[-3.18,-2.14],[3.51,-2.13],[3.51,2.17],[-3.18,2.17]];
  const top=[[1.15,-.54],[2.21,-.54],[2.21,.51],[1.15,.51]];
  const levels=[.22,3.41,5.50,7.12,8.18];
  const corner=(i,y)=>{
    const t=(y-.22)/(8.18-.22);
    return [lx[i][0]+(top[i][0]-lx[i][0])*t,y,lx[i][1]+(top[i][1]-lx[i][1])*t];
  };
  for(let j=0;j<4;j++){
    const p=corner(j,.22),q=corner(j,8.18);
    box(tower,iron,p[0],.238,p[2],.29,.05,.28);
    for(const dx of [-.09,.09])for(const dz of [-.08,.08])bolt(tower,p[0]+dx,.274,p[2]+dz,.023,'y',bare);
    oriented(tower,towerGreen,p,q,.095,.083);
    oriented(tower,towerEdge,[p[0]+.021,p[1],p[2]+.043],[q[0]+.021,q[1],q[2]+.043],.100,.014);
    for(const y of levels.slice(1)){
      const [x,,z]=corner(j,y);
      box(tower,towerGreen,x,y,z,.192,.235,.136);
      for(const yy of [-.065,.065])bolt(tower,x,y+yy,z+.081,.021,'z',bare);
    }
  }
  for(let k=1;k<levels.length;k++){
    const y=levels[k];
    for(let i=0;i<4;i++)rod(tower,towerGreen,corner(i,y),corner((i+1)%4,y),k===4?.054:.043,12);
  }
  for(let k=0;k<levels.length-1;k++){
    const lo=levels[k],hi=levels[k+1];
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      // Keep the front operating face unobstructed, matching the open lower bay.
      if(k===0 && i===2)continue;
      const f=corner(i,lo+.06),s=corner(j,lo+.06);
      const c=corner(i,hi-.04),d=corner(j,hi-.04);
      const upperMid=[(c[0]+d[0])/2,hi-.04,(c[2]+d[2])/2];
      rod(tower,towerGreen,f,upperMid,.026,9);rod(tower,towerGreen,s,upperMid,.026,9);
      if(k===0 && (i===0 || i===1)){
        const a=corner(i,hi*.66),b=corner(j,hi*.66);
        rod(tower,towerGreen,a,b,.029,9);
      }
    }
  }
  // Guide line aligned with the spindle. Wire suspends from the crown sheave.
  const rope=material(0x322f29,.87,.18);
  rod(tower,rope,[1.92,3.06,0],[1.92,8.16,0],.012,8);
  cyl(tower,steelDark,1.74,8.13,0,.21,.21,.112,'z',32);
  for(const z of [-.075,.075])tor(tower,bare,1.74,8.13,z,.177,.019,'z');
  rod(tower,rope,[1.53,8.15,0],[.38,2.31,-.025],.012,8);
  // Access ladder, set outside the return side of the machine.
  const ladderMat=material(0x726d56,.82,.29),foot=[3.92,.22,-1.81],tip=[2.24,6.64,-.82];
  const lp=(t,off)=>[foot[0]+(tip[0]-foot[0])*t,foot[1]+(tip[1]-foot[1])*t,foot[2]+(tip[2]-foot[2])*t+off];
  for(const off of [-.216,.216])oriented(tower,ladderMat,lp(0,off),lp(1,off),.047,.05);
  for(let j=0;j<20;j++){const t=(j+.55)/20;rod(tower,ladderMat,lp(t,-.216),lp(t,.216),.022,9);}
  // Outboard pipe storage: hollow ends, threaded collars and alternating lengths.
  const ringPipe=(group,mat,x,y,z,length,r)=>{
    const geo=new THREE.LatheGeometry([
      new THREE.Vector2(r*.70,-length/2),new THREE.Vector2(r,-length/2),new THREE.Vector2(r,length/2),
      new THREE.Vector2(r*.70,length/2),new THREE.Vector2(r*.70,length*.41),
      new THREE.Vector2(r*.69,-length*.41),new THREE.Vector2(r*.70,-length/2)
    ],24);
    const object=mesh(group,geo,mat,x,y,z);object.rotation.z=-Math.PI/2;
    return object;
  };
  const rods=new THREE.Group();env.add(rods);rods.position.set(5.88,0,-.12);
  for(const x of [-.65,.80]){
    box(rods,flake,x,.047,0,.16,.08,2.12);
    box(rods,steelDark,x,.082,0,.16,.065,2.04);
  }
  for(let n=0;n<17;n++){
    const row=n>=11?1:0,j=row?n-11:n;
    const r=.040+rand()*.034,l=1.42+1.41*rand(), z=-.85+j*.161+(row?.07:0);
    const x=.24*(rand()-.5),y=.12+r+row*.109;
    const m=tubeColors[n%tubeColors.length];
    ringPipe(rods,m,x,y,z,l,r);
    if(n%3!==1){
      const ex=x+l/2-.05;
      ringPipe(rods,bare,ex,y,z,.089,r*1.06);
      const thread=new THREE.TorusGeometry(r*.99,.0038,5,20);
      for(let k=0;k<5;k++){
        const collar=mesh(rods,thread,m,ex+.042-k*.013,y,z);
        collar.rotation.y=Math.PI/2;
      }
    }
    if(n%4===2)ringPipe(rods,iron,x-l/2+.07,y,z,.14,r*1.13);
  }
  // Blue two-wheeled hand carts. Each wheel has a tire, cast hub, rim and eight spokes.
  const cart=(x,z,ang)=>{
    const c=new THREE.Group();env.add(c);c.position.set(x,0,z);c.rotation.y=ang;
    function sheet(corners,mat){
      const verts=corners.flat();const g=strip(c,mat,verts,[0,1,2,0,2,3],[0,0,1,0,1,1,0,1]);return g;
    }
    const outside=blue.clone();outside.side=THREE.DoubleSide;
    const inside=bare.clone();inside.side=THREE.DoubleSide;
    const bot=[[-.45,.34,-.24],[.45,.34,-.24],[.45,.34,.24],[-.45,.34,.24]];
    const lip=[[-.62,.74,-.38],[.64,.77,-.38],[.64,.77,.38],[-.62,.74,.38]];
    sheet(bot,inside);
    for(let k=0;k<4;k++){
      const n=(k+1)%4;
      sheet([bot[k],bot[n],lip[n],lip[k]],outside);
      rod(c,bare,lip[k],lip[n],.020,10);
    }
    rod(c,steelDark,[.05,.35,-.48],[.05,.35,.48],.041);
    for(const side of [-1,1]){
      const zz=side*.43;
      tor(c,gasket,.05,.35,zz,.311,.042,'z');tor(c,yellow,.05,.35,zz,.289,.022,'z');
      cyl(c,ochre,.05,.35,zz,.071,.071,.128,'z',18);
      for(let k=0;k<8;k++){
        const a=tau*k/8;
        rod(c,yellow,[.05,.35,zz],[.05+Math.cos(a)*.281,.35+Math.sin(a)*.281,zz],.014,8);
      }
      curve(c,bare,[[-.40,.31,side*.19],[-.72,.49,side*.24],[-.94,.70,side*.27],[-1.17,.82,side*.27]],.022,10);
      rod(c,gasket,[-1.19,.82,side*.27],[-1.06,.77,side*.27],.027,9);
      rod(c,iron,[-.49,.37,side*.17],[-.63,.027,side*.20],.020,8);
    }
  };
  cart(4.91,-2.43,.14);cart(5.43,2.77,-.37);
  // Work cabinets seen against the open wall. The left instrument face comes from the source photo.
  const cabinet=(x,z,w,h,facePhoto)=>{
    const g=new THREE.Group();env.add(g);g.position.set(x,0,z);
    box(g,cream,0,h/2,0,w,h,.47);
    box(g,iron,0,.07,0,w+.028,.11,.48);
    box(g,white,0,h+.015,0,w+.04,.045,.50);
    if(facePhoto){
      surf(g,textureMat('cabinet'),0,h*.505,.239,w*.91,h*.89);
    } else {
      box(g,trim,0,h*.51,.245,w*.86,h*.90,.022);
      for(let a=0;a<3;a++) {
        box(g,iron,(a-1)*w*.221,h*.82,.267,w*.168,h*.101,.027);
        box(g,chalk,(a-1)*w*.221,h*.82,.284,w*.134,h*.077,.012);
      }
      for(const a of [-1,0,1])cyl(g,a===0?red:towerGreen,a*.144,h*.672,.275,.025,.025,.026,'z',12);
      for(let a=0;a<8;a++)box(g,iron,0,h*.17+a*.026,.266,w*.53,.011,.007);
      box(g,bare,w*.31,h*.49,.276,.026,.14,.035);
    }
  };
  cabinet(-3.88,-3.85,.88,1.93,true);cabinet(3.29,-3.85,.88,1.76,false);
  // Workbench with open cubbies, tools, pipe fittings and a lower storage shelf.
  const bench=(x,z)=>{
    const g=new THREE.Group();env.add(g);g.position.set(x,0,z);
    const finish=material(0xb2a59a,.86,.22);
    box(g,finish,0,.86,0,2.32,.07,.73);
    box(g,finish,0,.17,0,2.32,.05,.70);
    box(g,finish,0,.52,-.33,2.25,.64,.033);
    for(const xx of [-1.12,-.37,.39,1.12])box(g,finish,xx,.49,0,.04,.72,.68);
    for(let k=0;k<9;k++){
      const xx=-.95+rand()*1.86,zz=-.27+rand()*.51,l=.17+rand()*.28;
      rod(g,k%2===0?bare:iron,[xx,.911,zz],[xx+l,.911,zz+(rand()-.5)*.2],.013+rand()*.013,10);
    }
    for(let k=0;k<4;k++){
      cyl(g,tubeColors[k],-.68+k*.36,.925,-.11,.075,.083,.060,'y',16);
      tor(g,steelDark,-.68+k*.36,.960,-.11,.041,.010,'y');
    }
    for(const k of [-1,1])box(g,blue,k*.76,.23,-.04,.40,.09,.36);
  };
  bench(6.24,-3.61);bench(8.72,-3.61);
  // Distant material rack and shop drum, discernible from the motor-side shot.
  function rack(x,z){
    for(const xx of [-1.04,1.04])for(const zz of [-.28,.28])box(env,flake,x+xx,.90,z+zz,.045,1.80,.048);
    for(const y of [.18,.65,1.12,1.61])box(env,iron,x,y,z,2.10,.040,.58);
    for(let a=0;a<15;a++){
      const yy=.24+.47*(a%3),xx=x-.66+(a%5)*.31;
      cyl(env,tubeColors[a%6],xx,yy,z-.10,.072,.09,.18,'z',12);
    }
  }
  rack(9.29,-1.75);rack(-7.50,-3.49);
  const drumMat=material(0x454742,.82,.28);
  cyl(env,drumMat,6.95,.49,5.71,.34,.34,.94,'y',32);
  for(const y of [.055,.32,.68,.95])tor(env,iron,6.95,y,5.71,.337,.012,'y');
  function extinguisher(x,z){
    cyl(env,red,x,.32,z,.108,.111,.51,'y',22);
    cyl(env,red,x,.605,z,.052,.108,.068,'y',22);
    tor(env,iron,x,.079,z,.103,.011,'y');
    rod(env,bare,[x,.65,z],[x,.717,z],.025);
    rod(env,iron,[x-.014,.698,z],[x+.11,.676,z],.012);
    curve(env,gasket,[[x+.021,.67,z],[x+.123,.59,z],[x+.133,.42,z],[x+.116,.29,z]],.011,10);
  }
  extinguisher(6.42,1.53);extinguisher(6.69,1.59);
  // Parked bicycles sit against the office wall in the reverse view.
  const bicycle=(x,z,heading,paint)=>{
    const g=new THREE.Group();env.add(g);g.position.set(x,.015,z);g.rotation.y=heading;
    const back=[-.50,.33,0],front=[.53,.33,0],seat=[-.12,.69,0],crank=[-.04,.31,0],head=[.35,.73,0];
    function strut(a,b,r,m=paint){rod(g,m,a,b,r,7);}
    for(const [cx,cy] of [back,front]){
      const rimGeo=new THREE.TorusGeometry(.309,.010,5,32),tireGeo=new THREE.TorusGeometry(.322,.018,6,40);
      mesh(g,tireGeo,gasket,cx,cy,0);mesh(g,rimGeo,bare,cx,cy,0);
      cyl(g,bare,cx,cy,0,.026,.026,.116,'z',12);
      for(let k=0;k<22;k++){
        const a=k*tau/22;
        strut([cx,cy,.032*(k%2?1:-1)],[cx+.305*Math.cos(a),cy+.305*Math.sin(a),0],.0034,bare);
      }
    }
    strut(seat,head,.016);strut(head,crank,.022);strut(crank,seat,.018);
    for(const zz of [-.046,.046]){
      strut([back[0],back[1],zz],[crank[0],crank[1],zz],.009);
      strut([back[0],back[1],zz],[seat[0],seat[1],0],.009);
      strut([front[0],front[1],zz],[head[0],head[1],0],.012);
    }
    strut(seat,[-.15,.78,0],.012,bare);
    const saddle=sphere(g,gasket,-.16,.795,0,.10);saddle.scale.set(.112,.035,.067);
    strut(head,[.34,.83,0],.013,bare);
    curve(g,bare,[[.30,.81,-.20],[.36,.86,-.15],[.37,.85,0],[.36,.86,.15],[.30,.81,.20]],.011,10);
    for(const zz of [-.18,.18])strut([.30,.81,zz],[.255,.795,zz],.015,gasket);
    cyl(g,steelGray,-.04,.31,.047,.082,.082,.014,'z',18);
    for(let k=0;k<2;k++){
      const dir=k===0?1:-1,zz=dir*.070;
      strut([-.04,.31,zz],[-.04+dir*.084,.31-dir*.044,zz],.009,bare);
      box(g,gasket,-.04+dir*.084,.31-dir*.044,zz+dir*.021,.064,.016,.05);
    }
    strut([-.50,.335,.053],[-.04,.389,.053],.005,steelDark);
    strut([-.50,.322,.053],[-.04,.229,.053],.005,steelDark);
    strut([-.03,.30,-.02],[-.17,.025,-.14],.006,bare);
  };
  bicycle(-7.70,2.20,Math.PI*.47,cream);
  bicycle(-7.70,4.04,Math.PI*.51,blue);
  // Visible black and yellow guide posts at the far end of the training bay.
  for(const [x,z] of [[5.42,-2.99],[7.68,-2.97],[7.68,-1.35]]){
    cyl(env,gasket,x,.052,z,.145,.165,.064,'y',16);
    for(let j=0;j<5;j++)cyl(env,j%2===0?yellow:gasket,x,.139+j*.142,z,.031,.031,.142,'y',12);
  }
  curve(env,ochre,[[5.42,.70,-2.99],[6.45,.36,-2.98],[7.68,.70,-2.97],[7.68,.52,-2.12],[7.68,.70,-1.35]],.009,22);
  // Service hoses coiled along the motor end; never cross the primary inspection aisle.
  for(let k=0;k<4;k++){
    const ox=k*.055;
    curve(env,gasket,[[-1.52,.80,-.40],[-1.94,.39,-.66],[-2.89,.23,-1.08-ox],[-3.85,.079,-1.55-ox],[-4.44,.069,-2.33-ox],[-4.60,.068,-3.39-ox]],.019+k*.002,25);
  }
}

const motions={
 motor:{ids:['motor-rotor','motor-fan'],p:[-1.755,1.39,0],axis:[1,0,0],text:'转子、输出轴和轴端风扇绕同一轴线转动，定子与机壳固定。'},
 hoist:{ids:['hoist-barrel','hoist-rope','hoist-flanges'],p:[.51,2.162,0],axis:[1,0,0],text:'卷筒、挡盘与已缠绕的绳层一起转动。观察制动带与转动部件之间的相对位置。'},
 spindle:{ids:['spindle-sleeve','spindle-rod'],p:[1.92,0,0],axis:[0,1,0],text:'中央立轴与钻杆同轴回转，两侧导柱保持方位。此处仅演示回转关系。'}
};
function updateLeaders(){
 const el=$('leaders'),yes=S.mode==='study'&&S.actual>.04&&!S.solo;el.style.display=yes?'block':'none';if(!yes)return;
 const w=stage.clientWidth,h=stage.clientHeight,project=p=>{p.project(camera);return [(p.x+1)*w/2,(1-p.y)*h/2,p.z];},lines=[];
 for(const id of (S.mod?Object.values(parts).filter(g=>g.userData.mod===S.mod).map(g=>g.userData.id):Object.keys(INFO))){
  const a=INFO[id]?V(...INFO[id].anchor):parts[id].userData.bounds.getCenter(V());
  const b=INFO[id]?a.clone().add(modules[id].position):a.clone().addScaledVector(parts[id].userData.offset,S.actual);
  const A=project(a),B=project(b);if(A[2]<-1||B[2]>1||Math.hypot(A[0]-B[0],A[1]-B[1])<10)continue;
  lines.push('<line x1="'+A[0].toFixed(1)+'" y1="'+A[1].toFixed(1)+'" x2="'+B[0].toFixed(1)+'" y2="'+B[1].toFixed(1)+'"/><circle cx="'+A[0].toFixed(1)+'" cy="'+A[1].toFixed(1)+'" r="2"/>');
 }
 el.innerHTML=lines.join('');
}

const S={mode:'study',mod:null,sel:null,solo:false,explode:0,actual:0,cut:false,section:.52,labels:false,nav:'orbit',tower:true,view:'观察机位',quiz:null,photo:6,moving:false,phase:0};
const cam={target:V(0,1.44,0),goal:V(0,1.44,0),yaw:.44,gy:.44,el:.14,ge:.14,r:7,gr:7},walk={pos:V(3,1.7,3.2),yaw:.62,pitch:-.05},keys=new Set();
const cutPlane=new THREE.Plane(V(0,0,-1),0),clipPlanes=[cutPlane];
let rigBounds=new THREE.Box3(),clipBounds=new THREE.Box3(),roomBuilt=false,frameNo=0,lastStamp=0,storedParts=[],staticMats=new Set(),lastPick=null,ready=false,camDirty=true,observer,activeLabelKey='',transition=false;
let lamp,keyLight,hem,fill,pmTarget;
const surfaces=new Map();
function makeWorld(){
 buildPower();buildHoist();buildBody();alignSurvey();
 for(const g of Object.values(parts)){batch(g);g.updateMatrixWorld(true);g.userData.bounds=new THREE.Box3().setFromObject(g);g.traverse(o=>{if(o.isMesh){storedParts.push(o);o.userData.pick=g.userData.id;if(!Array.isArray(o.material))staticMats.add(o.material);}});}
 rigBounds.setFromObject(machine);
 const stGround=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshStandardMaterial({color:0xd1d5c8,roughness:.92,metalness:.0}));
 stGround.rotation.x=-Math.PI/2;stGround.position.y=.083;stGround.receiveShadow=true;stGround.userData.stageGround=true;studio.add(stGround);
 const shadowCanvas=document.createElement('canvas');shadowCanvas.width=512;shadowCanvas.height=176;const cx=shadowCanvas.getContext('2d');
 const grad=cx.createRadialGradient(256,88,7,256,88,235);grad.addColorStop(0,'rgba(31,40,30,.58)');grad.addColorStop(.55,'rgba(39,47,34,.34)');grad.addColorStop(1,'rgba(65,72,58,0)');
 cx.scale(1,.34);cx.translate(0,170);cx.fillStyle=grad;cx.fillRect(0,-175,512,520);
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(6.4,2.72),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false,toneMapped:false}));sh.rotation.x=-Math.PI/2;sh.position.set(-.05,.087,.05);studio.add(sh);
 const grid=new THREE.GridHelper(36,90,0x737d69,0x939c8c);grid.position.y=.086;grid.material.transparent=true;grid.material.opacity=.12;grid.material.depthWrite=false;studio.add(grid);
 hem=new THREE.HemisphereLight(0xf4f5e8,0xa49c84,1.03);scene.add(hem);
 keyLight=new THREE.DirectionalLight(0xfff3d9,2.45);keyLight.position.set(-3.6,7,4.2);keyLight.castShadow=true;keyLight.shadow.mapSize.set(2048,2048);keyLight.shadow.normalBias=.009;keyLight.shadow.bias=-.00011;
 const sc=keyLight.shadow.camera;sc.left=-5;sc.right=5;sc.top=5;sc.bottom=-5;sc.near=.1;sc.far=28;keyLight.shadow.radius=2.2;
 scene.add(keyLight,keyLight.target);fill=new THREE.DirectionalLight(0xd1e6ee,.82);fill.position.set(3,3,-4);scene.add(fill);
 if(renderer&&!renderer.software){const pm=new THREE.PMREMGenerator(renderer);const room=new RoomEnvironment(renderer);pmTarget=pm.fromScene(room,.04);scene.environment=pmTarget.texture;room.dispose();pm.dispose();}
 env.visible=false;tower.visible=false;
 ready=true;setSurface();resizeWorld();fit('home',true);
}
function roomAssets(){if(roomBuilt)return;buildWorkshop();batch(env,true);batch(tower,true);roomBuilt=true;}
function setSurface(){
 if(!ready)return;
 const room=S.mode==='room';if(room)roomAssets();
 env.visible=room;tower.visible=room&&S.tower;studio.visible=!room;
 scene.background=new THREE.Color(room?0xc9d1bf:0xdce0d4);scene.fog=room?new THREE.FogExp2(0xc6cec0,.018):new THREE.FogExp2(0xdce0d4,.063);
 hem.intensity=room?1.42:1.0;keyLight.intensity=room?2.10:2.45;fill.intensity=room?.42:.82;
 if(renderer)renderer.toneMappingExposure=room?1.06:1.06;
 const prev=lastPick;
 if(prev){for(const [o,prior] of surfaces){o.material.dispose();o.material=prior;}surfaces.clear();}lastPick=null;
 for(const [k,m] of Object.entries(modules))m.visible=!(S.mod&&k!==S.mod);
 for(const id in parts){parts[id].visible=!S.solo||id===S.sel;}
 for(const m of staticMats){const en=S.cut&&S.mode==='study';if(!!m.clippingPlanes!==en){m.clippingPlanes=en?clipPlanes:null;m.clipShadows=en;m.needsUpdate=true;}}
 if(S.sel&&parts[S.sel]&&(!S.quiz||S.quiz.correct)){
  lastPick=parts[S.sel];lastPick.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;const orig=o.material;const n=orig.clone();if(n.emissive){n.emissive.setHex(0xad6829);n.emissiveIntensity=.25;}surfaces.set(o,orig);o.material=n;});
 }
 clipBounds.copy(boundsAt(S.explode));updateClip();dirty=true;updateMarks(true);
}
function boundsAt(v,only=null){
 const out=new THREE.Box3();for(const [id,g]of Object.entries(parts)){
  const u=g.userData;if((S.mod&&u.mod!==S.mod)||(S.solo&&id!==S.sel)||(only&&id!==only))continue;
  const d=S.mod?u.offset:V(...INFO[u.mod].offset);
  out.union(u.bounds.clone().translate(d.clone().multiplyScalar(v)));
 }return out;
}
function updateClip(){cutPlane.constant=THREE.MathUtils.lerp(clipBounds.min.z-.01,clipBounds.max.z+.01,S.section);dirty=true;}
const profiles={home:[.49,.16,'观察机位'],front:[.006,.045,'操作面'],motor:[-1.54,.14,'电机端'],back:[-2.83,.19,'机背'],head:[1.58,.13,'立轴端'],top:[.0,1.39,'俯视']};
function goalFor(b,yaw,el,margin=.86,boxes=null){
 const center=b.getCenter(V()),out=V(Math.sin(yaw)*Math.cos(el),Math.sin(el),Math.cos(yaw)*Math.cos(el));
 const right=V(Math.cos(yaw),0,-Math.sin(yaw)),up=V().crossVectors(out,right),tan=Math.tan(THREE.MathUtils.degToRad(camera.fov*.5));
 let distance=.45;for(const ext of boxes||[b])for(let x of [ext.min.x,ext.max.x])for(let y of [ext.min.y,ext.max.y])for(let z of [ext.min.z,ext.max.z]){
  const q=V(x,y,z).sub(center),d=q.dot(out);
  distance=Math.max(distance,d+Math.abs(q.dot(right))/(tan*camera.aspect*margin),d+Math.abs(q.dot(up))/(tan*margin*.90));
 }
 return {center,r:distance};
}
function fit(view='same',instant=false,bounds=null){
 if(!ready)return;
 const pp=profiles[view];if(pp){cam.gy=pp[0];cam.ge=pp[1];S.view=pp[2];}
 const b=bounds||boundsAt(S.explode);
 if(b.isEmpty())return;
 const boxes=bounds?null:Object.values(parts).filter(g=>g.visible&&g.parent.visible).map(g=>g.userData.bounds.clone().translate((S.mod?g.userData.offset:V(...INFO[g.userData.mod].offset)).clone().multiplyScalar(S.explode)));
 const obj=goalFor(b,cam.gy,cam.ge,S.mod?.90:.92,boxes);cam.goal.copy(obj.center);if(!S.mod)cam.goal.y+=.065;cam.gr=Math.max(.6,obj.r);
 if(instant){cam.target.copy(cam.goal);cam.r=cam.gr;cam.yaw=cam.gy;cam.el=cam.ge;setCamera(1);}
 camDirty=true;dirty=true;updateViewName();
}
function setCamera(k){
 if(S.mode==='room'&&S.nav==='walk'){
  camera.position.copy(walk.pos);camera.rotation.order='YXZ';camera.rotation.set(walk.pitch,walk.yaw,0,'YXZ');camera.updateMatrixWorld();return;
 }
 cam.target.lerp(cam.goal,k);const diff=THREE.MathUtils.euclideanModulo(cam.gy-cam.yaw+Math.PI,Math.PI*2)-Math.PI;cam.yaw+=diff*k;cam.el+=(cam.ge-cam.el)*k;cam.r+=(cam.gr-cam.r)*k;
 camera.position.set(cam.target.x+cam.r*Math.cos(cam.el)*Math.sin(cam.yaw),cam.target.y+cam.r*Math.sin(cam.el),cam.target.z+cam.r*Math.cos(cam.el)*Math.cos(cam.yaw));camera.lookAt(cam.target);camera.updateMatrixWorld();
 camDirty=cam.target.distanceToSquared(cam.goal)>.0000001||Math.abs(diff)>.0002||Math.abs(cam.gr-cam.r)>.0002||Math.abs(cam.ge-cam.el)>.0001;
}
function positions(v){
 for(const [k,m] of Object.entries(modules)){if(!m.visible)continue;
  m.position.copy(S.mod?V():V(...INFO[k].offset).multiplyScalar(v));
  for(const g of m.children){if(!g.userData.offset)continue;
   g.position.copy(S.mod?g.userData.offset.clone().multiplyScalar(v):V());g.quaternion.identity();
   const mot=motions[k];if(S.moving&&mot?.ids.includes(g.userData.id)){g.quaternion.setFromAxisAngle(V(...mot.axis),S.phase);const pivot=V(...mot.p);g.position.add(pivot).sub(pivot.clone().applyQuaternion(g.quaternion));}
  }
 }machine.updateMatrixWorld(true);
 if(studio.visible&&ready){const y=boundsAt(v).min.y;studio.position.y=Math.min(0,y-.09);}
}
function resizeWorld(){
 if(!renderer)return;const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(ready&&S.mode!=='room')fit('same',true);dirty=true;
}
function zoom(factor){cam.gr=THREE.MathUtils.clamp(cam.gr*factor,S.mod?.30:1,32);camDirty=true;dirty=true;}
function updateViewName(){$('viewBtn').innerHTML=icon('cube')+'<span>'+S.view+'</span>'+icon('down');}
function updateMarks(rebuild=false){
 const wrap=$('marks');const visible=S.labels&&S.mode!=='quiz'&&S.nav!=='walk';
 const key=visible?(S.mod||'all')+(S.solo?S.sel:''):'none';
 if(rebuild||key!==activeLabelKey){
  activeLabelKey=key;wrap.replaceChildren();
  const list=!visible?[]:S.mod?Object.values(parts).filter(g=>g.userData.mod===S.mod&&g.visible).map(g=>[g.userData.id,g.userData.name]):Object.keys(INFO).map(k=>[k,INFO[k].title]);
  for(const [id,name] of list){const b=document.createElement('button');b.dataset.mark=id;b.textContent=name;wrap.appendChild(b);}
 }
 if(!visible)return;const w=stage.clientWidth,h=stage.clientHeight,used=[];
 for(const b of wrap.children){const id=b.dataset.mark;const p=INFO[id]?V(...INFO[id].anchor).add(modules[id].position):parts[id].localToWorld(parts[id].userData.bounds.getCenter(V()));
  p.project(camera);let x=(p.x+1)*w*.5+5,y=(1-p.y)*h*.5;const bw=b.offsetWidth||100;let ok=p.z<1&&p.z>-1&&x>3&&x<w-3&&y>8&&y<h-55;
  x=Math.min(w-bw-5,Math.max(5,x));if(ok){let y0=y;for(let pass=0;pass<10&&used.some(a=>x<a[0]+a[2]+2&&x+bw>a[0]-2&&Math.abs(y-a[1])<24);pass++){y=y0+((pass%2===0)?1:-1)*Math.ceil((pass+1)/2)*23;}
   if(y>h-52||y<8)ok=false;
  }
  b.style.visibility=ok?'visible':'hidden';if(ok){b.style.left=x+'px';b.style.top=y+'px';used.push([x,y,bw]);}
 }
}
function moveWalk(df,ds){
 let dx=-Math.sin(walk.yaw)*df+Math.cos(walk.yaw)*ds,dz=-Math.cos(walk.yaw)*df-Math.sin(walk.yaw)*ds;
 const blocked=(x,z)=> (x> -2.62&&x<2.37&&Math.abs(z)<.86);
 let x=THREE.MathUtils.clamp(walk.pos.x+dx,-8.1,10.3),z=THREE.MathUtils.clamp(walk.pos.z+dz,-3.55,6.95);
 if(!blocked(x,walk.pos.z))walk.pos.x=x;if(!blocked(walk.pos.x,z))walk.pos.z=z;dirty=true;
}
function tick(t){
 requestAnimationFrame(tick);if(!renderer||document.hidden)return;let dt=Math.min(.07,(t-lastStamp)/1000||.016);lastStamp=t;
 if(S.mode==='room'&&S.nav==='walk'){
 let df=Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown')),ds=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));if(df||ds){let a=dt*2.3/Math.hypot(df,ds);moveWalk(df*a,ds*a);}
 }
 const k=1-Math.exp(-dt*12);if(Math.abs(S.actual-S.explode)>.0003){S.actual+=(S.explode-S.actual)*k;positions(S.actual);dirty=true;}else if(S.actual!==S.explode){S.actual=S.explode;positions(S.actual);dirty=true;}
 if(S.moving&&S.mode==='study'&&!document.querySelector('dialog[open]')){S.phase=(S.phase+dt*1.7)%(Math.PI*2);positions(S.actual);dirty=true;}
 if(camDirty||dirty){setCamera(k);updateMarks();updateLeaders();renderer.render(scene,camera);dirty=false;frameNo++;}
}
const ray=new THREE.Raycaster();
function pick(x,y){
 if(!renderer||!ready)return null;
 const r=canvas.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),camera);
 const meshes=storedParts.filter(o=>{const g=parts[o.userData.pick];return g.visible&&g.parent.visible;});
 const hit=ray.intersectObjects(meshes,false).find(h=>!S.cut||cutPlane.distanceToPoint(h.point)>=0);return hit?hit.object.userData.pick:null;
}
const pointers=new Map();let start=null,dragged=false,pinch=null;
canvas.addEventListener('pointerdown',e=>{if(e.button>2)return;canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);if(pointers.size===1){start=[e.clientX,e.clientY,e.button];dragged=false;}else{dragged=true;pinch=null;}});
canvas.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return;let prev=pointers.get(e.pointerId),dx=e.clientX-prev[0],dy=e.clientY-prev[1];pointers.set(e.pointerId,[e.clientX,e.clientY]);
 if(pointers.size===2){const [a,b]=[...pointers.values()],dis=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&S.nav!=='walk')zoom(pinch/Math.max(1,dis));pinch=dis;dragged=true;return;}
 if(!start)return;if(Math.hypot(e.clientX-start[0],e.clientY-start[1])>4)dragged=true;if(!dragged)return;
 if(S.mode==='room'&&S.nav==='walk'){walk.yaw-=dx*.005;walk.pitch=THREE.MathUtils.clamp(walk.pitch-dy*.004,-1.2,1.25);}
 else if(start[2]===2||e.shiftKey){const right=V().setFromMatrixColumn(camera.matrixWorld,0),up=V().setFromMatrixColumn(camera.matrixWorld,1);cam.goal.addScaledVector(right,-dx*.0013*cam.r).addScaledVector(up,dy*.0013*cam.r);}
 else{cam.gy-=dx*.006;cam.ge=THREE.MathUtils.clamp(cam.ge+dy*.005,-1.22,1.48);}
 camDirty=true;dirty=true;
});
canvas.addEventListener('pointerup',e=>{pointers.delete(e.pointerId);if(!pointers.size&&start&&!dragged&&start[2]===0){const id=pick(e.clientX,e.clientY);if(id)hitPart(id);else if(S.mode==='quiz'&&S.quiz&&!S.quiz.finished)toast('请点选三维模型上的部件');}if(!pointers.size)start=null;pinch=null;});
canvas.addEventListener('pointercancel',()=>{pointers.clear();start=null;pinch=null;});canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{e.preventDefault();if(S.mode==='room'&&S.nav==='walk')moveWalk(-Math.sign(e.deltaY)*.24,0);else zoom(Math.exp(THREE.MathUtils.clamp(e.deltaY,-500,500)*.0012));},{passive:false});
window.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.target.matches('input,select,textarea'))return;const k=e.key.toLowerCase();if(S.mode==='room'&&S.nav==='walk'&&['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){keys.add(k);e.preventDefault();}if(k==='escape'&&!e.repeat&&S.mod&&S.mode==='study')openMod(null);});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());

function comparePhoto(){
 const i=S.photo;if(i===7||!renderer)return;
 const saved={mode:S.mode,mod:S.mod,sel:S.sel,solo:S.solo,cut:S.cut,v:S.explode,actual:S.actual,moving:S.moving,phase:S.phase};
 const preset=FITTED_PHOTOS[i],shot=camera.clone(),m=MEDIA[i];
 S.mode='study';S.mod=null;S.sel=null;S.solo=false;S.cut=false;S.moving=false;S.explode=S.actual=0;positions(0);setSurface();
 shot.aspect=preset?.75:1.18;
 if(preset){
  shot.fov=preset.fov;shot.position.copy(V(...preset.pos));shot.up.copy(V(...preset.up));shot.lookAt(shot.position.clone().sub(V(...preset.back)));
 }else{
  const oldAspect=camera.aspect;camera.aspect=shot.aspect;const obj=goalFor(rigBounds,m[2],m[3],.88);camera.aspect=oldAspect;
  shot.position.copy(obj.center).add(V(Math.sin(m[2])*Math.cos(m[3]),Math.sin(m[3]),Math.cos(m[2])*Math.cos(m[3])).multiplyScalar(obj.r));shot.lookAt(obj.center);
 }
 shot.updateProjectionMatrix();shot.updateMatrixWorld();
 if(preset){studio.visible=false;scene.background=null;if(!renderer.software)renderer.setClearAlpha(0);}
 renderer.setSize(preset?600:760,preset?800:644,false);renderer.render(scene,shot);
 const img=renderer.software?renderer.capture(!!preset):renderer.domElement.toDataURL('image/png');$('cmpModel').src=img;$('cmpPhoto').src=ASSET[photoKeys[i]];$('compareTitle').textContent=m[0]+(preset?' · 轮廓叠合':' · 同向观察');
 $('compare').classList.toggle('fitted',!!preset);$('overlayControls').hidden=!preset;$('overlayRange').value=64;$('overlayOut').value='64%';$('overlayModel').style.opacity=.64;$('overlayPhoto').src=ASSET[photoKeys[i]];$('overlayModel').src=img;
 if(!renderer.software)renderer.setClearAlpha(1);
 S.mode=saved.mode;S.mod=saved.mod;S.sel=saved.sel;S.solo=saved.solo;S.cut=saved.cut;S.explode=saved.v;S.actual=saved.actual;S.moving=saved.moving;S.phase=saved.phase;
 setSurface();positions(S.actual);renderer.setSize(stage.clientWidth,stage.clientHeight,false);dirty=true;$('compare').showModal();
}

const STATIONS=[
 ['操作面','辨认铭牌、双表和手柄',[2.7,2.3,6.4],[.05,1.68,0],6],
 ['电机端','沿动力输出方向观察',[-4.86,1.90,1.20],[-.66,1.24,0],2],
 ['立轴端','观察钻杆、钻孔和塔脚',[5.76,1.78,.77],[1.06,1.52,0],5],
 ['机背','查看背面检视盖与管线',[-2.38,1.88,-2.66],[.25,1.33,0],4],
 ['钻塔全貌','从主机沿支撑结构向上观察',[9.73,2.85,6.75],[.3,3.80,0],5]
];
let notifyTimer,refScroll=0,stationIndex=0;
function toast(s){$('statusMsg').textContent=s;$('statusMsg').classList.add('show');clearTimeout(notifyTimer);notifyTimer=setTimeout(()=>$('statusMsg').classList.remove('show'),2100);}
function counts(k){return Object.values(parts).filter(p=>p.userData.mod===k).length;}
function setExp(x,animateFit=true){
 S.explode=THREE.MathUtils.clamp(x,0,1);S.solo=false;Object.values(parts).forEach(p=>p.visible=true);
 if(ready){clipBounds.copy(boundsAt(S.explode));updateClip();if(animateFit)fit('same');}
 const el=$('explosion'),out=$('explVal');if(el)el.value=Math.round(x*100);if(out)out.value=Math.round(x*100)+'%';
 const b=$('expButton');if(b)b.innerHTML=icon(S.explode>.5?'reset':'layers')+(S.explode>.5?'装配复位':'展开结构');
 dirty=true;
}
function clearSelection(){S.moving=false;S.phase=0;S.sel=null;S.solo=false;S.cut=false;S.labels=false;S.explode=S.actual=0;positions(0);$('partLabel').hidden=true;}
function openMod(k){
 S.mode='study';S.nav='orbit';clearSelection();S.mod=k;positions(0);S.view='观察机位';setSurface();fit('home');updateUI(true);
}
function choosePart(id){
 if(S.mode==='quiz'){answer(id);return;}
 if(!parts[id])return;
 S.sel=id;S.solo=false;setSurface();updateUI();$('partLabel').textContent=parts[id].userData.name;$('partLabel').hidden=false;
}
function hitPart(id){
 if(S.mode==='quiz'){answer(id);return;}
 const k=parts[id].userData.mod;
 if(S.mode==='room'||!S.mod){openMod(k);return;}
 choosePart(id);
}
function setMode(mode){
 if(S.mode===mode)return;clearSelection();S.mode=mode;S.mod=null;S.nav='orbit';
 if(mode==='quiz'){if(!S.quiz)S.quiz={index:0,first:0,tries:0,wrong:[],correct:false,finished:false};setupQuestion();}
 else if(mode==='room'){setSurface();stationAt(stationIndex,false);}
 else{setSurface();fit('home');}updateUI(true);
}
function stationAt(i,firstPerson=true){
 stationIndex=i;const e=STATIONS[i],p=V(...e[2]),to=V(...e[3]),d=p.clone().sub(to),r=d.length();S.view=e[0];S.nav=firstPerson?'walk':'orbit';
 walk.pos.copy(p);walk.yaw=Math.atan2(d.x,d.z);walk.pitch=-Math.asin(d.y/r);
 cam.goal.copy(to);cam.gy=walk.yaw;cam.ge=-walk.pitch;cam.gr=r;camDirty=true;dirty=true;updateMarks(true);updateUI();
}
function toggleWalk(){if(S.nav==='walk'){const dir=V();camera.getWorldDirection(dir);cam.goal.copy(walk.pos).addScaledVector(dir,3.5);cam.gy=walk.yaw;cam.ge=-walk.pitch;cam.gr=3.5;cam.target.copy(cam.goal);cam.yaw=cam.gy;cam.el=cam.ge;cam.r=cam.gr;S.nav='orbit';}
 else{walk.pos.copy(camera.position);walk.pos.y=THREE.MathUtils.clamp(walk.pos.y,1.55,2.0);walk.pos.x=THREE.MathUtils.clamp(walk.pos.x,-8.1,10.3);walk.pos.z=THREE.MathUtils.clamp(walk.pos.z,-3.55,6.95);walk.yaw=cam.yaw;walk.pitch=-cam.el;S.nav='walk';}keys.clear();camDirty=true;dirty=true;updateUI();}
function toolButton(a,l,i,on=false){return '<button data-action="'+a+'" class="'+(on?'on':'')+'" aria-label="'+l+'" title="'+l+'" aria-pressed="'+on+'">'+icon(i)+'<span class="toolwide">'+l+'</span></button>';}
function toolsUI(){
 const bar=$('stageTools'),sep='<i class="line"></i>';
 if(S.mode==='study')bar.innerHTML=toolButton('labels','标注','pin',S.labels)+toolButton('cut','剖切','cut',S.cut)+sep+toolButton('zoomIn','放大','zoomin')+toolButton('zoomOut','缩小','zoomout')+sep+toolButton('resetView','视角复位','reset');
 else if(S.mode==='room')bar.innerHTML=toolButton('walk',S.nav==='walk'?'切换环视':'自由行走','walk',S.nav==='walk')+toolButton('tower','钻塔','tower',S.tower)+toolButton('roomReset','回到工位','reset');
 else bar.innerHTML=toolButton('zoomIn','放大','zoomin')+toolButton('zoomOut','缩小','zoomout')+sep+toolButton('resetView','视角复位','reset');
 $('walkPad').hidden=!(S.mode==='room'&&S.nav==='walk');$('viewMenu').hidden=S.mode==='room';updateViewName();
}
function archiveThumb(i){return '<button class="thumb" data-photo="'+i+'"><img src="'+ASSET[photoKeys[i]]+'" alt="'+MEDIA[i][0]+'"><span>'+MEDIA[i][0]+'</span></button>';}
function refSection(k){let i=k?INFO[k].photo:6;return '<section class="section"><div class="section-head"><h3>现场对照</h3><button class="textbtn" data-action="archive">全部影像</button></div><div class="photoRow">'+archiveThumb(i)+archiveThumb(i===5?2:5)+'</div></section>';}
function rangeUI(){
 return '<div class="rangebox"><label for="explosion">分解程度<output id="explVal">'+Math.round(S.explode*100)+'%</output></label><input id="explosion" type="range" min="0" max="100" value="'+Math.round(S.explode*100)+'"><div class="rline"><span>装配</span><span>分解</span></div></div>';
}
function cutUI(){return !S.cut?'':'<div class="rangebox"><label for="cutAt">剖切位置<output id="cutVal">'+Math.round(S.section*100)+'%</output></label><input id="cutAt" type="range" min="1" max="99" value="'+Math.round(S.section*100)+'"><div class="rline"><span>机背</span><span>操作面</span></div></div>';}
function technicalNotes(){return '<details><summary>重建依据与教学边界</summary><p class="notes">外观依据七张现场照片及一段巡视视频，铭牌可辨认出 XY-4。机身比例按影像估计。内部以“原理示意”标注，用于理解相对位置与作用。</p><p class="notes">原厂装配尺寸、完整内部结构和实机操纵参数　[!!! 事实断层：资料不足，无法确认]</p><p class="notes">机型资料可参阅 <a target="_blank" rel="noopener" href="https://www.zddrill.com/cn/productshow.asp?ArticleID=0&amp;cid=001&amp;id=58">宁波浙东地质装备</a>、<a target="_blank" rel="noopener" href="https://www.aidush.net/index.php/default/content/13240.html">上海艾都慧测</a>。爆炸视图的分离方向仅用于结构观察。</p></details>';}
function sideStudy(){
 if(!S.mod){
  const rows=Object.entries(INFO).map(([k,o])=>'<button class="moduleRow" data-mod="'+k+'"><span class="mi">'+icon(o.icon)+'</span><span><span class="rowName">'+o.title+'</span><span class="rowSmall">'+o.sub+'</span></span><span class="rowCount">'+counts(k)+' 件</span><span class="chev">'+icon('right')+'</span></button>').join('');
  return '<div class="side-head"><h2>结构目录</h2><span class="count">6 个总成</span></div><p class="intro">点选模型或下列总成，进入部件拆解。</p><div class="list modulesList">'+rows+'</div><section class="section"><div class="section-head"><h3>整机装配关系</h3><span class="meta">'+Math.round(S.explode*100)+'% 展开</span></div><button class="primary wide" data-action="explode" id="expButton">'+icon(S.explode>.5?'reset':'layers')+(S.explode>.5?'装配复位':'展开结构')+'</button></section>'+(S.explode>0?'<section class="section">'+rangeUI()+'</section>':'')+cutUI()+refSection()+technicalNotes();
 }
 const o=INFO[S.mod],p=S.sel&&parts[S.sel]?.userData;
 const list=Object.values(parts).filter(g=>g.userData.mod===S.mod).map(g=>{let u=g.userData;return '<button class="partRow '+(u.id===S.sel?'active':'')+'" data-part="'+u.id+'"><span class="rowName">'+u.name+'</span>'+(u.evidence==='原理示意'?'<span class="tinyBadge">原理示意</span>':'')+'</button>';}).join('');
 return '<button class="back" data-action="back">'+icon('back')+'返回整机</button><div class="side-head"><h2>'+o.title+'</h2><span class="count">'+counts(S.mod)+' 件</span></div><p class="intro">'+o.lesson+'</p>'+rangeUI()+'<button id="expButton" class="primary wide" data-action="explode">'+icon(S.explode>.5?'reset':'layers')+(S.explode>.5?'装配复位':'展开结构')+'</button>'+(motions[S.mod]?'<div class="motionBox">'+btn('motion',S.moving?'暂停原理动画':'观察运动关系','play',S.moving?'secondary wide motion-on':'secondary wide')+(S.moving?'<p class="notes">慢速原理演示。'+motions[S.mod].text+'</p>':'')+'</div>':'')+cutUI()+(p?'<div class="descBox"><strong>'+p.name+'</strong> <span class="meta">'+p.evidence+'</span><p>'+p.desc+'</p><div class="controls-row">'+btn('solo',S.solo?'显示同组':'单件观察','eye')+btn('focusPart','近看部件','target')+'</div></div>':'')+'<section class="section"><h3>部件索引</h3><div class="list">'+list+'</div></section>'+refSection(S.mod)+technicalNotes();
}
function sideRoom(){
 return '<div class="side-head"><h2>实训车间</h2><span class="count">5 个观察位</span></div><p class="intro">沿红色格栅平台绕行。点选钻机上的任意总成，即可进入结构研习。</p><div class="lesson-card"><div class="kicker">当前工位</div><h3>'+STATIONS[stationIndex][0]+'</h3><p>'+(S.nav==='walk'?'拖动看向四周，使用 WASD、方向键或画面方向按钮行走。':'拖动环视当前工位，滚轮靠近。选择自由行走可进入第一人称。')+'</p></div><div class="list">'+STATIONS.map((e,i)=>'<button class="station" data-station="'+i+'"><span class="mi">'+icon(i===4?'tower':'eye')+'</span><span><strong>'+e[0]+'</strong><small>'+e[1]+'</small></span></button>').join('')+'</div>'+refSection()+technicalNotes();
}
function setupQuestion(){
 const q=S.quiz;if(!q||q.finished){S.mod=null;setSurface();fit('home');return;}
 const item=QUESTIONS[q.index];S.mod=item.id?item.mod:null;S.explode=S.actual=item.id?1:0;S.cut=false;S.solo=false;S.sel=q.correct&&item.id?item.id:null;positions(S.actual);setSurface();fit(item.id?'home':'front');
}
function answer(id){
 const q=S.quiz;if(!q||q.finished||q.correct)return;const t=QUESTIONS[q.index],mod=parts[id]?.userData.mod||id;
 q.tries++;q.correct=t.id?id===t.id:mod===t.mod;
 if(q.correct){if(q.tries===1)q.first++;q.feedback=t.reason;S.sel=parts[id]?id:null;setSurface();toast('识别正确');}
 else{q.feedback='刚才选中的是'+(parts[id]?.userData.name||INFO[id]?.title||'其他部件')+'。请换一个角度，再按题目描述观察。';if(!q.wrong.includes(q.index))q.wrong.push(q.index);toast('再观察一次');}
 updateUI();
}
function sideQuiz(){
 const q=S.quiz||{index:0};if(q.finished){let best=null;try{best=localStorage.getItem('xy4.best.1');}catch{}
 return '<div class="side-head"><h2>识件记录</h2></div><section class="section lesson-card"><div class="kicker">首次选对</div><div class="score">'+q.first+' / '+QUESTIONS.length+'</div><p>已完成整机定位和总成内部辨认。'+(best!==null?'本机最佳记录 '+best+' / '+QUESTIONS.length+'。':'')+'</p></section>'+(q.wrong.length?'<h3>建议复习</h3>'+q.wrong.map(i=>'<button class="station" data-review="'+i+'">'+icon('book')+INFO[QUESTIONS[i].mod].title+' · '+(QUESTIONS[i].id?parts[QUESTIONS[i].id].userData.name:'总成定位')+'</button>').join(''):'<p class="intro">本轮六项部件定位均首次答对。</p>')+btn('restartQuiz','重新练习','reset','primary wide');}
 const t=QUESTIONS[q.index];const names=t.id?Object.values(parts).filter(g=>g.userData.mod===t.mod).map(g=>[g.userData.id,g.userData.name]):Object.entries(INFO).map(([k,o])=>[k,o.title]);
 return '<div class="side-head"><h2>识件练习</h2><span class="count">'+(q.index+1)+' / '+QUESTIONS.length+'</span></div><p class="intro">旋转、缩放模型，直接点选你的答案。</p><div class="lesson-card"><div class="kicker">'+(t.id?'部件辨认 · 分解视图':'总成定位 · 整机视图')+'</div><div class="question">'+t.ask+'</div></div>'+(q.feedback?'<div class="feedback '+(q.correct?'':'bad')+'" role="status"><strong>'+(q.correct?'识别正确':'再试一次')+'</strong><p class="notes">'+q.feedback+'</p></div>':'')+(q.correct?btn('nextQuiz',q.index===QUESTIONS.length-1?'查看学习记录':'下一题','check','primary wide'):'<details><summary>使用部件名称作答</summary>'+names.map(([id,n])=>'<button class="partRow" data-answer="'+id+'">'+n+'</button>').join('')+'</details>');
}
function updateUI(top=false){
 const side=$('side'),scroll=side.parentElement.scrollTop;
 side.innerHTML=S.mode==='room'?sideRoom():S.mode==='quiz'?sideQuiz():sideStudy();if(top)side.parentElement.scrollTop=0;else side.parentElement.scrollTop=scroll;
 document.body.classList.toggle('room',S.mode==='room');document.querySelectorAll('[data-mode]').forEach(b=>{b.classList.toggle('active',b.dataset.mode===S.mode);b.setAttribute('aria-current',b.dataset.mode===S.mode?'page':'false');});
 $('capTitle').textContent=S.mode==='room'?'钻探工位':S.mode==='quiz'?'XY-4':S.mod?INFO[S.mod].title:'XY-4';$('capTitle').classList.toggle('cn',S.mode==='room'||(S.mode==='study'&&!!S.mod));
 $('capKicker').textContent=S.mode==='room'?'实拍车间重建':S.mod?'XY-4  /  总成研习':'立轴式岩心钻机';
 $('capSub').textContent=S.mode==='quiz'?'空间识件练习':S.mod?(S.solo?'单件观察':S.explode?'部件分解视图':'总成装配视图'):S.explode?'总成分解视图':'整机装配视图';
 $('footMode').textContent=({room:'车间漫游',study:'结构研习',quiz:'识件练习'})[S.mode];
 $('footerHint').textContent=S.mode==='room'&&S.nav==='walk'?'拖动转向　·　WASD 或方向键行走　·　点选设备进入拆解':'拖动旋转　·　滚轮或双指缩放　·　右键拖动平移　·　单击识件';
 toolsUI();updateMarks(true);
}
function showMedia(i,open=true){
 S.photo=i;const dialog=$('archive');if(open&&!dialog.open)dialog.showModal();const isVid=i===7;
 $('mediaViewer').innerHTML=isVid?'<video controls playsinline preload="metadata" src="'+ASSET.survey+'"></video>':'<img src="'+ASSET[photoKeys[i]]+'" alt="'+MEDIA[i][0]+'">';
 $('filmstrip').innerHTML=MEDIA.map((m,j)=>'<button class="film '+(i===j?'sel':'')+'" data-photo="'+j+'"><img src="'+ASSET[j===7?'video-poster':photoKeys[j]]+'" alt="">'+m[0]+'</button>').join('');
 $('mediaFooter').innerHTML='<div class="archive-foot"><div><strong>'+MEDIA[i][0]+'</strong><p>'+MEDIA[i][1]+'</p></div>'+(!isVid&&renderer?btn('compare',FITTED_PHOTOS[i]?'实拍叠合校核':'同向模型对照','cube'):'')+'</div>';
}
function actions(a){
 if(a==='archive'){showMedia(S.mod?INFO[S.mod].photo:6);return;}if(a==='closeArchive'){$('archive').close();return;}if(a==='closeCompare'){$('compare').close();return;}if(a==='compare'){comparePhoto();return;}
 if(!ready||renderError)return;
 switch(a){
 case 'back':openMod(null);return;
 case 'motion':S.moving=!S.moving;if(S.moving){S.phase=0;if(S.explode<.3)setExp(S.mod==='motor'?.88:.54);S.solo=false;setSurface();}else{S.phase=0;positions(S.actual);}break;
 case 'labels':S.labels=!S.labels;break;
 case 'cut':S.cut=!S.cut;S.section=.52;setSurface();break;
 case 'explode':setExp(S.explode>.5?0:1);break;
 case 'solo':S.moving=false;S.phase=0;positions(S.actual);S.solo=!S.solo;setSurface();fit('same');break;
 case 'focusPart':if(S.sel)fit('same',false,boundsAt(S.explode,S.sel));break;
 case 'resetView':fit('home');break;
 case 'zoomIn':zoom(.8);return;
 case 'zoomOut':zoom(1.25);return;
 case 'walk':toggleWalk();return;
 case 'tower':S.tower=!S.tower;setSurface();break;
 case 'roomReset':stationAt(0,false);return;
 case 'nextQuiz':{const q=S.quiz;if(!q.correct)return;q.index++;q.tries=0;q.correct=false;q.feedback='';q.finished=q.index>=QUESTIONS.length;if(q.finished){try{localStorage.setItem('xy4.best.1',Math.max(parseInt(localStorage.getItem('xy4.best.1')||'0'),q.first));}catch{}}clearSelection();setupQuestion();break;}
 case 'restartQuiz':S.quiz={index:0,first:0,tries:0,wrong:[],correct:false,finished:false};clearSelection();setupQuestion();break;
 }
 updateUI();dirty=true;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b){if(!e.target.closest('#viewMenu')){$('views').hidden=true;$('viewBtn').setAttribute('aria-expanded','false');}return;}
 const d=b.dataset;if(!b.closest('#viewMenu')){$('views').hidden=true;$('viewBtn').setAttribute('aria-expanded','false');}
 if(d.action){actions(d.action);return;}if(d.photo!==undefined){showMedia(+d.photo);return;}
 if(!ready||renderError)return;
 if(d.mode){setMode(d.mode);return;}if(d.mod){openMod(d.mod);return;}if(d.part){choosePart(d.part);return;}if(d.mark){if(INFO[d.mark])openMod(d.mark);else choosePart(d.mark);return;}
 if(d.station!==undefined){stationAt(+d.station,true);return;}
 if(d.answer){answer(d.answer);return;}if(d.review!==undefined){const q=QUESTIONS[+d.review];openMod(q.mod);setExp(1);if(q.id)choosePart(q.id);updateUI();return;}
 if(d.view){$('views').hidden=true;$('viewBtn').setAttribute('aria-expanded','false');fit(d.view);return;}
});
document.addEventListener('input',e=>{
 if(e.target.id==='overlayRange'){$('overlayOut').value=e.target.value+'%';$('overlayModel').style.opacity=+e.target.value/100;}
 if(e.target.id==='explosion'){setExp(+e.target.value/100);$('capSub').textContent=S.explode?(S.mod?'部件分解视图':'总成分解视图'):'装配视图';const stat=document.querySelector('#side .section-head .meta');if(stat)stat.textContent=Math.round(S.explode*100)+'% 展开';}
 if(e.target.id==='cutAt'){S.section=+e.target.value/100;$('cutVal').value=e.target.value+'%';updateClip();}
});
document.querySelectorAll('#walkPad [data-step]').forEach(b=>{const k=({forward:'w',back:'s',left:'a',right:'d'})[b.dataset.step];b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);keys.add(k);});for(let ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>keys.delete(k));});
$('archiveBtn').innerHTML=icon('photo')+'<span>实拍档案</span>';$('archiveBtn').setAttribute('aria-label','实拍档案');$('archiveBtn').dataset.action='archive';
$('fullBtn').innerHTML=icon('expand');$('fullBtn').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{toast('当前窗口未开放全屏权限');}};
document.querySelectorAll('button.plain-icon').forEach(b=>b.innerHTML=icon('close'));
$('viewBtn').onclick=()=>{$('views').hidden=!$('views').hidden;$('viewBtn').setAttribute('aria-expanded',String(!$('views').hidden));};
$('views').innerHTML=Object.entries(profiles).map(([k,v])=>'<button data-view="'+k+'">'+v[2]+'</button>').join('');
$('archive').addEventListener('close',()=>{const v=$('mediaViewer').querySelector('video');if(v)v.pause();});
for(const d of [$('archive'),$('compare')])d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
document.documentElement.style.setProperty('--poster','url("'+ASSET.photo7+'")');
if(!renderError){makeWorld();positions(0);observer=new ResizeObserver(resizeWorld);observer.observe(stage);requestAnimationFrame(tick);}
updateUI();
