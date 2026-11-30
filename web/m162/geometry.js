/* Model coordinates are millimetres, X east, Y north, Z up. Shared by preview and both exports. */
(function (root) {
  const lerp=(a,b,t)=>a+(b-a)*t;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function sample(dem,lon,lat){
    if(!dem) return 0;
    const [w,s,e,n]=dem.bounds;
    const x=clamp((lon-w)/(e-w)*(dem.cols-1),0,dem.cols-1);
    const y=clamp((n-lat)/(n-s)*(dem.rows-1),0,dem.rows-1);
    const ix=Math.floor(x),iy=Math.floor(y), ex=Math.min(ix+1,dem.cols-1), ey=Math.min(iy+1,dem.rows-1);
    const a=dem.values;
    return lerp(lerp(a[iy*dem.cols+ix],a[iy*dem.cols+ex],x-ix),lerp(a[ey*dem.cols+ix],a[ey*dem.cols+ex],x-ix),y-iy);
  }
  function metric(bounds){
    const [w,s,e,n]=bounds;
    return [(e-w)*111319.49*Math.cos((n+s)*Math.PI/360),(n-s)*111319.49];
  }
  function terrain(api,dx,dy,cols,rows,heights){
    const pts=[],tris=[],loop=[];
    for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
      const k=j*cols+i;
      pts.push(dx*i/(cols-1),dy*j/(rows-1),heights[k]);
      if(i+1<cols && j+1<rows) tris.push(k,k+1,k+cols+1,k,k+cols+1,k+cols);
    }
    for(let x=0;x<cols;x++)loop.push(x);
    for(let y=1;y<rows;y++)loop.push(y*cols+cols-1);
    for(let x=cols-2;x>=0;x--)loop.push((rows-1)*cols+x);
    for(let y=rows-2;y>0;y--)loop.push(y*cols);
    const base=pts.length/3, center=base+loop.length;
    for(const k of loop)pts.push(pts[k*3],pts[k*3+1],0);
    pts.push(dx/2,dy/2,0);
    for(let i=0;i<loop.length;i++){
      const next=(i+1)%loop.length,a=loop[i],b=loop[next],u=base+i,v=base+next;
      tris.push(b,a,u,b,u,v,center,v,u);
    }
    return new api.Manifold(new api.Mesh({numProp:3,vertProperties:new Float32Array(pts),triVerts:new Uint32Array(tris)}));
  }
  function canonical(mesh){
    // STL encodes positions directly. Weld identical float coordinates before checking all edges.
    const raw=mesh.vertProperties, ids=new Uint32Array(raw.length/3), pool=new Map(), points=[],faces=[],pairs=new Map();
    for(let i=0;i<raw.length;i+=3){
      const key=raw[i]+','+raw[i+1]+','+raw[i+2];
      let id=pool.get(key);if(id===undefined){id=points.length/3;pool.set(key,id);points.push(raw[i],raw[i+1],raw[i+2]);}ids[i/3]=id;
    }
    const stride=points.length/3;
    function edge(a,b){
      const k=Math.min(a,b)*stride+Math.max(a,b), previous=pairs.get(k)||0;
      pairs.set(k,previous+(a<b?1:65536));
    }
    const tri=mesh.triVerts;
    for(let i=0;i<tri.length;i+=3){
      const a=ids[tri[i]],b=ids[tri[i+1]],c=ids[tri[i+2]];
      if(a===b||a===c||b===c)continue;
      faces.push(a,b,c);edge(a,b);edge(b,c);edge(c,a);
    }
    // Each geometric edge must have exactly one incident triangle in either direction.
    for(const value of pairs.values())if(value!==65537)throw Error('网格存在非流形边，请调整范围或精度后重试。');
    return {vertices:new Float32Array(points),indices:new Uint32Array(faces)};
  }
  function construct(api, req, inset){
    const {bounds,polygon,settings:p,data}=req, [w,s,e,n]=bounds;
    const [width,height]=metric(bounds), k=p.size/Math.max(width,height), dx=Math.fround(width*k),dy=Math.fround(height*k);
    const xy=([lon,lat])=>[(lon-w)/(e-w)*dx,(lat-s)/(n-s)*dy];
    const detail=p.quality==='fine'?144:p.quality==='draft'?40:88;
    const nx=Math.max(3,Math.round(detail*dx/p.size)+1),ny=Math.max(3,Math.round(detail*dy/p.size)+1);
    const raw=[], owners=[], blocks=[];
    const own=x=>(owners.push(x),x);
    let min=Infinity,max=-Infinity;
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const z=sample(data.dem,lerp(w,e,i/(nx-1)),lerp(s,n,j/(ny-1)));
      if(!Number.isFinite(z))throw Error('高程数据中包含无效采样。请重新选区。');
      min=Math.min(min,z);max=Math.max(max,z);raw.push(z);
    }
    const top=z=>p.base+(z-min)*p.relief*k;
    const baseSupport=raw.map(top);
    let count=0,estimated=0,thin=0,skipped=0;
    try{
      const region=own(new api.CrossSection(polygon?[polygon.map(xy)]:[[[0,0],[dx,0],[dx,dy],[0,dy]]],'EvenOdd'));
      const base=own(terrain(api,dx,dy,nx,ny,baseSupport));
      if(base.status()!=='NoError')throw Error('地形底板闭合失败。');
      const slab=polygon?own(base.intersect(own(region.extrude(Math.max(...baseSupport)+1)))):base;
      if(p.mode==='city')for(const b of data.buildings||[]){
        const ring=b.rings?.[0];if(!ring||ring.length<3||!Number.isFinite(b.height)||b.height<=0){skipped++;continue;}
        let bw=Infinity,be=-Infinity,bs=Infinity,bn=-Infinity;
        for(const [x,y] of ring){bw=Math.min(bw,x);be=Math.max(be,x);bs=Math.min(bs,y);bn=Math.max(bn,y);}
        if(be<=w||bw>=e||bn<=s||bs>=n)continue;
        const rings=b.rings.map(r=>r.map(xy));
        const footprint=new api.CrossSection(rings,'EvenOdd');
        const separated=inset?footprint.offset(-inset, "Miter"):footprint;
        const clipped=separated.intersect(region);if(inset)separated.delete();footprint.delete();
        if(clipped.isEmpty()||clipped.area()<0.0001){clipped.delete();continue;}
        const box=clipped.bounds(),mx=(box.max[0]+box.min[0])/2/dx,my=(box.max[1]+box.min[1])/2/dy;
        const z=top(sample(data.dem,lerp(w,e,mx),lerp(s,n,my)))+b.height*p.building*k;
        /* Solids start inside the base; union removes the buried walls before serialization. */
        let brick=clipped.extrude(Math.max(p.base+0.05,z)-p.base/2);
        const elevated=brick.translate([0,0,p.base/2]);brick.delete();
        const narrow=Math.min(box.max[0]-box.min[0],box.max[1]-box.min[1]);
        if(narrow<p.nozzle*2)thin++;
        clipped.delete();
        blocks.push(own(elevated));count++;if(b.estimated)estimated++;
      }
      const whole=blocks.length?own(api.Manifold.union([slab,...blocks])):slab;
      const cleaned=whole;
      if(cleaned.status()!=='NoError'||cleaned.isEmpty())throw Error('实体布尔运算未得到有效闭合网格。请缩小范围后重试。');
      const {vertices,indices}=canonical(cleaned.getMesh());
      let zmax=0;
      for(let i=2;i<vertices.length;i+=3)zmax=Math.max(zmax,vertices[i]);
      return {vertices,indices,stats:{dx,dy,dz:zmax,scale:1000/k,buildings:count,estimated,thin,skipped,volume:cleaned.volume(),faces:indices.length/3,min,max,manifold:true,grid:[nx,ny]}};
    } finally{for(let i=owners.length-1;i>=0;i--)owners[i].delete();}
  }
  function build(api,req){
    try{return construct(api,req,0);}catch(error){
      if(!error.message?.includes('非流形边')||req.settings.mode!=='city')throw error;
      return construct(api,req,0.018);
    }
  }
  root.TerraGeometry={build,metric,sample};
})(globalThis);
