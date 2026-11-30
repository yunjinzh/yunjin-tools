/* A perspective Canvas 2D renderer for first-person gallery visits on GPU-limited machines.
 * Uses the ExhibitionRoom camera, original frame textures and the displayed work order. */
(function () {
  'use strict';
  const front=4.18, height=5.55, NEAR=.085;
  function makeCanvas(w,h,draw) {
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    draw(canvas.getContext('2d'),w,h);return canvas;
  }
  function randomGenerator(seed){
    return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  }
  function noise(g,w,h,count,strength,seed=91){
    const rand=randomGenerator(seed);
    for(let i=0;i<count;i++){
      g.fillStyle=rand()>.54?'rgba(255,255,235,'+strength+')':'rgba(43,37,25,'+strength+')';
      g.fillRect(rand()*w,rand()*h,.4+rand()*1.5,.5+rand()*.8);
    }
  }
  function wallSurface(){
    return makeCanvas(480,528,(g,w,h)=>{
      const wash=g.createLinearGradient(0,0,0,h);
      [[0,'#50574c'],[.055,'#777c6c'],[.19,'#b5b39b'],[.36,'#c5bda3'],[.69,'#b2aa92'],[1,'#908c79']].forEach(p=>wash.addColorStop(...p));
      g.fillStyle=wash;g.fillRect(0,0,w,h);
      const pool=g.createRadialGradient(w*.50,h*.48,8,w*.50,h*.48,w*.54);
      pool.addColorStop(0,'rgba(255,232,179,.28)');pool.addColorStop(.72,'rgba(255,234,187,.09)');pool.addColorStop(1,'rgba(255,238,201,0)');
      g.fillStyle=pool;g.fillRect(0,0,w,h);
      // Fine-grained limestone with a hand-floated lime finish and an inset clerestory.
      noise(g,w,h,36000,.075);
      const rand=randomGenerator(771);
      g.lineWidth=.65;g.strokeStyle='rgba(100,91,76,.15)';
      for(let i=0;i<260;i++){let x=rand()*w,y=rand()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+18*rand(),y+rand());g.stroke();}
      g.fillStyle='rgba(71,71,59,.20)';g.fillRect(0,0,1.5,h);
      g.fillStyle='rgba(253,244,209,.28)';g.fillRect(1.5,0,1.3,h);
      let win=g.createLinearGradient(0,20,0,82);win.addColorStop(0,'#b8c7c3');win.addColorStop(.55,'#d9dfcc');win.addColorStop(1,'#ece5c5');
      g.fillStyle='#424c43';g.fillRect(0,27,w,70);g.fillStyle=win;g.fillRect(0,32,w,55);
      for(let j=0;j<4;j++){g.fillStyle='#656b57';g.fillRect(Math.round(j*w/4),31,4,58);}
      g.fillStyle='#5b4f3f';g.fillRect(0,91,w,13);g.fillStyle='#a5956d';g.fillRect(0,103,w,2);
      g.fillStyle='#847c68';g.fillRect(0,h-28,w,28);g.fillStyle='#d1b98b';g.fillRect(0,h-30,w,2);
    });
  }
  function rearSurface(){
    return makeCanvas(1120,446,(g,w,h)=>{
      let back=g.createLinearGradient(0,0,0,h);back.addColorStop(0,'#35463d');back.addColorStop(.5,'#526052');back.addColorStop(1,'#414b3e');
      g.fillStyle=back;g.fillRect(0,0,w,h);noise(g,w,h,54000,.095);
      for(const s of [-1,1])for(let i=0;i<9;i++){
        const x=w/2+s*(237+i*30.3),t=g.createLinearGradient(x,0,x+9,0);
        t.addColorStop(0,'#4b4234');t.addColorStop(.28,'#967553');t.addColorStop(.65,'#715539');t.addColorStop(1,'#544433');g.fillStyle=t;g.fillRect(x,5,8,h-7);
      }
      const cx=w*.5,cy=h*.452,r=157;
      g.save();g.beginPath();g.arc(cx,cy,r+5,0,2*Math.PI);g.fillStyle='#a5936f';g.fill();
      g.beginPath();g.arc(cx,cy,r,0,2*Math.PI);g.clip();
      const sky=g.createLinearGradient(0,cy-r,0,cy+r);sky.addColorStop(0,'#97aaa9');sky.addColorStop(.4,'#e0d6b7');sky.addColorStop(.68,'#ecd4a9');sky.addColorStop(1,'#b5bba2');g.fillStyle=sky;g.fillRect(cx-r,cy-r,2*r,2*r);
      const sun=g.createRadialGradient(cx-r*.28,cy-r*.12,0,cx-r*.28,cy-r*.12,r*.91);
      sun.addColorStop(0,'rgba(255,236,187,.86)');sun.addColorStop(1,'rgba(255,222,167,0)');g.fillStyle=sun;g.fillRect(cx-r,cy-r,2*r,2*r);
      ['#c5bda0','#afb19b','#95a38e','#7d927d','#698273'].forEach((color,i)=>{
        g.fillStyle=color;g.beginPath();g.moveTo(cx-r-2,cy+r+4);
        for(let x=-r-3;x<=r+3;x+=2)g.lineTo(cx+x,cy+r*(.12+i*.15)+13*Math.sin(x/46+i*.95)+8*Math.sin(x/23-i*.57)+3*Math.cos(x/9+i));
        g.lineTo(cx+r+2,cy+r+4);g.fill();
      });g.restore();
    });
  }
  function floorSurface(){
    return makeCanvas(160,160,(g,w,h)=>{
      g.fillStyle='#afa58e';g.fillRect(0,0,w,h);noise(g,w,h,10500,.13,998);
      const rand=randomGenerator(57);
      for(let i=0;i<520;i++){g.fillStyle=i%3?'rgba(87,85,70,.15)':'rgba(246,238,206,.30)';g.beginPath();const x=rand()*w,y=rand()*h;g.moveTo(x,y);g.lineTo(x+1+rand()*2,y+rand());g.lineTo(x+rand(),y+1+rand());g.fill();}
    });
  }
  function panelWorld(s,x,z,y,w,h,zShift=0) {
    // s is +1 on the left wall; local +U points towards -Z on that wall.
    return [[x,y+h/2,z+s*w/2+zShift],[x,y+h/2,z-s*w/2+zShift],
      [x,y-h/2,z-s*w/2+zShift],[x,y-h/2,z+s*w/2+zShift]];
  }
  function quadFloor(x,z,w,d,y=0){return [[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]];}
  // Clip in eye coordinates, interpolating the unprojected texture attributes.
  function clipNear(vertices){
    const result=[];let a=vertices[vertices.length-1];
    for(const b of vertices){
      if((a[2]>=NEAR)!==(b[2]>=NEAR)){
        const f=(NEAR-a[2])/(b[2]-a[2]);
        result.push([a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),NEAR,a[3]+f*(b[3]-a[3]),a[4]+f*(b[4]-a[4])]);
      }
      if(b[2]>=NEAR)result.push(b);a=b;
    }return result;
  }
  function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,0,0];}
  class CanvasRoomRenderer{
    constructor(){
      this.domElement=document.createElement('canvas');
      this.ctx=this.domElement.getContext('2d',{alpha:false});
      if(!this.ctx)throw new Error('This browser does not expose a drawing surface');
      this.pixelRatio=1;this.width=1;this.height=1;this.dirty=true;this.lastTime=-1e8;
      this.floorTile=floorSurface();this.wall=wallSurface();this.rear=rearSurface();
      this.shadow=makeCanvas(144,144,(g,w,h)=>{
        const a=g.createRadialGradient(w*.5,h*.5,3,w*.5,h*.5,w*.5);
        a.addColorStop(0,'rgba(35,34,27,.42)');a.addColorStop(.56,'rgba(38,34,26,.24)');a.addColorStop(1,'rgba(35,31,23,0)');g.fillStyle=a;g.fillRect(0,0,w,h);
      });
      this.capabilities={getMaxAnisotropy:()=>1};
      this.renderLists={dispose:()=>{this.data=null;this.scene=null;this.list=[];this.dirty=true;}};
    }
    setPixelRatio(value){this.pixelRatio=Math.min(1.25,Math.max(1,value||1));}
    setSize(w,h,css=true){
      this.width=w;this.height=h;
      const r=Math.min(this.pixelRatio,1500/w,1050/h);
      this.domElement.width=Math.max(1,Math.round(w*r));this.domElement.height=Math.max(1,Math.round(h*r));
      if(css){this.domElement.style.width=w+'px';this.domElement.style.height=h+'px';}
      this.dirty=true;
    }
    dispose(){this.renderLists.dispose();this.sceneData=null;this.assets=null;}
    build(scene,data){
      this.scene=scene;this.data=data;this.dirty=true;this.lastMatrix='';
      const l=data.length,b=-l,depth=front-b,mid=(front+b)/2;
      this.shell=[];this.wallPanels=[];this.ceiling=[];this.floorDetails=[];this.objects=[];this.list=[];
      const solid=(list,points,color,line)=>list.push({p:points,color,line});
      const tex=(list,points,img)=>list.push({p:points,img});
      const floor=(x,z,w,d,color,y=0)=>solid(this.floorDetails,quadFloor(x,z,w,d,y),color);
      // The six interior planes fill the view first. Subsequent items are all inside them.
      solid(this.shell,quadFloor(0,mid,14,depth),'#aba28b');
      solid(this.shell,quadFloor(0,mid,14,depth,height),'#585b4d');
      solid(this.shell,[[-7,height,front],[7,height,front],[7,0,front],[-7,0,front]],'#b7b19a');
      tex(this.wallPanels,[[-7,height,b],[7,height,b],[7,0,b],[-7,0,b]],this.rear);
      const first=.25;
      const panelEdges=[front];
      for(let z=first;z>b;z-=5.05)panelEdges.push(z);
      panelEdges.push(b);
      for(const x of [-7,7]){
        const s=x<0?1:-1;
        for(let i=0;i+1<panelEdges.length;i++){
          const a=panelEdges[i],e=panelEdges[i+1];
          tex(this.wallPanels,panelWorld(s,x,(a+e)/2,height/2,a-e,height),this.wall);
        }
      }
      for(let x=-6;x<7;x+=1.5)floor(x,mid,.014,depth,'rgba(78,76,62,.38)',.002);
      for(let i=0;i<10;i++)for(let z=b+(i%2)*1.13+.54;z<front;z+=2.26)floor(-6.75+i*1.5,z,1.49,.012,'rgba(72,73,59,.32)',.002);
      for(const x of [-5.83,5.83])floor(x,mid,.028,depth,'#978565',.002);
      for(let z=1;z>b+2;z-=7.88)for(let j=0;j<5;j++){
        let x=-5.1+j*1.57;solid(this.floorDetails,[[x,.012,z-2.55],[x+1.26,.012,z-2.55],[x+3.54,.012,z+1.85],[x+2.29,.012,z+1.85]],'rgba(255,225,158,.15)');
      }
      for(const s of [-1,1]){
        solid(this.ceiling,quadFloor(s*2.69,mid,.94,depth,height-.018),'#dde1d1');
        solid(this.ceiling,quadFloor(s*5,mid,.075,depth,height-.39),'#665a44');
      }
      for(let z=front-.4;z>b;z-=.53){
        for(const [x,w] of [[-5.08,3.76],[0,4.23],[5.08,3.76]]){
          const z0=z-.044,z1=z+.044,x0=x-w/2,x1=x+w/2;
          solid(this.ceiling,[[x0,height-.025,z1],[x1,height-.025,z1],[x1,height-.25,z1],[x0,height-.25,z1]],'#795d42');
          solid(this.ceiling,[[x0,height-.025,z0],[x1,height-.025,z0],[x1,height-.25,z0],[x0,height-.25,z0]],'#68543d');
          solid(this.ceiling,quadFloor(x,z,w,.088,height-.25),'#998062');
        }
      }
      for(let z=front-.81;z>b;z-=3.93)for(const s of [-1,1])solid(this.ceiling,quadFloor(s*2.69,z,.94,.045,height-.05),'#797c69');
      const frameMeshes=new Map();
      scene.traverse(o=>{if(o.isMesh&&Number.isInteger(o.userData.roomIndex))frameMeshes.set(o.userData.roomIndex,o);});
      data.works.forEach((work,i)=>{
        const slot=data.slots[i];if(!slot)return;
        const s=slot.x<0?1:-1;
        const frame={work,slot,s,mesh:frameMeshes.get(i),img:null,plate:null,requested:false,fallback:null,token:data};
        if(frame.mesh?.parent){
          const label=frame.mesh.parent.children.find(c=>c!==frame.mesh&&c.material?.map?.isCanvasTexture);
          frame.plate=label?.material.map.image;
        }
        this.list.push(frame);
        for(const dz of [-.76,.76]){
          const lx=-s*5.0,lz=slot.z+dz;
          this.box(lx,5.0,lz,.040,.31,.040,['#5d5844','#827960','#a4916f']);
          this.box(lx-s*.04,4.79,lz,.22,.14,.16,['#4c4e41','#595848','#686458']);
          this.obj(quadFloor(lx-s*.045,lz,.145,.119,4.712),'#ffe9b4');
        }
      });
      this.benchFaces=[];
      for(let z=-4;z>b+4.65;z-=10.2){
        tex(this.floorDetails,quadFloor(1.62,z,1.69,3.69,.017),this.shadow);
        this.box(1.62,.16,z-.82,.47,.32,.10,['#514d3d','#6b6048','#8c8063']);
        this.box(1.62,.16,z+.82,.47,.32,.10,['#514d3d','#6b6048','#8c8063']);
        this.box(1.62,.392,z,.70,.13,2.38,['#74583c','#8a6a49','#a3855e']);
        this.box(1.62,.49,z,.67,.066,2.34,['#5f604a','#74725a','#89866b']);
      }
      const end=b+2.25;
      tex(this.floorDetails,quadFloor(0,end,5.85,2.9,.015),this.shadow);
      this.box(0,.08,end,3.86,.16,1.65,['#4a4b40','#696451','#777364']);
      this.box(0,.43,end,4.1,.58,1.80,['#aa9f84','#c1b497','#d2c5a8']);
      this.box(0,.74,end,4.14,.04,1.83,['#8c714c','#b5986d','#c5ac80']);
      const ring=(n,k,y)=>{
        const u=(n+.25)/17,t=Math.pow(Math.max(.001,1-u),.69),a=2*Math.PI*k/37;
        const shore=1+.16*Math.cos(3*a+.4+n*.060)+.07*Math.sin(5*a-.8)+.03*Math.sin(9*a);
        return [1.74*t*shore*Math.cos(a)+.43*u-.11,y,.73*t*shore*Math.sin(a)-.17*u+end];
      };
      for(let n=0;n<17;n++){
        const y=.773+n*.076,up=y+.063,top=[];
        for(let i=0;i<37;i++){const j=(i+1)%37;let c=Math.round(123+19*Math.cos(i*2*Math.PI/37-.54));this.obj([ring(n,i,y),ring(n,j,y),ring(n,j,up),ring(n,i,up)],'rgb('+(c+34)+','+(c+11)+','+(c-28)+')');top.push(ring(n,i,up));}
        let light=Math.round(174+5*Math.sin(n*.85));this.obj(top,'rgb('+(light+25)+','+(light+8)+','+(light-27)+')');
      }
    }
    obj(p,color){const c=[0,0,0];for(const a of p)for(let j=0;j<3;j++)c[j]+=a[j]/p.length;this.objects.push({p,color,c});}
    box(x,y,z,w,h,d,m){
      const a=x-w/2,e=x+w/2,b=y-h/2,f=y+h/2,c=z-d/2,k=z+d/2;
      this.obj([[a,b,c],[e,b,c],[e,f,c],[a,f,c]],m[0]);
      this.obj([[a,b,k],[e,b,k],[e,f,k],[a,f,k]],m[1]);
      this.obj([[a,b,c],[a,b,k],[a,f,k],[a,f,c]],m[1]);
      this.obj([[e,b,c],[e,b,k],[e,f,k],[e,f,c]],m[0]);
      this.obj([[a,f,c],[e,f,c],[e,f,k],[a,f,k]],m[2]);
    }
    frameAssets(){
      let changed=false;
      for(const f of this.list){
        const img=f.mesh?.material?.map?.image||f.fallback;
        if(img&&img!==f.img&&(img.complete!==false)&&(img.naturalWidth||img.width)){f.img=img;changed=true;}
        // The main engine already loads every mapped work. Only start our own image request
        // when a caller supplies no Three frame (e.g. a low-memory embedding).
        if(!f.img&&!f.mesh&&!f.requested&&this.data.asset){
          f.requested=true;const i=new Image();i.onload=()=>{if(this.data===f.token){f.fallback=i;this.dirty=true;}};i.src=this.data.asset('art',f.work.id);
        }
        if(!f.plate){
          f.plate=makeCanvas(650,94,(g,w,h)=>{g.fillStyle='#ebe7d9';g.fillRect(0,0,w,h);g.fillStyle='#354038';g.font='600 32px sans-serif';g.fillText(f.work.name,18,40,w-40);g.fillStyle='#536052';g.font='20px sans-serif';g.fillText(f.work.city+'  /  '+(f.work.kind||''),18,74,w-40);});changed=true;
        }
      }
      return changed;
    }
    eye(p){const m=this.view,x=p[0],y=p[1],z=p[2];return [m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],-(m[2]*x+m[6]*y+m[10]*z+m[14]),0,0];}
    screen(p){return [this.hw+this.fx*p[0]/p[2],this.hh-this.fy*p[1]/p[2],p[3],p[4]];}
    visible(e) {
      const v=this.kx,h=this.ky;
      return !(e.every(q=>q[2]<NEAR)||e.every(q=>q[0] < -q[2]*v)||e.every(q=>q[0]>q[2]*v)||e.every(q=>q[1]<-q[2]*h)||e.every(q=>q[1]>q[2]*h));
    }
    paint(p,color,stroke){
      const e=p.map(v=>this.eye(v));if(!this.visible(e))return;
      const cut=e.every(v=>v[2]>=NEAR)?e:clipNear(e);
      if(cut.length<3)return;
      const g=this.ctx;g.beginPath();for(let i=0;i<cut.length;i++){const u=this.screen(cut[i]);if(i)g.lineTo(u[0],u[1]);else g.moveTo(u[0],u[1]);}g.closePath();g.fillStyle=color;g.fill();
      if(stroke){g.strokeStyle=stroke;g.lineWidth=.65;g.stroke();}
    }
    triangle(im,a,b,c){
      const g=this.ctx;const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;
      const u0=a[2]*w,v0=a[3]*h,u1=b[2]*w,v1=b[3]*h,u2=c[2]*w,v2=c[3]*h;
      const du1=u1-u0,dv1=v1-v0,du2=u2-u0,dv2=v2-v0,det=du1*dv2-du2*dv1;
      const dx1=b[0]-a[0],dy1=b[1]-a[1],dx2=c[0]-a[0],dy2=c[1]-a[1];
      if(Math.abs(det)<.00002||Math.abs(dx1*dy2-dy1*dx2)<.1)return;
      const m11=(dx1*dv2-dx2*dv1)/det,m12=(dy1*dv2-dy2*dv1)/det,m21=(dx2*du1-dx1*du2)/det,m22=(dy2*du1-dy1*du2)/det;
      // A small outward subpixel nudge hides Canvas antialias seams between adjacent triangles.
      const cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3;
      g.save();g.beginPath();[a,b,c].forEach((p,i)=>{let dx=p[0]-cx,dy=p[1]-cy,k=.45/Math.max(.5,Math.hypot(dx,dy));if(i)g.lineTo(p[0]+dx*k,p[1]+dy*k);else g.moveTo(p[0]+dx*k,p[1]+dy*k);});g.closePath();g.clip();
      g.setTransform(m11,m12,m21,m22,a[0]-m11*u0-m21*v0,a[1]-m12*u0-m22*v0);
      // Restrict the source blit to the sampled UV neighbourhood. This is important on
      // devices which rasterise drawImage entirely on the CPU.
      const u=Math.max(0,Math.floor(Math.min(u0,u1,u2))-1),v=Math.max(0,Math.floor(Math.min(v0,v1,v2))-1);
      const ww=Math.min(w,Math.ceil(Math.max(u0,u1,u2))+1)-u,hh=Math.min(h,Math.ceil(Math.max(v0,v1,v2))+1)-v;
      if(ww>0&&hh>0)g.drawImage(im,u,v,ww,hh,u,v,ww,hh);g.restore();
    }
    warp(p,img,quality=1){
      const e=p.map(a=>this.eye(a));if(!this.visible(e))return;
      const near=Math.max(.24,Math.min(...e.map(a=>a[2]))),s=e.map(a=>this.screen([a[0],a[1],Math.max(.12,a[2]),0,0]));
      const ulen=Math.max(Math.hypot(s[1][0]-s[0][0],s[1][1]-s[0][1]),Math.hypot(s[2][0]-s[3][0],s[2][1]-s[3][1]));
      const vlen=Math.max(Math.hypot(s[3][0]-s[0][0],s[3][1]-s[0][1]),Math.hypot(s[2][0]-s[1][0],s[2][1]-s[1][1]));
      const du=Math.abs(e[1][2]-e[0][2])/near,dv=Math.abs(e[3][2]-e[0][2])/near;
      const nx=Math.min(quality>1?12:9,Math.max(1,Math.ceil(Math.sqrt(Math.min(5000,ulen)*(du+dv*.65)/(quality>1?13:27)))));
      const ny=Math.min(quality>1?10:8,Math.max(1,Math.ceil(Math.sqrt(Math.min(4000,vlen)*(dv+du*.65)/(quality>1?14:29)))));
      const grid=[];
      for(let j=0;j<=ny;j++){
        const v=j/ny,a=mix(e[0],e[3],v),b=mix(e[1],e[2],v),row=[];
        for(let i=0;i<=nx;i++){const u=i/nx,q=mix(a,b,u);q[3]=u;q[4]=v;row.push(q);}grid.push(row);
      }
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
        const a=grid[j][i],b=grid[j][i+1],c=grid[j+1][i+1],d=grid[j+1][i];
        const cc=[a,b,c,d];if(!this.visible(cc))continue;
        const pts=(Math.min(a[2],b[2],c[2],d[2])>=NEAR?cc:clipNear(cc)).map(v=>this.screen(v));
        for(let k=1;k+1<pts.length;k++)this.triangle(img,pts[0],pts[k],pts[k+1]);
      }
    }
    art(frame){
      const {slot,s}=frame;
      const sign=s,at=(w,h,y,offset,shift=0)=>panelWorld(sign,slot.x+sign*offset,slot.z,y,w,h,shift);
      const y=slot.y||2.46;
      const bbox=at(4.0,3.55,y-.24,0);if(!this.visible(bbox.map(v=>this.eye(v))))return;
      this.paint(at(3.95,3.07,y-.038,-.002,-s*.032),'rgba(50,42,33,.22)');
      this.paint(at(3.84,2.96,y,.00),'#433c31');
      this.paint(at(3.80,2.92,y,.021),'#af9970');
      this.paint(at(3.76,2.88,y,.039),'#e6e0cc');
      const inner=at(3.55,2.6625,y,.052);
      if(frame.img)this.warp(inner,frame.img,2);else this.paint(inner,'#c2bc9d');
      if(frame.plate)this.warp(at(2.09,.30,y-1.70,.02,s*.62),frame.plate,2);
    }
    render(scene,camera){
      const data=this.sceneData||scene.userData.gallery||scene.userData.sceneData;if(!data?.slots||!data.works)return;
      if(this.scene!==scene||this.data!==data)this.build(scene,data);
      // Three's WebGLRenderer normally performs both updates. Here raycasting relies on them too.
      scene.updateMatrixWorld();if(!camera.parent)camera.updateMatrixWorld();
      const change=this.frameAssets();if(change)this.dirty=true;
      this.view=camera.matrixWorldInverse.elements;
      const m=camera.projectionMatrix.elements,w=this.domElement.width,h=this.domElement.height;
      const key=this.view.map(x=>Math.round(x*25000)).join(',')+','+m[0]+','+m[5]+','+w+','+h+','+(this.lightMode||'day');
      if(!this.dirty&&this.lastMatrix===key)return;
      const now=performance.now();if(!this.dirty&&now-this.lastTime<29)return;
      this.lastTime=now;this.dirty=false;this.lastMatrix=key;this.hw=w*.5;this.hh=h*.5;
      this.fx=this.hw*m[0];this.fy=this.hh*m[5];this.kx=1/m[0];this.ky=1/m[5];
      const g=this.ctx;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#797c69';g.fillRect(0,0,w,h);
      for(const p of this.shell)this.paint(p.p,p.color);
      // The slightly darker far floor is perceived as one continuous material. Grain remains
      // fixed to the ground by mapping a repeating stone study onto world-space floor bays.
      const cam=camera.position;g.globalAlpha=.47;
      for(let z=Math.max(-data.length,Math.floor((cam.z-9)/3)*3);z<Math.min(front,cam.z+8.5);z+=3) {
        const d=Math.min(3,front-z);for(let x=-7;x<7;x+=3.5) {
          const tile=quadFloor(x+1.75,z+d/2,3.5,d,.0005);this.warp(tile,this.floorTile,.4);
        }
      }
      g.globalAlpha=1;
      for(const p of this.floorDetails){if(p.img)this.warp(p.p,p.img);else this.paint(p.p,p.color);}
      for(const p of this.wallPanels)this.warp(p.p,p.img);
      for(const p of this.ceiling)this.paint(p.p,p.color);
      if(this.lightMode==='warm'){
        g.save();g.globalCompositeOperation='multiply';g.fillStyle='#f4d6ac';g.fillRect(0,0,w,h);g.restore();
        const dusk=g.createLinearGradient(0,0,0,h);dusk.addColorStop(0,'rgba(49,34,21,.20)');dusk.addColorStop(.65,'rgba(73,46,24,.03)');dusk.addColorStop(1,'rgba(55,40,26,.10)');g.fillStyle=dusk;g.fillRect(0,0,w,h);
      }
      for(const f of this.list)this.art(f);
      // Interior props are always closer than the architectural envelope. Sorting by view
      // depth per face also respects walking around the benches and the sculpture.
      const decor=this.objects.map(o=>({o,z:this.eye(o.c)[2]})).filter(q=>q.z>-.9).sort((a,b)=>b.z-a.z);
      for(const {o} of decor)this.paint(o.p,o.color);
      const vign=g.createRadialGradient(w*.5,h*.48,Math.min(w,h)*.31,w*.5,h*.48,Math.hypot(w,h)*.61);
      vign.addColorStop(0,'rgba(34,38,31,0)');vign.addColorStop(1,'rgba(34,38,31,.17)');g.fillStyle=vign;g.fillRect(0,0,w,h);
    }
  }
  window.CanvasRoomRenderer=CanvasRoomRenderer;
})();
