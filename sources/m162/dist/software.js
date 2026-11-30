/* A z-buffer and directional shadow map keep the viewport interactive on machines without WebGL. */
(function(){
const light=[-.57,-.47,.675],len=Math.hypot(...light);light.forEach((n,i)=>light[i]=n/len);
const lens=Math.hypot(light[0],light[1]),right=[-light[1]/lens,light[0]/lens,0],up=[-light[2]*right[1],light[2]*right[0],lens];
function project(v,dx,dy,bx,by,bz,scale,cx,cy){
 const n=v.length/3,pos=new Float32Array(n*3);
 for(let i=0;i<v.length;i+=3){const x=v[i]-dx/2,y=v[i+1]-dy/2,z=v[i+2];pos[i]=cx+scale*(bx[0]*x+bx[1]*y+bx[2]*z);pos[i+1]=cy-scale*(by[0]*x+by[1]*y+by[2]*z);pos[i+2]=bz[0]*x+bz[1]*y+bz[2]*z;}
 return pos;
}
function raster(pos,idx,w,h,depth,faceIds){
 for(let i=0;i<idx.length;i+=3){const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3,ax=pos[a],ay=pos[a+1],z0=pos[a+2],bx=pos[b],by=pos[b+1],cx=pos[c],cy=pos[c+1];
  const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,D=ux*vy-uy*vx;if(D>=-.00001)continue;
  const x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.ceil(Math.max(ax,bx,cx))),y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.ceil(Math.max(ay,by,cy)));
  const sX=vy/D,sY=-vx/D,tX=-uy/D,tY=ux/D,dz1=pos[b+2]-z0,dz2=pos[c+2]-z0;
  for(let y=y0;y<=y1;y++){let s=(x0+.5-ax)*sX+(y+.5-ay)*sY,t=(x0+.5-ax)*tX+(y+.5-ay)*tY;
   for(let x=x0,j=y*w+x0;x<=x1;x++,j++,s+=sX,t+=tX){if(s<-.00001||t<-.00001||s+t>1.00001)continue;const z=z0+s*dz1+t*dz2;if(z<=depth[j])continue;depth[j]=z;if(faceIds)faceIds[j]=i/3+1;}
  }
 }
}
function prepare(m){
 const v=m.vertices,t=m.indices,{dx,dy,dz}=m.stats,sz=640,scale=(sz-6)/(Math.hypot(dx,dy)+dz*1.5),center=sz/2;
 const zbuf=new Float32Array(sz*sz);zbuf.fill(-1e9);const sp=project(v,dx,dy,right,up,light,scale,center,center+dz*.18*scale);
 raster(sp,t,sz,sz,zbuf,null);const shading=new Float32Array(t.length/3),sxSlope=new Float32Array(shading.length),sySlope=new Float32Array(shading.length),sunlit=new Uint8Array(shading.length);
 for(let j=0;j<t.length;j+=3){const a=t[j]*3,b=t[j+1]*3,c=t[j+2]*3,x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2],X=v[c]-v[a],Y=v[c+1]-v[a+1],Z=v[c+2]-v[a+2];const nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X,mag=Math.hypot(nx,ny,nz)||1;
  const nd=nx*light[0]+ny*light[1]+nz*light[2],f=j/3;
  shading[f]=.69+.25*nd/mag+.13*nz/mag;
  sunlit[f]=nd>mag*.035?1:0;
  if(sunlit[f]){sxSlope[f]=-(nx*right[0]+ny*right[1])/(nd*scale);sySlope[f]=(nx*up[0]+ny*up[1]+nz*up[2])/(nd*scale);}
 }
 return {zbuf,sz,scale,center,cy:center+dz*.18*scale,shading,sxSlope,sySlope,sunlit};
}
const taps=[[-2,0],[2,0],[0,-2],[0,2]],aoTaps=[[-3,-2],[3,-2],[-3,2],[3,2],[-8,0],[8,0],[0,-8],[0,8]];
function draw(ctx,m,w,h,sc,aimZ,ca,sa,ce,se,hex,dynamic){
 const canvas=ctx.canvas, factor=dynamic?.78:Math.min(1.45,Math.max(1,window.devicePixelRatio||1)*1.25),W=Math.round(w*factor),H=Math.round(h*factor);canvas.width=W;canvas.height=H;const S=sc*factor;
 const sh=m.softwareShadow||(m.softwareShadow=prepare(m)),bx=[-sa,ca,0],by=[-ca*se,-sa*se,ce],bz=[ca*ce,sa*ce,se],{dx,dy,dz}=m.stats;
 const cx=W/2,cy=H/2+aimZ*ce*S;const pos=project(m.vertices,dx,dy,bx,by,bz,S,cx,cy),depth=new Float32Array(W*H),ids=new Uint32Array(W*H);depth.fill(-1e8);raster(pos,m.indices,W,H,depth,ids);
 const pic=ctx.createImageData(W,H),img=pic.data,base=hex.slice(1).match(/../g).map(x=>parseInt(x,16)),st=Math.max(dx,dy)/12,delta=Math.max(.12,Math.max(dx,dy)/880),Z=sh.sz;
 for(let y=0;y<H;y++){const V=(cy-y-.5)/S;for(let x=0;x<W;x++){const j=y*W+x,i=j*4,U=(x+.5-cx)/S,hit=ids[j],d=hit?depth[j]:-ce*V/se;const px=bx[0]*U+by[0]*V+bz[0]*d,py=bx[1]*U+by[1]*V+bz[1]*d,pz=by[2]*V+bz[2]*d;
   const fx=sh.center+sh.scale*(right[0]*px+right[1]*py),fy=sh.cy-sh.scale*(up[0]*px+up[1]*py+up[2]*pz),sx=Math.floor(fx),sy=Math.floor(fy);let shadow=0;
   if((!hit||sh.sunlit[hit-1])&&sx>=2&&sy>=2&&sx<Z-2&&sy<Z-2){
     const z=light[0]*px+light[1]*py+light[2]*pz,ds=hit?sh.sxSlope[hit-1]:0,dt=hit?sh.sySlope[hit-1]:up[2]/(light[2]*sh.scale);
     for(const [a,b]of taps){const expected=z+ds*(sx+a+.5-fx)+dt*(sy+b+.5-fy);if(sh.zbuf[(sy+b)*Z+sx+a]>expected+delta)shadow+=.25;}
   }
   if(hit){let ambient=0;if(x>=8&&x<W-8&&y>=8&&y<H-8){for(const [a,b]of aoTaps){const diff=depth[j+b*W+a]-d;if(diff>1.65&&diff<23)ambient+=.024*(1-diff/24);}}
     const shade=Math.max(.34,sh.shading[hit-1]*(1-shadow*.25)-ambient);
     for(let k=0;k<3;k++)img[i+k]=Math.min(255,base[k]*shade+(1-shade)*[15,23,30][k]);img[i+3]=255;
   }else{
     const frac=q=>Math.abs(q/st-Math.round(q/st))*st,grid=Math.max(0,1-Math.min(frac(px),frac(py))*S/.75),dist=Math.hypot((x-cx)/W,(y-H*.52)/H),glow=Math.max(0,1-dist*1.5);const a=(.06+.10*glow)*grid;
     const ground=[23+10*glow,31+12*glow,37+13*glow];
     for(let k=0;k<3;k++)img[i+k]=(ground[k]+[77,97,98][k]*a)*(1-.48*shadow);img[i+3]=255;
   }
 }}
 ctx.putImageData(pic,0,0);
}
window.TerraSoftware={draw};
})();
