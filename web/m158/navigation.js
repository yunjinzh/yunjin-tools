// Walkable surfaces mirror the authored terrace cross sections, in metres.
const stairRuns = [[24.75, 28.75, 1.75, 0], [19.25, 22.85, 3.55, 1.75]];
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
function cardinal(x, z) {
  return {t: Math.max(Math.abs(x), Math.abs(z)), lateral: Math.min(Math.abs(x), Math.abs(z))};
}
export function createNavigation(layout) {
  const trees = layout.instances || [];
  const hw = layout.halfWidth || 40, hd = layout.halfDepth || 52;
  const limits = layout.walkBounds || layout.walkableBounds || layout.bounds || {};
  const bounds = {
    minX: limits.minX ?? limits.xMin ?? -hw + 1.0, maxX: limits.maxX ?? limits.xMax ?? hw - 1.0,
    minZ: limits.minZ ?? limits.zMin ?? -hd + 1.0, maxZ: limits.maxZ ?? limits.zMax ?? hd - 1.0
  };
  const radius = 0.26;
  let hallBarrier = 11.78;
  function measure(x, z) {
    const r = Math.hypot(x,z), {t,lateral} = cardinal(x,z);
    let height = 0, zone = 'plaza', obstruction = '';
    if (r <= 24.75) { height = 1.75; zone = 'lower terrace'; }
    if (r <= 19.50) { height = 3.55; zone = 'upper terrace'; }
    if (r <= 13.05) { height = 3.70; zone = 'hall plinth'; }
    if (r <= 12.76) height = 3.85;
    if (r <= 12.48) height = 4.00;
    for (const [inner,outer,top,bottom] of stairRuns) {
      if (t >= inner && t <= outer && lateral <= 2.85) {
        height = lerp(top,bottom,(t-inner)/(outer-inner)); zone = 'stair';
      }
      if (t >= inner - radius && t <= outer + radius && lateral >= 2.85-radius && lateral <= 3.24+radius) obstruction = 'stair cheek';
    }
    if (lateral > 2.85-radius && [19.29,24.54].some(rail=>Math.abs(r-rail)<=0.20+radius)) obstruction = 'balustrade';
    // Approach walls and open-looking doorway are bounded by the surveyed exterior envelope.
    if (r < hallBarrier) obstruction = 'hall envelope';
    if (x < bounds.minX || x > bounds.maxX || z < bounds.minZ || z > bounds.maxZ) obstruction = 'exhibit edge';
    if (r > 31 && !obstruction) {
      for (const tree of trees) {
        const width = (tree.trunkRadius || 0.23) * (tree.scale || 1) + radius;
        if ((x-tree.x)**2 + (z-tree.z)**2 < width*width) { obstruction = 'tree trunk'; break; }
      }
    }
    return {walkable: !obstruction, height, zone, obstruction};
  }
  function testStep(from,to) {
    const dist = Math.hypot(to[0]-from[0],to[1]-from[1]);
    const pieces = Math.max(1,Math.ceil(dist/0.15));
    let previous = measure(...from);
    if (!previous.walkable) return {allowed:false, reason:previous.obstruction};
    for (let i=1;i<=pieces;i++) {
      const fraction = i/pieces;
      const sample = measure(lerp(from[0],to[0],fraction),lerp(from[1],to[1],fraction));
      if (!sample.walkable || Math.abs(sample.height-previous.height)>0.27) {
        return {allowed:false, reason: sample.obstruction || 'terrace edge'};
      }
      previous=sample;
    }
    return {allowed:true, height:previous.height};
  }
  return {measure,testStep,bounds,setHallBarrier(r){hallBarrier = r;}};
}

// The paths follow actual traversable surfaces. Spatial interpolation is independent of frame rate.
export function makeRoute(nav) {
  const vertices = [];
  function add(x,z,zone,focus) { vertices.push({x,z,zone,focus}); }
  function arc(radius,start,end,count,zone,focus) {
    for(let i=1;i<=count;i++) {
      const angle = lerp(start,end,i/count);
      add(radius*Math.sin(angle),radius*Math.cos(angle),zone,focus);
    }
  }
  add(0,36.5,'南侧御道','approach');
  add(0,29.5,'南侧御道','approach');
  add(0,22.9,'南侧登阶','approach');
  add(0,17.1,'上层台面','approach');
  add(0,15.35,'上层台面','facade');
  arc(15.35,0,Math.PI,100,'东侧环廊','facade');
  add(0,-18.0,'北侧登阶','out');
  add(0,-28.9,'北侧登阶','out');
  add(0,-30.5,'北侧广场','outer');
  arc(30.5,Math.PI,Math.PI*2,134,'西侧环道','outer');
  add(0,36.5,'返回南侧御道','return');
  const distances = [0];
  for (let i=1;i<vertices.length;i++) {
    const a=vertices[i-1], b=vertices[i];
    distances.push(distances[i-1]+Math.hypot(a.x-b.x,a.z-b.z));
  }
  const length = distances.at(-1);
  function groundPoint(distance) {
    const d=clamp(distance,0,length);
    let lo=0,hi=vertices.length-1;
    while (lo+1<hi) { const mid=(lo+hi)>>1;if (distances[mid]<=d) lo=mid;else hi=mid; }
    const a=vertices[lo],b=vertices[hi],k=clamp((d-distances[lo])/(distances[hi]-distances[lo]),0,1);
    return {x:lerp(a.x,b.x,k),z:lerp(a.z,b.z,k),zone:b.zone,focus:b.focus};
  }
  function sample(t) {
    const normalized=clamp(Number(t)||0,0,1),d=normalized*length;
    const p=groundPoint(d),h=nav.measure(p.x,p.z).height;
    const prev=groundPoint(d-0.9),next=groundPoint(d+0.9);
    const unit=Math.hypot(next.x-prev.x,next.z-prev.z)||1,dx=(next.x-prev.x)/unit,dz=(next.z-prev.z)/unit;
    const r=Math.hypot(p.x,p.z);
    // Gradually direct attention to painted joinery and the triple roof silhouettes.
    const inwardX=-p.x/r,inwardZ=-p.z/r;
    let vx, vz, pitch;
    if (p.focus==='out') {
      // Turn toward the descending stair over the first metres of the north exit.
      const progress=clamp((Math.abs(p.z)-15.35)/5.8,0,1),u=progress*progress*(3-2*progress);
      const turn=-Math.PI*u;
      vx=Math.sin(turn); vz=Math.cos(turn);pitch=lerp(0.18,-0.11,u);
    } else {
      const lookAhead=p.focus==='facade'?0.23:p.focus==='outer'?0.38:0;
      vx=inwardX+dx*lookAhead;vz=inwardZ+dz*lookAhead;
      pitch=p.focus==='facade'?0.27:p.focus==='approach'?0.25:0.18;
      if (p.focus==='outer' && p.z < -26) {
        const progress=clamp((d-(distances[vertices.findIndex(v=>v.focus==='outer')]-1.6))/8,0,1),u=progress*progress*(3-2*progress);
        const endAngle=Math.atan2(vx,vz);
        const angle=lerp(-Math.PI,endAngle,u);
        vx=Math.sin(angle);vz=Math.cos(angle);pitch=lerp(-0.11,0.18,u);
      }
    }
    const vlen=Math.hypot(vx,vz)||1;vx/=vlen;vz/=vlen;
    const eye=[p.x,h+1.63,p.z];
    return {t:normalized,position:eye,target:[p.x+vx*10,eye[1]+Math.tan(pitch)*10,p.z+vz*10],zone:p.zone,ground:h};
  }
  return {sample,vertices,length};
}
