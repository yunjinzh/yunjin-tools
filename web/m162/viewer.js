(function(){
const palette={ivory:'#e3e4d7',clay:'#cd9580',slate:'#88acb1'};
class ReliefView{
  constructor(host){
    this.host=host;this.color='ivory';this.az=-.84;this.el=.66;this.zoom=1;this.wire=false;this.drag=null;this.pointers=new Map();
    try{
      const T=THREE;
      this.r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
      this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFSoftShadowMap;
      this.r.setClearColor(0,0);this.r.outputColorSpace=T.SRGBColorSpace;this.r.toneMapping=T.ACESFilmicToneMapping;this.r.toneMappingExposure=1.13;
      this.scene=new T.Scene();this.camera=new T.OrthographicCamera(-1,1,1,-1,.1,3000);this.camera.up.set(0,0,1);
      this.scene.add(new T.HemisphereLight(0xf4f4e7,0x63767a,1.6));
      const key=this.sun=new T.DirectionalLight(0xfff7e9,3.15);key.position.set(-110,-155,240);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-165,right:165,top:165,bottom:-165,near:1,far:700});key.shadow.bias=-.00015;key.shadow.normalBias=.075;key.shadow.radius=3;this.scene.add(key);this.scene.add(key.target);
      const back=new T.DirectionalLight(0x9fc6d7,.56);back.position.set(110,140,100);this.scene.add(back);
      this.floor=new T.Mesh(new T.PlaneGeometry(4000,4000),new T.ShadowMaterial({opacity:.46}));this.floor.position.z=-.1;this.floor.receiveShadow=true;this.scene.add(this.floor);
      this.grid=new T.GridHelper(2200,150,0x5a7680,0x62818b);this.grid.rotation.x=Math.PI/2;this.grid.position.z=-.17;this.grid.material.transparent=true;this.grid.material.opacity=.19;this.scene.add(this.grid);
      this.material=new T.MeshStandardMaterial({color:palette.ivory,roughness:.86,metalness:.02,flatShading:true,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
      this.linesMaterial=new T.LineBasicMaterial({color:0x263b3e,transparent:true,opacity:.22});
      this.host.appendChild(this.r.domElement);
    }catch(e){
      this.r=null;this.fallback=document.createElement('canvas');this.host.replaceChildren(this.fallback);this.ctx=this.fallback.getContext('2d');
    }
    const h=host;
    h.addEventListener('pointerdown',e=>{if(e.button!==0)return;this.pointers.set(e.pointerId,[e.clientX,e.clientY]);h.setPointerCapture(e.pointerId);});
    h.addEventListener('pointermove',e=>{
      const old=this.pointers.get(e.pointerId);if(!old)return;
      const point=[e.clientX,e.clientY];this.pointers.set(e.pointerId,point);
      if(this.pointers.size===2){const other=[...this.pointers].find(([id])=>id!==e.pointerId)[1];const a=Math.hypot(old[0]-other[0],old[1]-other[1]),b=Math.hypot(point[0]-other[0],point[1]-other[1]);if(a>1)this.zoom=Math.max(.55,Math.min(3.5,this.zoom*b/a));}
      else{this.az-=(point[0]-old[0])*.008;this.el=Math.max(.15,Math.min(1.48,this.el+(point[1]-old[1])*.007));}
      this.render();
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture'])h.addEventListener(name,e=>{if(this.pointers.delete(e.pointerId))this.render();});
    h.addEventListener('wheel',e=>{e.preventDefault();this.zoom=Math.max(.55,Math.min(3.5,this.zoom*Math.exp(-e.deltaY*.0012)));this.render();},{passive:false});
    h.addEventListener('keydown',e=>{const k=e.key;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(k))return;e.preventDefault();if(k==='Home')return this.reset();if(k==='ArrowLeft')this.az-=.12;if(k==='ArrowRight')this.az+=.12;if(k==='ArrowUp')this.el=Math.min(1.48,this.el+.09);if(k==='ArrowDown')this.el=Math.max(.15,this.el-.09);if(k==='-'||k==='+'||k==='=')this.zoom=Math.max(.55,Math.min(3.5,this.zoom*(k==='-'?.9:1.1)));this.render();});
    new ResizeObserver(()=>this.render()).observe(h);
  }
  reset(){this.az=-.84;this.el=.66;this.zoom=1;this.render();}
  setColor(color){this.color=color;if(this.material)this.material.color.set(palette[color]);this.render();}
  setWire(){this.wire=!this.wire;if(this.material){this.material.wireframe=this.wire;this.lines.visible=!this.wire;this.material.color.set(this.wire?'#8de8cd':palette[this.color]);}this.render();return this.wire;}
  setModel(model){
    this.model=model;
    if(this.r){
      const T=THREE;
      if(this.mesh){this.scene.remove(this.mesh,this.lines);this.mesh.geometry.dispose();this.lines.geometry.dispose();}
      const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(model.vertices,3));geo.setIndex(new T.BufferAttribute(model.indices,1));geo.computeVertexNormals();geo.computeBoundingBox();
      this.mesh=new T.Mesh(geo,this.material);
      this.mesh.castShadow=this.mesh.receiveShadow=true;const {dx,dy}=model.stats;this.mesh.position.set(-dx/2,-dy/2,0);this.scene.add(this.mesh);
      this.lines=new T.LineSegments(new T.EdgesGeometry(geo,42),this.linesMaterial);this.lines.position.copy(this.mesh.position);this.lines.visible=!this.wire;this.scene.add(this.lines);
      const maxDim=Math.max(dx,dy,model.stats.dz),light=this.sun;
      light.position.set(-maxDim*.85,-maxDim*1.05,maxDim*1.85);light.shadow.camera.left=light.shadow.camera.bottom=-maxDim*1.2;light.shadow.camera.right=light.shadow.camera.top=maxDim*1.2;light.shadow.camera.far=maxDim*6;light.shadow.camera.updateProjectionMatrix();
    }
    this.render();
  }
  render(){
    if(this.queued)return;this.queued=true;requestAnimationFrame(()=>{this.queued=false;this.draw();});
  }
  draw(){
    const w=this.host.clientWidth,h=this.host.clientHeight;if(w<2||h<2||!this.model)return;
    const {dx,dy,dz}=this.model.stats,asp=w/h;
    // Frame the complete model while reserving room for the two small viewport toolbars.
    const span=Math.max(Math.hypot(dx,dy)/(asp*.85), (Math.hypot(dx,dy)*.60+dz*.78)/.81)/this.zoom;
    const aimZ=dz*.31+span*.025, ca=Math.cos(this.az),sa=Math.sin(this.az),ce=Math.cos(this.el),se=Math.sin(this.el);
    if(this.r){const d=Math.max(900,span*2.5,dz*3);const c=this.camera;Object.assign(c,{far:d*3,left:-span*asp/2,right:span*asp/2,top:span/2,bottom:-span/2});c.position.set(d*ca*ce,d*sa*ce,aimZ+d*se);c.lookAt(0,0,aimZ);c.updateProjectionMatrix();this.r.setSize(w,h,false);this.r.render(this.scene,c);return;}
    if(!this.wire){TerraSoftware.draw(this.ctx,this.model,w,h,h/span,aimZ,ca,sa,ce,se,palette[this.color],this.pointers.size>0);return;}
    // Orthographic software preview keeps the very same export triangles usable without WebGL.
    const ctx=this.ctx,canvas=this.fallback;canvas.width=w;canvas.height=h;ctx.clearRect(0,0,w,h);const sc=h/span;
    const pr=(x,y,z)=>[w/2+(-sa*x+ca*y)*sc,h/2+(se*(ca*x+sa*y)-ce*(z-aimZ))*sc,ce*(ca*x+sa*y)+se*z];
    ctx.strokeStyle='#37474c';ctx.lineWidth=.55;
    const line=(a,b)=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();};
    const extent=Math.max(dx,dy)*3;
    for(let v=-extent;v<=extent;v+=Math.max(dx,dy)/12){line(pr(v,-extent,0),pr(v,extent,0));line(pr(-extent,v,0),pr(extent,v,0));}
    const {vertices:v,indices:t}=this.model,p=[],faces=[];
    for(let i=0;i<v.length;i+=3)p.push(pr(v[i]-dx/2,v[i+1]-dy/2,v[i+2]));
    const base=palette[this.color].slice(1).match(/../g).map(x=>parseInt(x,16)),colors=Array.from({length:128},(_,i)=>'rgb('+base.map(n=>Math.min(255,Math.round(n*i/105))).join(',')+')');
    for(let i=0;i<t.length;i+=3){const a=t[i],b=t[i+1],c=t[i+2],A=p[a],B=p[b],C=p[c];if((B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])>=0)continue;
      const q=a*3,r=b*3,s=c*3,ux=v[r]-v[q],uy=v[r+1]-v[q+1],uz=v[r+2]-v[q+2],vx=v[s]-v[q],vy=v[s+1]-v[q+1],vz=v[s+2]-v[q+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const lit=(-.47*nx-.4*ny+.79*nz)/(Math.hypot(nx,ny,nz)||1);faces.push([A[2]+B[2]+C[2],a,b,c,Math.max(30,Math.min(124,Math.round(78+36*lit)))]);}
    faces.sort((a,b)=>a[0]-b[0]);ctx.lineWidth=.56;
    for(const [,a,b,c,shade]of faces){ctx.beginPath();ctx.moveTo(p[a][0],p[a][1]);ctx.lineTo(p[b][0],p[b][1]);ctx.lineTo(p[c][0],p[c][1]);ctx.closePath();ctx.fillStyle=ctx.strokeStyle=colors[shade];if(!this.wire)ctx.fill();ctx.strokeStyle=this.wire?'#7fcab5':colors[shade];ctx.stroke();}
  }
}
window.ReliefView=ReliefView;window.terraPalette=palette;
})();
