/* Architecture, framed works, picking, first-person navigation and guided movement. */
class ExhibitionRoom {
  constructor(host, hooks) {
    this.host=host; this.hooks=hooks; this.keys=new Set(); this.joy={x:0,y:0};
    this.yaw=.20; this.pitch=.02; this.index=0; this.live=false; this.touring=false;
    this.disposable=[];this.frames=[];this.sceneToken=0;this.last=0;this.lastMap=0;
    this.tick=this.tick.bind(this);this.key=this.key.bind(this);
    try {this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'})}
    catch {this.renderer=new window.CanvasRoomRenderer();this.software=true}
    this.warm=false;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.08;
    this.host.prepend(this.renderer.domElement);this.cam=new THREE.PerspectiveCamera(62,1,.06,130);
    this.cam.rotation.order='YXZ';this.ray=new THREE.Raycaster();this.pointer=new THREE.Vector2();
    this.install();new ResizeObserver(()=>this.resize()).observe(host);
  }
  install(){
    const cv=this.renderer.domElement;
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.sleep();this.hooks.fail()});
    cv.addEventListener('webglcontextrestored',()=>{if(this.works?.length){this.load(this.works,this.style);this.hooks.restore()}});
    cv.addEventListener('pointerdown',e=>{if(e.button!==0||this.drag)return;cv.setPointerCapture(e.pointerId);this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,dist:0};});
    cv.addEventListener('pointermove',e=>{const d=this.drag;if(!d||e.pointerId!==d.id)return;
      const dx=e.clientX-d.x,dy=e.clientY-d.y;d.dist+=Math.abs(dx)+Math.abs(dy);d.x=e.clientX;d.y=e.clientY;
      if(d.dist>4){this.manual();this.yaw-=dx*.004;this.pitch=Math.max(-1.03,Math.min(1.03,this.pitch-dy*.0037));}});
    cv.addEventListener('pointerup',e=>{const d=this.drag;if(d?.id!==e.pointerId)return;this.drag=null;if(d.dist<8)this.pick(e)});
    cv.addEventListener('pointercancel',()=>{this.drag=null});cv.addEventListener('lostpointercapture',()=>{this.drag=null});
    window.addEventListener('keydown',this.key);window.addEventListener('keyup',e=>this.keys.delete(e.code));
    window.addEventListener('blur',()=>{this.keys.clear();this.joy={x:0,y:0};this.drag=null});
    document.addEventListener('visibilitychange',()=>{this.keys.clear();this.last=0});
    const j=document.getElementById('joy'),stick=j.querySelector('i');let id=null;
    const update=e=>{let b=j.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,l=Math.max(22,Math.hypot(dx,dy));this.joy={x:dx/l,y:dy/l};stick.style.transform='translate('+22*this.joy.x+'px,'+22*this.joy.y+'px)';this.manual()};
    j.onpointerdown=e=>{id=e.pointerId;j.setPointerCapture(id);update(e)};j.onpointermove=e=>{if(e.pointerId===id)update(e)};
    const reset=()=>{id=null;this.joy={x:0,y:0};stick.style.transform='none'};j.onpointerup=reset;j.onpointercancel=reset;j.onlostpointercapture=reset;
  }
  key(e){
    if(!this.live||this.hooks.blocked()||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
    const moves=['KeyW','KeyS','KeyA','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','ShiftLeft','ShiftRight'];
    if(moves.includes(e.code)){e.preventDefault();this.manual();this.keys.add(e.code)}
  }
  resize(){let w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;this.renderer.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();}
  drop(){this.sceneToken++;this.slide=null;this.frames=[];this.shell?.dispose();this.shell=null;for(const a of this.disposable)a.dispose();this.disposable=[];this.scene?.clear();this.renderer.renderLists.dispose()}
  keep(obj){this.disposable.push(obj);return obj}
  labelTexture(work){
    const c=document.createElement('canvas');c.width=768;c.height=112;let g=c.getContext('2d');g.fillStyle='#e8e4d5';g.fillRect(0,0,768,112);
    g.fillStyle='#273a30';g.font='600 32px ArchiveSerif,"Microsoft YaHei","Noto Sans CJK SC",sans-serif';g.fillText(work.name,26,48,645);
    g.fillStyle='#526158';g.font='20px ArchiveSerif,sans-serif';g.fillText(work.city+'   /   '+work.kind,27,83);
    g.fillStyle='#65735d';g.textAlign='right';g.font='18px monospace';g.fillText('LA '+String(work.id).padStart(3,'0'),744,81);
    const t=this.keep(new THREE.CanvasTexture(c));t.colorSpace=THREE.SRGBColorSpace;return t;
  }
  load(works,style){
    this.drop();this.works=works;this.style=style;this.index=0;this.touring=false;this.timer=0;
    this.scene=new THREE.Scene();this.scene.background=new THREE.Color('#637061');
    this.length=4.9+Math.ceil(works.length/2)*5.05;this.scene.fog=new THREE.FogExp2('#a0a18c',.006);
    this.slots=works.map((_,i)=>({x:i%2?6.84:-6.84,y:2.46,z:-2.7-Math.floor(i/2)*5.05,side:i%2?'right':'left'}));
    this.renderer.sceneData={slots:this.slots,works,length:this.length,asset:this.hooks.asset};
    this.shell=window.buildGalleryShell(THREE,this.scene,{length:this.length,slots:this.slots,accent:style.accent});
    const plane=this.keep(new THREE.PlaneGeometry(1,1)),box=this.keep(new THREE.BoxGeometry(1,1,1));
    const wood=this.keep(new THREE.MeshStandardMaterial({color:0x3a3129,roughness:.54,metalness:.16}));
    const brass=this.keep(new THREE.MeshStandardMaterial({color:0xae9460,roughness:.41,metalness:.52}));
    const matte=this.keep(new THREE.MeshStandardMaterial({color:0xe5e0d1,roughness:.86}));
    const slots=this.slots,token=this.sceneToken,loader=new THREE.TextureLoader(),render=this.renderer;
    const framed=(parent,material,w,h,l,z,y=0)=>{let mesh=new THREE.Mesh(box,material);mesh.scale.set(w,h,l);mesh.position.set(0,y,z);parent.add(mesh)};
    works.forEach((work,i)=>{
      const slot=slots[i],unit=new THREE.Group();unit.position.set(slot.x,slot.y,slot.z);unit.rotation.y=i%2?-Math.PI/2:Math.PI/2;this.scene.add(unit);
      framed(unit,wood,3.84,2.96,.09,-.05);framed(unit,brass,3.80,2.92,.030,.006);framed(unit,matte,3.76,2.88,.027,.025);
      const placardMat=this.keep(new THREE.MeshBasicMaterial({map:this.labelTexture(work),toneMapped:false}));
      const placard=new THREE.Mesh(plane,placardMat);placard.scale.set(2.09,.30,1);placard.position.set(-.62,-1.7,.02);unit.add(placard);
      const m=this.keep(new THREE.MeshBasicMaterial({color:0xe4dece,toneMapped:false}));let mesh=new THREE.Mesh(plane,m);
      mesh.position.z=.052;mesh.scale.set(3.55,2.6625,1);unit.add(mesh);mesh.userData.roomIndex=i;this.frames.push(mesh);
      loader.load(this.hooks.asset('art',work.id),t=>{if(token!==this.sceneToken){t.dispose();return}this.keep(t);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(6,render.capabilities.getMaxAnisotropy());m.map=t;m.color.set(0xffffff);m.needsUpdate=true},undefined,()=>{if(token===this.sceneToken)this.hooks.textureFail?.(work.id)});
    });
    this.cam.position.set(.48,1.72,2.85);this.yaw=.32;this.pitch=.035;this.cam.rotation.set(this.pitch,this.yaw,0,'YXZ');
    this.keys.clear();this.joy={x:0,y:0};this.hooks.active(0);this.hooks.tour(false);this.hooks.mapBuild(this.slots,this.length);this.setLighting(this.warm);this.wake();
  }
  setLighting(warm){
    this.warm=warm;this.renderer.lightMode=warm?'warm':'day';this.renderer.toneMappingExposure=warm?.83:1.08;
    this.shell?.root.traverse(o=>{if(o.isHemisphereLight){o.color.set(warm?'#ffcf94':'#fff0d2');o.groundColor.set(warm?'#8b7456':'#999d8a');o.intensity=warm?.78:1.28}
      if(o.isDirectionalLight){if(!o.userData.dayColor)o.userData.dayColor=o.color.clone();if(warm)o.color.set('#ffca8e');else o.color.copy(o.userData.dayColor)}});
    this.hooks.light?.(warm);
  }
  pick(e){if(this.hooks.blocked())return;const rect=this.renderer.domElement.getBoundingClientRect();
    this.pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);this.ray.setFromCamera(this.pointer,this.cam);
    const hit=this.ray.intersectObjects(this.frames,false)[0];if(hit){this.index=hit.object.userData.roomIndex;this.hooks.active(this.index);this.stopTour();this.hooks.read(this.index)}}
  manual(){this.slide=null;this.stopTour()}
  stopTour(){if(this.touring){this.touring=false;this.hooks.tour(false)}}
  setTour(){if(this.touring){this.stopTour();return}this.touring=true;this.hooks.tour(true);this.go(this.index,true)}
  go(i,fromTour=false){
    if(!this.works?.length)return;if(!fromTour)this.stopTour();this.keys.clear();let n=this.works.length;i=(i+n)%n;this.index=i;this.hooks.active(i);
    const t=this.slots[i],sign=t.x>0?1:-1,small=this.cam.aspect<.85;
    const roomDistance=small?Math.min(10.1,2.3/Math.max(.23,Math.tan(THREE.MathUtils.degToRad(this.cam.fov/2))*this.cam.aspect)):4.52;
    let end=new THREE.Vector3(t.x-sign*roomDistance,1.8,t.z+.48);
    const yaw=Math.atan2(-(t.x-end.x),-(t.z-end.z)),pitch=Math.atan2(t.y-end.y,Math.hypot(t.x-end.x,t.z-end.z));
    const dy=Math.atan2(Math.sin(yaw-this.yaw),Math.cos(yaw-this.yaw));
    const dist=this.cam.position.distanceTo(end),duration=matchMedia('(prefers-reduced-motion:reduce)').matches?.02:Math.min(1.4,.55+dist*.043);
    this.slide={from:this.cam.position.clone(),to:end,fromY:this.yaw,dy,fromP:this.pitch,toP:pitch,t:0,duration};this.timer=0;
  }
  moveOK(x,z){if(Math.abs(x)>6.26||z>3.35||z< -this.length+1.05)return false;
    for(const b of [...(this.shell?.benches??[]),this.shell?.end].filter(Boolean)){if(Math.abs(x-b.x)<b.halfX+.20&&Math.abs(z-b.z)<b.halfZ+.20)return false}return true}
  wake(){if(!this.scene)return;this.resize();if(this.live)return;this.live=true;this.last=0;this.frame=requestAnimationFrame(this.tick)}
  sleep(){this.live=false;this.keys.clear();this.drag=null;this.joy={x:0,y:0};this.stopTour();cancelAnimationFrame(this.frame)}
  tick(now){
    if(!this.live)return;this.frame=requestAnimationFrame(this.tick);const dt=this.last?Math.min(.06,(now-this.last)/1000):0;this.last=now;
    if(this.hooks.blocked()||document.hidden){this.keys.clear();return}
    if(this.slide){let s=this.slide;s.t+=dt;let t=Math.min(1,s.t/s.duration),u=t*t*(3-2*t);this.cam.position.lerpVectors(s.from,s.to,u);this.yaw=s.fromY+s.dy*u;this.pitch=s.fromP+(s.toP-s.fromP)*u;if(t===1)this.slide=null}
    else if(this.touring){this.timer+=dt;if(this.timer>6.8){if(this.index+1>=this.works.length){this.stopTour();this.hooks.finish()}else this.go(this.index+1,true)}}
    else{
      const k=this.keys,get=(a,b)=>+(k.has(a)||k.has(b));let f=get('KeyW','ArrowUp')-get('KeyS','ArrowDown')-this.joy.y,r=get('KeyD','ArrowRight')-get('KeyA','ArrowLeft')+this.joy.x;
      if(f||r){const scale=(k.has('ShiftLeft')||k.has('ShiftRight')?5.7:3.2)*dt/Math.max(1,Math.hypot(f,r));
        let x=this.cam.position.x+(-Math.sin(this.yaw)*f+Math.cos(this.yaw)*r)*scale,z=this.cam.position.z+(-Math.cos(this.yaw)*f-Math.sin(this.yaw)*r)*scale;
        if(this.moveOK(x,this.cam.position.z))this.cam.position.x=x;if(this.moveOK(this.cam.position.x,z))this.cam.position.z=z;
      }
      if((f||r||this.drag)&&now-this.lastMap>165){let head=new THREE.Vector3(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),best=Infinity,pick=this.index;
        this.slots.forEach((s,i)=>{let v=new THREE.Vector3(s.x-this.cam.position.x,0,s.z-this.cam.position.z),dist=v.length(),angle=1-head.dot(v.normalize());let sc=dist+angle*6.5;if(sc<best){best=sc;pick=i}});
        if(pick!==this.index){this.index=pick;this.hooks.active(pick)}
      }
    }
    this.cam.rotation.set(this.pitch,this.yaw,0,'YXZ');if(now-this.lastMap>165){this.hooks.mapMove(this.cam.position,this.yaw,this.index);this.lastMap=now}
    this.renderer.render(this.scene,this.cam);
  }
}
window.ExhibitionRoom=ExhibitionRoom;
