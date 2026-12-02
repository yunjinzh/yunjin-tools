/* Compact offline software renderer for the same Y-up indexed classroom meshes. */
(() => {
  const wasmBase64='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';
  const degrees=Math.PI/180;
  const textureLimit=1024;
  const makeCanvas=(width,height)=>{
    const canvas=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(width,height):document.createElement('canvas');
    canvas.width=width;canvas.height=height;
    return canvas;
  };
  function packedColour(value){
    let col=String(value||'#ffffff').replace('#','');
    if(col.length===3)col=col.split('').map(v=>v+v).join('');
    const n=parseInt(col,16);
    return 0xff000000|((n&255)<<16)|(n&0xff00)|((n>>16)&255);
  }
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  async function create(canvas,scene,texProvider){
    const context=canvas.getContext('2d',{alpha:false});
    if(!context)throw Error('无法创建三维兼容视图。');
    const bytes=Uint8Array.from(atob(wasmBase64),v=>v.charCodeAt(0));
    const {instance}=await WebAssembly.instantiate(bytes,{env:{abort(){throw Error('软件渲染内存异常。');}}});
    const kernel=instance.exports,mem=kernel.memory;
    let head=131072,disposed=false;
    function alloc(bytes){
      const p=(head+15)&~15;head=p+bytes;
      if(head>mem.buffer.byteLength)mem.grow(Math.ceil((head-mem.buffer.byteLength)/65536));
      return p;
    }
    const matNames=Object.keys(scene.materials),matIndex=new Map(matNames.map((v,i)=>[v,i]));
    const meshes=scene.meshes.filter(m=>m.pos&&m.idx&&m.pos.length>=9&&m.idx.length>=3);
    const vc=meshes.reduce((s,m)=>s+m.pos.length/3,0),tc=meshes.reduce((s,m)=>s+m.idx.length/3,0);
    const vp=alloc(vc*32),tp=alloc(tc*32),transformed=alloc(vc*32),projected=alloc(vc*32);
    const mp=alloc(matNames.length*24),shadowSize=896,sh=alloc(shadowSize*shadowSize*4),tmp=alloc(224);
    let v0=0,t0=0;
    {
      const f=new Float32Array(mem.buffer),ints=new Int32Array(mem.buffer),colors=new Uint32Array(mem.buffer);
      const light=[-.796,.503,.337];const len=Math.hypot(...light);light.forEach((n,i)=>light[i]=n/len);
      const h=[light[2],0,-light[0]];const lh=Math.hypot(...h);h.forEach((n,i)=>h[i]=n/lh);
      const up=[light[1]*h[2],light[2]*h[0]-light[0]*h[2],-light[1]*h[0]];
      const ss=shadowSize/28;
      for(let j=0;j<matNames.length;j++){
        const mat=scene.materials[matNames[j]],i=(mp>>2)+6*j;
        colors[i]=packedColour(mat.color);f[i+1]=Number(mat.glass)>0?clamp(Number(mat.glass),.015,.99):1;
        f[i+2]=Math.max(0,Number(mat.glow)||0);
      }
      for(const mesh of meshes){
        const p=mesh.pos,u=mesh.uv||[],idx=mesh.idx,mi=matIndex.get(mesh.mat)??0;
        for(let j=0;j<p.length/3;j++){
          const i=(vp>>2)+(v0+j)*8,x=p[3*j],y=p[3*j+1],z=p[3*j+2];f[i]=x;f[i+1]=y;f[i+2]=z;f[i+3]=u[j*2]||0;f[i+4]=u[j*2+1]||0;
          f[i+5]=shadowSize*.5+(x*h[0]+z*h[2])*ss;f[i+6]=shadowSize*.5+(x*up[0]+(y-1.5)*up[1]+z*up[2])*ss;
          f[i+7]=100+x*light[0]+y*light[1]+z*light[2];
        }
        for(let j=0;j<idx.length;j+=3,t0++){
          const tri=(tp>>2)+8*t0, ia=idx[j],ib=idx[j+1],ic=idx[j+2],a=ia*3,b=ib*3,c=ic*3;
          ints[tri]=v0+ia;ints[tri+1]=v0+ib;ints[tri+2]=v0+ic;ints[tri+3]=mi;
          const ex=p[b]-p[a],ey=p[b+1]-p[a+1],ez=p[b+2]-p[a+2],fx=p[c]-p[a],fy=p[c+1]-p[a+1],fz=p[c+2]-p[a+2];
          const nx=ey*fz-ez*fy,ny=ez*fx-ex*fz,nz=ex*fy-ey*fx,inv=1/(Math.hypot(nx,ny,nz)||1);
          f[tri+4]=nx*inv;f[tri+5]=ny*inv;f[tri+6]=nz*inv;f[tri+7]=(p[a+1]+p[b+1]+p[c+1])/3;
        }
        v0+=p.length/3;
      }
    }
    kernel.scene(vp,tp,transformed,projected,mp,vc,tc,sh,shadowSize,tmp);
    function textureSize(image,max){
      const w=image.videoWidth||image.naturalWidth||image.width||1,h=image.videoHeight||image.naturalHeight||image.height||1;
      const s=Math.min(1,max/Math.max(h,w));return [Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s))];
    }
    // A reusable chain avoids growing WASM memory every time the LED screen updates.
    function makeTexture(w,h){
      const sizes=[];
      for(let i=0;i<12;i++){
        sizes.push({w,h,ptr:alloc(w*h*4)});
        if(w<=2&&h<=2)break;
        w=Math.max(1,w>>1);h=Math.max(1,h>>1);
      }
      const desc=alloc(sizes.length*16),offsets=new Uint32Array(mem.buffer);
      sizes.forEach((level,i)=>{const off=(desc>>2)+4*i;offsets[off]=level.ptr;offsets[off+1]=level.w;offsets[off+2]=level.h;offsets[off+3]=sizes.length-1;});
      return {desc,sizes};
    }
    const staging=makeCanvas(1,1),sctx=staging.getContext('2d',{willReadFrequently:true});
    function fillTexture(t,img){
      const bytes=new Uint8Array(mem.buffer);
      for(const level of t.sizes){
        staging.width=level.w;staging.height=level.h;sctx.drawImage(img,0,0,level.w,level.h);
        bytes.set(sctx.getImageData(0,0,level.w,level.h).data,level.ptr);
      }
    }
    const statics=new Uint32Array(matNames.length),byPath=new Map();
    await Promise.all(matNames.map(async (name,i)=>{
      const path=scene.materials[name].texture;if(!path||typeof texProvider!=='function')return;
      if(!byPath.has(path))byPath.set(path,Promise.resolve().then(()=>texProvider(path)).then(img=>{
        if(!img)return null;const [w,h]=textureSize(img,textureLimit);const t=makeTexture(w,h);fillTexture(t,img);return t;
      }).catch(e=>{console.warn('三维兼容视图未载入纹理',path,e);return null;}));
      const item=await byPath.get(path);
      if(item){statics[i]=item.desc;new Uint32Array(mem.buffer)[(mp>>2)+6*i+3]=item.desc;}
    }));
    kernel.bake();
    let output=0,zbuffer=0,capacity=0,lastW=0,lastH=0,frame=null,frameBuffer=null;
    let explicitWidth=0,autoWidth=640,avgCost=0,nFrames=0;
    const dynamics=new Map();
    function overrides(map,now){
      for(const [i,record] of dynamics){
        if(!map||!map[matNames[i]]){
          new Uint32Array(mem.buffer)[(mp>>2)+6*i+3]=statics[i];record.active=false;
        }
      }
      if(!map)return;
      for(const [name,img] of Object.entries(map)){
        const i=matIndex.get(name);if(i===undefined||!img)continue;
        let rec=dynamics.get(i);
        if(!rec){
          const [w,h]=textureSize(img,640);rec={tex:makeTexture(w,h),active:false,at:-1,last:null};dynamics.set(i,rec);
        }
        const live=typeof HTMLCanvasElement!=='undefined'&&img instanceof HTMLCanvasElement||
           typeof OffscreenCanvas!=='undefined'&&img instanceof OffscreenCanvas||typeof img.getContext==='function'||'videoWidth' in img;
        if(!rec.active||rec.last!==img||(live&&now-rec.at>=125)){
          try{fillTexture(rec.tex,img);rec.last=img;rec.at=now;rec.active=true;}
          catch(e){continue;}
        }
        new Uint32Array(mem.buffer)[(mp>>2)+6*i+3]=rec.tex.desc;
      }
    }
    function draw(camera,overrideTextures){
      if(disposed)return 0;
      const t=performance.now(),rect=canvas.getBoundingClientRect?.();
      const displayW=rect?.width||canvas.clientWidth||canvas.width||960,displayH=rect?.height||canvas.clientHeight||canvas.height||600;
      const requested=camera.renderWidth||explicitWidth||autoWidth;
      const ratio=Math.min(1,requested/Math.max(displayW,displayH*.9));
      const w=Math.max(32,Math.round(displayW*ratio)),h=Math.max(32,Math.round(displayH*ratio));
      if(w*h>capacity){capacity=Math.ceil(w*h/65536)*65536;output=alloc(capacity*4);zbuffer=alloc(capacity*4);}
      if(w!==lastW||h!==lastH){canvas.width=w;canvas.height=h;lastW=w;lastH=h;kernel.target(w,h,output,zbuffer);frame=null;}
      overrides(overrideTextures,t);
      const pos=camera.pos,yaw=camera.yaw||0,pitch=camera.pitch||0,fov=clamp(camera.fov||60,15,140);
      const rendered=kernel.render(pos[0],pos[1],pos[2],Math.sin(yaw),Math.cos(yaw),Math.sin(pitch),Math.cos(pitch),h*.5/Math.tan(fov*degrees*.5));
      if(avgCost<78)kernel.shadeContacts();
      if(!frame||mem.buffer!==frameBuffer){
        frameBuffer=mem.buffer;
        const view=new Uint8ClampedArray(mem.buffer,output,w*h*4);
        if(typeof ImageData!=='undefined'){try{frame=new ImageData(view,w,h);}catch(e){frame=null;}}
        if(!frame)frame=context.createImageData(w,h);
        frame.__copy=frame.data.buffer!==frameBuffer;
      }
      if(frame.__copy)frame.data.set(new Uint8ClampedArray(mem.buffer,output,w*h*4));
      context.putImageData(frame,0,0);const cost=performance.now()-t;
      avgCost=avgCost?avgCost*.85+cost*.15:cost;
      if(!explicitWidth&&!camera.renderWidth&&++nFrames%40===0){
        if(avgCost>58)autoWidth=Math.max(400,autoWidth-64);
        else if(avgCost<20)autoWidth=Math.min(800,autoWidth+48);
      }
      return rendered;
    }
    return {draw,setResolution(width){explicitWidth=width?clamp(+width,240,1600):0;},dispose(){disposed=true;dynamics.clear();byPath.clear();frame=null;},stats(){return {vertexCount:vc,triangleCount:tc,width:lastW,height:lastH,averageMs:avgCost};}};
  }
  globalThis.StrataSoftware={create};
})();
