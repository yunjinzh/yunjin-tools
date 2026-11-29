import * as THREE from './vendor/three.module.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { setStudioReflections } from './studio.js';
import { createNavigation, makeRoute } from './navigation.js';

const $ = id => document.getElementById(id);
const assetURL = path => window.assetURL?.(path) || path;
const clamp = THREE.MathUtils.clamp;
const canvas=$('world'), frame=$('viewframe'), stage=$('stage');
const scene = new THREE.Scene(), loader = new GLTFLoader();
const camera = new THREE.PerspectiveCamera(45, 4/3, .1, 3000);
let referenceCamera=camera, activeCamera=camera, controls, renderer, nav, route, comparison, layout, treeLOD, hallLOD;
let mode='reference', comparing=false, ready=false, currentT=0, playing=false, lastTime=0;
let yaw=0,pitch=0,focusY=0,drag=null,keySet=new Set(),boundaryHint='',timeOfToast=0,qualityEpoch=0,activeHallLOD=0,lastTreeCounts=[0,0],needRender=true;
const player=new THREE.Vector3(), motion=new THREE.Vector3(), forward=new THREE.Vector3(), right=new THREE.Vector3();
const clockClamp=.07, routeSeconds=78;
const coarse=matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints>0;
const paths={camera:'assets/camera.json',layout:'assets/tree-layout.json'};
const background=new THREE.Color('#e5d8c6');
const qa={ready:false,error:null};
window.worldQA=qa;

function toast(msg) {
  $('toast').textContent=msg;
  $('toast').classList.add('show');
  clearTimeout(timeOfToast);
  timeOfToast=setTimeout(()=>$('toast').classList.remove('show'),2900);
}
async function readJSON(path) {
  const resp=await fetch(assetURL(path));
  if(!resp.ok) throw Error('读取文件失败 '+path+' ('+resp.status+')');
  return resp.json();
}
async function readModel(path) {
  return (await loader.loadAsync(assetURL(path))).scene;
}
function prep(model) {
  model.traverse(obj=>{
    if (!obj.isMesh) return;
    obj.castShadow=true; obj.receiveShadow=true;
    for(const m of [].concat(obj.material||[])) {
      if(m.map) m.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    }
  });
}
function setupLights(settings={}) {
  scene.background=background;
  const sky = new THREE.HemisphereLight(settings.ambientSky||'#ffedd0',settings.ambientGround||'#b6a18b',settings.ambientIntensity??1.42);
  scene.add(sky);
  const sun = new THREE.DirectionalLight(settings.sunColor||'#fff1db',settings.sunIntensity??2.35);
  sun.position.fromArray(settings.sunPosition||[-39,105,29]);
  sun.castShadow=true;
  const cameraBounds=88;
  Object.assign(sun.shadow.camera,{left:-cameraBounds,right:cameraBounds,top:cameraBounds,bottom:-cameraBounds,near:1,far:360});
  sun.shadow.camera.updateProjectionMatrix();
  const shadowSize=Math.min(renderer.capabilities.maxTextureSize,2048);
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  sun.shadow.normalBias=.045;sun.shadow.bias=-.00016;sun.shadow.radius=2;
  sun.target.position.set(0,0,-4);
  scene.add(sun,sun.target);
  renderer.toneMapping=THREE.NoToneMapping;
  renderer.toneMappingExposure=settings.exposure??1;
  // A studio floor beneath the physical model only receives the board's shadow.
  const shadowPlane=new THREE.Mesh(new THREE.PlaneGeometry(1000,1000),new THREE.ShadowMaterial({opacity:.19,depthWrite:false}));
  shadowPlane.name='Technical shadow catcher beneath exhibit board';
  shadowPlane.rotation.x=-Math.PI/2;
  shadowPlane.position.y=settings.shadowFloorY??-1.66;
  shadowPlane.receiveShadow=true;
  shadowPlane.renderOrder=-1;
  scene.add(shadowPlane);
  setStudioReflections(THREE,scene,renderer);
  if (settings.background) {background.set(settings.background);stage.style.background=settings.background;}
}
function createTrees(models, instances) {
  const batches=[], tmp=new THREE.Matrix4(), world=new THREE.Matrix4();
  const pos=new THREE.Vector3(), scale=new THREE.Vector3(), q=new THREE.Quaternion(), axis=new THREE.Vector3(0,1,0);
  const indexPerVariant=models.map(()=>[]);
  for(const tree of instances) {
    let id=tree.variant;
    if(typeof id==='string') id=layout.variants.findIndex(v=>v.name===id);
    if (!indexPerVariant[id]) continue;
    const uniform=tree.scale||1;
    const originalScale=Array.isArray(uniform)?uniform:[uniform*(tree.widthScale||1),uniform,uniform*(tree.depthScale||1)];
    pos.set(tree.x,tree.y||0,tree.z);q.setFromAxisAngle(axis,tree.rotation||0);scale.fromArray(originalScale);
    const matrix=new THREE.Matrix4().compose(pos,q,scale);
    indexPerVariant[id].push({x:tree.x,y:tree.y||0,z:tree.z,matrix,near:false});
  }
  models.forEach((pair,id)=>{
    const trees=indexPerVariant[id], rows=[[],[]];
    pair.forEach((prototype,level)=>{
      prep(prototype); prototype.updateMatrixWorld(true);
      prototype.traverse(child=>{
        if(!child.isMesh || !trees.length) return;
        const mesh=new THREE.InstancedMesh(child.geometry,child.material,trees.length);
        mesh.name='Grove '+id+' · LOD '+level+' · '+child.name;
        mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.count=0;
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        scene.add(mesh);
        rows[level].push({mesh,local:child.matrixWorld.clone()});
      });
    });
    batches.push({trees,rows});
  });
  let oldX=Infinity,oldZ=Infinity,oldReference=null;
  return function update(camera,force=false) {
    const ref=mode==='reference',cx=camera.position.x,cz=camera.position.z;
    if(!force && oldReference===ref && (cx-oldX)**2+(cz-oldZ)**2<4) return;
    oldX=cx;oldZ=cz;oldReference=ref;
    let changed=force;
    const totals=[0,0];
    for (const {trees,rows} of batches) {
      const counts=[0,0];
      for(const item of trees) {
        const wasNear=item.near;
        const dist2=(cx-item.x)**2+(cz-item.z)**2+camera.position.y**2;
        item.near=ref ? true : dist2 < (wasNear ? 49**2:44**2);
        changed ||= wasNear!==item.near;
        const level=item.near?0:1;
        const instance=counts[level]++;
        for(const {mesh,local} of rows[level]) mesh.setMatrixAt(instance,world.multiplyMatrices(tmp.copy(item.matrix),local));
      }
      totals[0]+=counts[0];totals[1]+=counts[1];
      rows.forEach((level,i)=>level.forEach(({mesh})=>{mesh.count=counts[i];mesh.visible=counts[i]>0;mesh.instanceMatrix.needsUpdate=true;}));
    }
    lastTreeCounts=totals;
    if(changed) {renderer.shadowMap.needsUpdate=true;qualityEpoch++;}
  };
}
function sizeScene() {
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  const locked=mode==='reference';
  const a=comparison?.referenceAspect||4/3;
  const sw=locked?Math.min(w,h*a):w,sh=locked?sw/a:h;
  frame.style.width=sw+'px';frame.style.height=sh+'px';
  if(!renderer) return;
  const width=Math.max(1,Math.round(sw)),height=Math.max(1,Math.round(sh));
  renderer.setSize(width,height,false);
  camera.aspect=width/height;camera.updateProjectionMatrix();
  if (referenceCamera!==camera && referenceCamera.isPerspectiveCamera) {
    referenceCamera.aspect=a;referenceCamera.updateProjectionMatrix();
  }
  needRender=true;
}
function makeComparison(cfg) {
  const aspect=cfg.referenceAspect||4/3;
  let ref;
  if(cfg.type==='orthographic') {
    const v=cfg.verticalSpan||65;
    ref=new THREE.OrthographicCamera(-v*aspect/2,v*aspect/2,v/2,-v/2,cfg.near||.1,cfg.far||3500);
  } else ref=new THREE.PerspectiveCamera(cfg.fov||2.42,aspect,cfg.near||.1,cfg.far||3500);
  ref.position.fromArray(cfg.position);ref.up.fromArray(cfg.up||[0,1,0]);
  ref.lookAt(new THREE.Vector3().fromArray(cfg.target));ref.updateMatrixWorld();
  return ref;
}
function closeMenus() {
  for(const [id,menu] of [['points','pointMenu'],['help','helpMenu']]) {
    $(id).setAttribute('aria-expanded','false');$(menu).hidden=true;
  }
}
function switchUI(newMode) {
  clearTimeout(timeOfToast);$('toast').classList.remove('show');
  playing=false;keySet.clear();boundaryHint='';drag=null;mode=newMode;document.body.dataset.mode=mode;needRender=true;
  const isOrb=['reference','orbit','inspect'].includes(mode);
  $('orbit').setAttribute('aria-pressed',String(isOrb));
  $('walk').setAttribute('aria-pressed',String(mode==='walk'));
  $('tour').setAttribute('aria-pressed',String(mode==='tour'));
  $('modeCaption').textContent={reference:'原图视角',orbit:'自由环绕',walk:'地面视角',tour:'导览路线',inspect:'观察视角'}[mode];
  controls.enabled=mode==='orbit';
  $('tourHud').hidden=mode!=='tour';
  $('touchPad').hidden=mode!=='walk'||!coarse;
  if(mode!=='reference') setCompare(false);
  if(mode!=='walk' && document.pointerLockElement===canvas) document.exitPointerLock();
  closeMenus(); sizeScene();
}
function restore() {
  if(!referenceCamera||!controls) return;
  switchUI('reference');setCompare(false);
  activeCamera=referenceCamera;needRender=true;
  if(ready) render();
}
function setCompare(val) {
  comparing=Boolean(val);$('split').hidden=!comparing;
  $('compare').setAttribute('aria-pressed',String(comparing));
}
function startOrbit() {
  if(mode==='orbit') return;
  const cfg=comparison, target=new THREE.Vector3().fromArray(cfg.target);
  const inDirection=referenceCamera.position.clone().sub(target).normalize();
  const dist=referenceCamera.position.distanceTo(target);
  const visible=referenceCamera.isPerspectiveCamera?2*dist*Math.tan(THREE.MathUtils.degToRad(referenceCamera.fov)/2):cfg.verticalSpan;
  switchUI('orbit');activeCamera=camera;camera.fov=26;camera.near=.15;camera.far=1600;
  const fullAspect=stage.clientWidth/stage.clientHeight,refAspect=cfg.referenceAspect||4/3;
  const desiredHeight=visible*Math.max(1,refAspect/fullAspect);
  const nextDist=desiredHeight/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov)/2));
  camera.position.copy(target).addScaledVector(inDirection,nextDist);camera.up.set(0,1,0);
  camera.updateProjectionMatrix();controls.target.copy(target);controls.update();sizeScene();needRender=true;
}
function poseWalk() {
  camera.position.set(player.x,focusY+1.63,player.z);
  camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0,'YXZ');camera.updateMatrixWorld();
}
const landmarks={
  front:{xz:[0,35],target:[0,11,0]},upper:{xz:[5.8,14.7],target:[0,10.5,5]},
  side:{xz:[21.5,3.8],target:[0,13,0]},north:{xz:[0,-32.8],target:[0,11,0]},
  garden:{xz:[-30.4,9.9],target:[-17,5,2]}
};
function startWalk(point='front',quiet=false) {
  switchUI('walk');activeCamera=camera;camera.fov=66;camera.near=.09;camera.far=800;camera.updateProjectionMatrix();
  const mark=landmarks[point]||landmarks.front;
  let [x,z]=mark.xz;
  if(!nav.measure(x,z).walkable) {
    // Observe from the adjacent clear plaza if a variant planting intersects a landmark.
    [x,z]=landmarks.front.xz;
  }
  player.set(x,0,z);focusY=nav.measure(x,z).height;
  const tgt=new THREE.Vector3().fromArray(mark.target).sub(new THREE.Vector3(x,focusY+1.63,z)).normalize();
  yaw=Math.atan2(-tgt.x,-tgt.z);pitch=Math.asin(tgt.y);
  poseWalk();sizeScene();canvas.focus({preventScroll:true});
  if(!quiet) toast(coarse?'方向键移动，拖动画面转身':'WASD 移动 · 拖动转身 · 双击锁定鼠标');
}
function routeAt(p) {
  currentT=clamp(Number(p)||0,0,1);const s=route.sample(currentT);
  camera.position.fromArray(s.position);camera.up.set(0,1,0);camera.lookAt(new THREE.Vector3().fromArray(s.target));camera.updateMatrixWorld();
  $('tourChapter').textContent=s.zone;$('tourRange').value=Math.round(currentT*1000);
  const seconds=Math.round(currentT*routeSeconds);
  $('tourTime').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  needRender=true;
  return s;
}
function setPlayback(val) {
  playing=Boolean(val);$('togglePlay').setAttribute('aria-label',playing?'暂停导览':'继续导览');
  $('togglePlay').querySelector('use').setAttribute('href',playing?'#ic-pause':'#ic-play');
}
function startTour(t=0,animate=true) {
  if(mode!=='tour') {
    switchUI('tour');activeCamera=camera;camera.fov=69;camera.near=.09;camera.far=800;camera.updateProjectionMatrix();
  }
  const s=routeAt(t);setPlayback(animate);return s;
}
function look(dx,dy) {
  yaw-=dx*.0034;pitch=clamp(pitch-dy*.0032,-1.35,1.44);poseWalk();needRender=true;
}
function updateWalk(dt) {
  let dx=Number(keySet.has('d')||keySet.has('arrowright'))-Number(keySet.has('a')||keySet.has('arrowleft'));
  let dz=Number(keySet.has('w')||keySet.has('arrowup'))-Number(keySet.has('s')||keySet.has('arrowdown'));
  if(dx||dz) {
    const len=Math.hypot(dx,dz);dx/=len;dz/=len;
    forward.set(-Math.sin(yaw),0,-Math.cos(yaw));right.set(Math.cos(yaw),0,-Math.sin(yaw));
    const speed=keySet.has('shift')?4.15:2.55;
    motion.copy(forward).multiplyScalar(dz).addScaledVector(right,dx).multiplyScalar(dt*speed);
    const nx=player.x+motion.x,nz=player.z+motion.z;
    const movement=nav.testStep([player.x,player.z],[nx,nz]);
    if(movement.allowed) {player.set(nx,0,nz);boundaryHint='';}
    else {
      if(movement.reason!==boundaryHint){
        if(movement.reason==='hall envelope')toast('此处仅复原建筑外观，可沿台面环行');
        if(movement.reason==='exhibit edge')toast('已到达沙盘边缘');
        boundaryHint=movement.reason;
      }
      if(nav.testStep([player.x,player.z],[nx,player.z]).allowed) player.x=nx;
      if(nav.testStep([player.x,player.z],[player.x,nz]).allowed) player.z=nz;
    }
    needRender=true;
  }
  const h=nav.measure(player.x,player.z).height;
  if(Math.abs(h-focusY)>.002) {focusY=THREE.MathUtils.lerp(focusY,h,1-Math.exp(-16*dt));needRender=true;}
  if(needRender) poseWalk();
}
function render() {
  if(!renderer) return;
  treeLOD?.(activeCamera);
  hallLOD?.(activeCamera);
  renderer.render(scene,activeCamera);
  needRender=false;
}
function tick(time) {
  const dt=lastTime?Math.min(clockClamp,(time-lastTime)/1000):0;
  lastTime=time;
  if(ready && !document.hidden) {
    if(mode==='walk')updateWalk(dt);
    if(mode==='orbit')controls.update();
    if(mode==='tour' && playing) {
      routeAt(currentT+dt/routeSeconds);
      if(currentT>=1) setPlayback(false);
    }
    if(needRender)render();
  }
  requestAnimationFrame(tick);
}
function wireUI() {
  $('compare').onclick=()=>{
    const next=!comparing;
    if(mode!=='reference')restore();setCompare(next);
  };
  $('splitRange').oninput=e=>$('split').style.setProperty('--split',e.target.value+'%');
  $('reset').onclick=restore;
  $('orbit').onclick=startOrbit;
  $('walk').onclick=()=>startWalk();
  $('tour').onclick=()=>startTour(mode==='tour'?currentT:0,mode!=='tour'||!playing);
  $('togglePlay').onclick=()=>{if(currentT>=1)routeAt(0);setPlayback(!playing);};
  $('tourRange').oninput=e=>{setPlayback(false);routeAt(Number(e.target.value)/1000);};
  $('full').onclick=async()=>{
    try {
      if(document.fullscreenElement) await document.exitFullscreen();
      else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
      else toast('当前浏览器不支持全屏，可横屏浏览');
    } catch {toast('当前窗口无法进入全屏');}
  };
  document.addEventListener('fullscreenchange',()=>{$('full').setAttribute('aria-label',document.fullscreenElement?'退出全屏':'全屏');sizeScene();});
  for(const [id,panel] of [['points','pointMenu'],['help','helpMenu']]) {
    $(id).onclick=()=>{
      const next=$(panel).hidden;closeMenus();$(panel).hidden=!next;$(id).setAttribute('aria-expanded',String(next));
    };
  }
  document.querySelectorAll('[data-point]').forEach(btn=>btn.onclick=()=>startWalk(btn.dataset.point));
  document.addEventListener('pointerdown',e=>{
    if(!e.target.closest('.flyout,#points,#help'))closeMenus();
  });
  // Capture lets the very first orbit gesture start the conventional orbit camera.
  canvas.addEventListener('pointerdown',e=>{
    if(!ready)return;
    if(mode==='reference'&&!comparing)startOrbit();
    if(mode==='walk'&&!document.pointerLockElement) {
      drag={id:e.pointerId,x:e.clientX,y:e.clientY};
      canvas.setPointerCapture(e.pointerId);
    }
    canvas.focus({preventScroll:true});
  },{capture:true});
  canvas.addEventListener('wheel',()=>{if(ready&&mode==='reference'&&!comparing)startOrbit();},{capture:true,passive:true});
  canvas.addEventListener('pointermove',e=>{
    if(mode==='walk' && drag?.id===e.pointerId && !document.pointerLockElement) {
      look(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY;
    }
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture']) canvas.addEventListener(event,()=>{drag=null;});
  canvas.addEventListener('dblclick',()=>{
    if(mode==='walk'&&!coarse&&!document.pointerLockElement&&canvas.requestPointerLock) {
      try {const request=canvas.requestPointerLock();request?.catch(()=>toast('可按住鼠标拖动转身'));} catch {toast('可按住鼠标拖动转身');}
    }
  });
  document.addEventListener('mousemove',e=>{if(document.pointerLockElement===canvas&&mode==='walk')look(e.movementX,e.movementY);});
  document.addEventListener('pointerlockchange',()=>{drag=null;keySet.clear();});
  for(const btn of document.querySelectorAll('[data-dir]')) {
    btn.addEventListener('pointerdown',e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);keySet.add(btn.dataset.dir);});
    for(const name of ['pointerup','pointercancel','lostpointercapture']) btn.addEventListener(name,()=>keySet.delete(btn.dataset.dir));
  }
  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||!ready)return;
    const key=e.key.toLowerCase();
    if(key==='escape'){closeMenus();keySet.clear();return;}
    if(e.target instanceof HTMLInputElement)return;
    if(key==='r'&&!e.repeat){restore();return;}
    if(mode==='tour' && key===' ' && (e.target===document.body||e.target===canvas)) {
      e.preventDefault();$('togglePlay').click();return;
    }
    if(mode==='walk'&&['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(key)) {
      e.preventDefault();keySet.add(key);
    }
  });
  document.addEventListener('keyup',e=>keySet.delete(e.key.toLowerCase()));
  window.addEventListener('blur',()=>{keySet.clear();drag=null;});
  document.addEventListener('visibilitychange',()=>{lastTime=0;keySet.clear();});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('loading').hidden=false;$('loadText').textContent='正在恢复三维显示';});
  canvas.addEventListener('webglcontextrestored',()=>{if(ready){renderer.shadowMap.needsUpdate=true;needRender=true;$('loading').hidden=true;}});
  new ResizeObserver(sizeScene).observe(stage);window.addEventListener('resize',sizeScene);
}
function exposeTools() {
  Object.assign(qa,{
    ready:true,
    reference:()=>{restore();return qa.info();},
    view:(position,target,fov=62)=>{
      switchUI('inspect');activeCamera=camera;camera.fov=fov;camera.near=.09;camera.far=3500;camera.updateProjectionMatrix();
      camera.position.fromArray(position);camera.up.set(0,1,0);camera.lookAt(new THREE.Vector3().fromArray(target));camera.updateMatrixWorld();render();return qa.info();
    },
    route:t=>{const s=startTour(t,false);render();return s;},
    nav:(x,z)=>nav.measure(x,z),
    testStep:(a,b)=>nav.testStep(a,b),
    routePoints:()=>route.vertices.map(v=>[v.x,v.z]),
    sampleRoute:t=>route.sample(t),
    render:()=>{render();},
    info:()=>({
      mode, position:activeCamera.position.toArray(), direction:activeCamera.getWorldDirection(new THREE.Vector3()).toArray(),
      fov:activeCamera.fov??null, aspect:activeCamera.aspect??4/3, near:activeCamera.near,far:activeCamera.far,
      calls:renderer.info.render.calls, triangles:renderer.info.render.triangles,routeLength:route.length,
      qualities:qualityEpoch,hallLOD:activeHallLOD,treeLOD:[...lastTreeCounts],bounds:nav.bounds, treeCount:layout.instances.length, viewport:[canvas.width,canvas.height]
    }),
    clean:val=>{document.body.classList.toggle('clean',Boolean(val));sizeScene();render();},
    capture:()=>{render();return canvas.toDataURL('image/png');},
    walk:(point='front')=>{startWalk(point,true);render();return qa.info();},
    orbit:()=>{startOrbit();render();return qa.info();}
  });
}
async function init() {
  wireUI();$('photo').src=assetURL('assets/reference.jpg');
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
  controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.115;controls.enablePan=false;
  controls.rotateSpeed=.7;controls.minDistance=34;controls.maxDistance=240;controls.maxPolarAngle=Math.PI*.479;
  controls.addEventListener('change',()=>{if(mode==='orbit')needRender=true;});
  controls.enabled=false;
  [comparison,layout]=await Promise.all([readJSON(paths.camera),readJSON(paths.layout)]);
  refCheck(comparison);
  referenceCamera=makeComparison(comparison);
  setupLights(comparison.lighting || {});
  nav=createNavigation(layout);route=makeRoute(nav);
  let loaded=0;const total=4+2*layout.variants.length;
  const counted=async path=>{const model=await readModel(path);$('loadProgress').textContent=++loaded+' / '+total;return model;};
  const [hall,hallFar,terraces,grounds,trees]=await Promise.all([
    counted('assets/hall.glb'),counted('assets/hall_lod1.glb'),counted('assets/terraces.glb'),counted('assets/grounds.glb'),
    Promise.all(layout.variants.map(v=>Promise.all([counted(v.lod0),counted(v.lod1)])))
  ]);
  hall.position.y+=4;hallFar.position.y+=4;hallFar.visible=false;
  hallLOD=cam=>{
    const distance=cam.position.distanceTo(new THREE.Vector3(0,13,0));
    const far=mode!=='reference' && distance>(hallFar.visible?86:100);
    if(far!==hallFar.visible){hall.visible=!far;hallFar.visible=far;activeHallLOD=far?1:0;renderer.shadowMap.needsUpdate=true;qualityEpoch++;}
  };
  for(const model of [grounds,terraces,hall,hallFar]){prep(model);scene.add(model);}
  treeLOD=createTrees(trees,layout.instances);
  renderer.shadowMap.needsUpdate=true;
  ready=true;restore();sizeScene();exposeTools();
  for(const id of ['compare','reset','orbit','walk','tour','points'])$(id).disabled=false;
  $('loading').hidden=true;
  if(new URLSearchParams(location.search).has('clean'))qa.clean(true);
  render();requestAnimationFrame(tick);
}
function refCheck(cfg) {
  if(!Array.isArray(cfg.position)||!Array.isArray(cfg.target))throw Error('参考相机文件缺少位置或目标点');
}
init().catch(err=>{
  console.error(err);qa.error=String(err);$('loading').hidden=false;$('loading').querySelector('.spinner').hidden=true;
  $('loadText').textContent='三维场景未能载入';
  $('loadProgress').textContent=location.protocol==='file:'?'请使用单文件版，或从本地 HTTP 服务打开本页。':String(err.message||err);
});
