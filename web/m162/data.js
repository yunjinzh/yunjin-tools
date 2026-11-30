/* Terrain Tiles / Mapzen on AWS and © OpenStreetMap contributors (ODbL).
   Coordinates are WGS84. Elevations and building heights are in metres. */
(() => {
  'use strict';
  const terrainRoot = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium';
  const terrainMirror = 'https://elevation-tiles-prod.s3.amazonaws.com/terrarium';
  const osmApi = 'https://api.openstreetmap.org/api/0.6/map.json';
  const overpass = 'https://overpass-api.de/api/interpreter';
  const overpassMirror = 'https://maps.mail.ru/osm/tools/overpass/api/interpreter';
  const terrainCache = new Map();
  const buildingCache = new Map();
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const wrap = (x, n) => ((x % n) + n) % n;
  const rad = Math.PI / 180;
  const tileY = lat => (1 - Math.asinh(Math.tan(lat * rad)) / Math.PI) / 2;
  const tileX = lon => (lon + 180) / 360;
  const lonSpan = ([w, , e]) => e < w ? e + 360 - w : e - w;
  const abortCheck = signal => { if (signal?.aborted) throw new DOMException('操作已取消', 'AbortError'); };
  const remember = (cache, key, value, limit) => {
    if (cache.has(key)) cache.delete(key);
    cache.set(key, value);
    if (cache.size > limit) cache.delete(cache.keys().next().value);
    return value;
  };
  function dimensions(bounds) {
    const lat = (bounds[1] + bounds[3]) / 2;
    return [111320 * Math.cos(lat * rad) * lonSpan(bounds), 111320 * (bounds[3] - bounds[1])];
  }
  function validate(bounds) {
    if (!Array.isArray(bounds) || bounds.length !== 4 || !bounds.every(Number.isFinite))
      throw new Error('经纬度范围无效。');
    const [w, s, e, n] = bounds;
    if (s >= n || w === e || lonSpan(bounds) <= 0 || lonSpan(bounds) > 360 || s < -85.05 || n > 85.05)
      throw new Error('请选择南北纬 85.05° 以内、具有面积的矩形选区。');
  }
  async function get(url, type, signal, timeout = 12000) {
    abortCheck(signal);
    const request = new AbortController();
    const relay = () => request.abort();
    signal?.addEventListener('abort', relay, {once:true});
    const timer = setTimeout(relay, timeout);
    try {
      const response = await fetch(url, {signal:request.signal, credentials:'omit'});
      if (!response.ok) {
        const error = new Error('HTTP ' + response.status);
        error.status = response.status;
        throw error;
      }
      return await response[type]();
    } catch (error) {
      abortCheck(signal);
      if (request.signal.aborted) throw new Error('数据服务超时');
      throw error;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', relay);
    }
  }
  async function pool(items, max, action, signal) {
    let index = 0;
    const result = new Array(items.length);
    const work = async () => {
      while (index < items.length) {
        abortCheck(signal);
        const i = index++;
        result[i] = await action(items[i], i);
      }
    };
    await Promise.all(Array.from({length: Math.min(items.length, max)}, work));
    return result;
  }
  async function decodeTile(blob) {
    let img, url;
    try {
      if (typeof createImageBitmap === 'function') {
        try { img = await createImageBitmap(blob, {colorSpaceConversion:'none', premultiplyAlpha:'none'}); }
        catch { /* Image fallback is supported by older WebKit builds. */ }
      }
      if (!img) {
        img = new Image();
        url = URL.createObjectURL(blob);
        await new Promise((resolve,reject) => {
          img.onload = resolve;
          img.onerror = () => reject(new Error('高程图像无法解码'));
          img.src = url;
        });
      }
      if (img.width !== 256 || img.height !== 256) throw new Error('高程瓦片尺寸无效');
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 256;
      const ctx = canvas.getContext('2d', {willReadFrequently:true});
      ctx.drawImage(img, 0, 0);
      const rgba = ctx.getImageData(0, 0, 256, 256).data;
      const heights = new Float32Array(65536);
      for (let i=0, j=0; i<heights.length; i++, j+=4) {
        const h = rgba[j]*256 + rgba[j+1] + rgba[j+2]/256 - 32768;
        heights[i] = rgba[j+3] && h >= -12000 && h <= 9000 ? h : NaN;
      }
      return heights;
    } finally { if (img?.close) img.close(); if (url) URL.revokeObjectURL(url); }
  }
  async function terrainTile(z, tx, ty, signal) {
    const key = [z,wrap(tx,2**z),ty].join('/');
    if (terrainCache.has(key)) return terrainCache.get(key);
    let image;
    try { image = await get(terrainRoot + '/' + key + '.png', 'blob', signal, 9500); }
    catch (err) {
      abortCheck(signal);
      if (err.status === 404) throw err;
      image = await get(terrainMirror + '/' + key + '.png', 'blob', signal, 7500);
    }
    return remember(terrainCache, key, await decodeTile(image), 64);
  }
  async function sampleTerrain(bounds, cols, rows, z, signal) {
    const n = 2**z, size = n * 256;
    const [w, s,, north] = bounds, east = w + lonSpan(bounds);
    const left = tileX(w)*size-.5, right = tileX(east)*size-.5;
    const yAt = lat => clamp(tileY(lat)*size-.5, 0, size-1.000001);
    const top = yAt(north), bottom = yAt(s);
    const tiles = new Map(), jobs=[];
    for (let ty = Math.floor(top/256); ty <= Math.floor((Math.floor(bottom)+1)/256); ty++)
      for (let tx = Math.floor(left/256); tx <= Math.floor((Math.floor(right)+1)/256); tx++)
        jobs.push([tx,ty]);
    await pool(jobs, 4, async ([tx,ty]) => {
      tiles.set(tx + ',' + ty, await terrainTile(z,tx,ty,signal));
    }, signal);
    const at = (x,y) => tiles.get(Math.floor(x/256) + ',' + Math.floor(y/256))[wrap(y,256)*256+wrap(x,256)];
    const values = new Float32Array(cols*rows);
    for (let j=0; j<rows; j++) {
      const y = yAt(north - (north-s)*j/(rows-1)), iy = Math.floor(y), v = y-iy;
      for (let i=0; i<cols; i++) {
        const x = left+(right-left)*i/(cols-1), ix=Math.floor(x), u=x-ix;
        const a=at(ix,iy), b=at(ix+1,iy), c=at(ix,iy+1), d=at(ix+1,iy+1);
        const h=(a*(1-u)+b*u)*(1-v) + (c*(1-u)+d*u)*v;
        if (!Number.isFinite(h)) throw new Error('选区的高程栅格有缺值');
        values[j*cols+i] = h;
      }
    }
    return {bounds:bounds.slice(),cols,rows,values,zoom:z};
  }
  async function getTerrain(bounds, res, signal) {
    const [width,height] = dimensions(bounds), long=Math.max(width,height);
    const cols = Math.max(2,Math.round(res*width/long)), rows=Math.max(2,Math.round(res*height/long));
    const mercSpan = Math.max(lonSpan(bounds)/360, tileY(bounds[1])-tileY(bounds[3]));
    const zoom = clamp(Math.ceil(Math.log2(res/(256*mercSpan))),0,15);
    try { return await sampleTerrain(bounds,cols,rows,zoom,signal); }
    catch (error) {
      abortCheck(signal);
      if (zoom<1) throw error;
      const dem = await sampleTerrain(bounds,cols,rows,zoom-1,signal);
      dem.coarser = true;
      return dem;
    }
  }

  const samePoint = (a,b) => a[0]===b[0] && a[1]===b[1];
  const closeRing = points => points.length>=4 && samePoint(points[0],points[points.length-1]);
  function assemble(paths) {
    const pending = paths.filter(p=>p && p.length>=2).map(p=>p.slice()), output=[];
    let incomplete=0;
    while (pending.length) {
      let path = pending.pop();
      while (!closeRing(path)) {
        const end=path[path.length-1], start=path[0];
        let found=-1, reversed=false, prepend=false;
        for (let i=0;i<pending.length;i++) {
          const p=pending[i], a=p[0], b=p[p.length-1];
          if (samePoint(end,a)) { found=i; break; }
          if (samePoint(end,b)) { found=i; reversed=true; break; }
          if (samePoint(start,b)) { found=i; prepend=true; break; }
          if (samePoint(start,a)) { found=i; prepend=true; reversed=true; break; }
        }
        if (found<0) break;
        let piece=pending.splice(found,1)[0];
        if (reversed) piece.reverse();
        path = prepend ? piece.slice(0,-1).concat(path) : path.concat(piece.slice(1));
      }
      if (closeRing(path)) output.push(path);
      else incomplete++;
    }
    return {rings:output,incomplete};
  }
  function inside([x,y],ring) {
    let answer=false;
    for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
      const [a,b]=ring[i],[c,d]=ring[j];
      if ((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) answer=!answer;
    }
    return answer;
  }
  function heightInfo(tags) {
    const text = String(tags.height || tags['building:height'] || '').trim();
    let m = NaN;
    const ft = text.match(/^(\d+(?:\.\d+)?)\s*(?:ft|feet|')\s*(?:(\d+(?:\.\d+)?)\s*(?:in|")?)?$/i);
    if (ft) m=Number(ft[1])*.3048 + Number(ft[2]||0)*.0254;
    else if (/^\d+(?:[.,]\d+)?\s*(?:m|metres?|meters?)?$/i.test(text)) m=parseFloat(text.replace(',','.'));
    if (m>0 && m<1200) return {height:m, estimated:false};
    const lv = Number(String(tags['building:levels'] || '').replace(',','.'));
    if (lv>0 && lv<250) return {height:lv*3, estimated:true, byLevels:true};
    return {height:6, estimated:true, byLevels:false};
  }
  function extractOSM(collection) {
    const elements=collection.elements;
    if (!Array.isArray(elements) || collection.remark) throw new Error('建筑数据响应不完整');
    const nodes = new Map(), ways = new Map(), consumed=new Set(), result=[];
    let incomplete=0;
    for (const item of elements) {
      if (item.type==='node') nodes.set(item.id,[item.lon,item.lat]);
      if (item.type==='way') ways.set(item.id,item);
    }
    const extract = obj => {
      if (obj.geometry) {
        if (obj.geometry.some(p => !p || !Number.isFinite(p.lon) || !Number.isFinite(p.lat))) return null;
        return obj.geometry.map(p => [p.lon,p.lat]);
      }
      const ids=obj.nodes;
      if (!ids || !ids.every(id=>nodes.has(id))) return null;
      return ids.map(id=>nodes.get(id));
    };
    for (const rel of elements) {
      if (rel.type!=='relation' || !rel.tags?.building || rel.tags.building==='no' || rel.tags.type!=='multipolygon') continue;
      const members=(rel.members||[]).filter(m=>m.type==='way');
      const paths = role => members.filter(m=>role==='inner' ? m.role==='inner' : m.role==='outer' || !m.role)
        .map(m => m.geometry ? extract(m) : (ways.has(m.ref) ? extract(ways.get(m.ref)) : null));
      const outside = paths('outer'), voids = paths('inner');
      const outer=assemble(outside), inner=assemble(voids);
      if (outside.some(x=>!x) || voids.some(x=>!x) || outer.incomplete || inner.incomplete || !outer.rings.length) {
        incomplete++; continue;
      }
      const info=heightInfo(rel.tags);
      outer.rings.forEach((ring,index) => {
        const holes = inner.rings.filter(h=>inside(h[0],ring));
        result.push({id:'r'+rel.id+'-'+index,rings:[ring,...holes],...info});
      });
      members.forEach(m=>consumed.add(m.ref));
    }
    for (const way of ways.values()) {
      if (consumed.has(way.id) || !way.tags?.building || way.tags.building==='no') continue;
      const ring=extract(way);
      if (!ring || !closeRing(ring)) {incomplete++;continue;}
      result.push({id:'w'+way.id,rings:[ring],...heightInfo(way.tags)});
    }
    return {buildings:result,incomplete};
  }
  async function overpassQuery(bounds,signal,host=overpass) {
    const [w,s,e,n]=bounds;
    const bbox=[s,w,n,e].map(v=>v.toFixed(7)).join(',');
    const query='[out:json][timeout:18];(way["building"]('+bbox+');rel["building"]["type"="multipolygon"]('+bbox+'););out body geom;';
    const json=await get(host+'?data='+encodeURIComponent(query),'json',signal,host===overpass ? 7000 : 12500);
    return extractOSM(json);
  }
  async function osmQuery(bounds, signal, canSplit=true) {
    const query=osmApi+'?bbox='+bounds.map(v=>v.toFixed(7)).join(',');
    try {
      const json = await get(query,'json',signal,16000);
      return extractOSM(json);
    } catch (error) {
      abortCheck(signal);
      if (!canSplit || ![400,413,509].includes(error.status)) throw error;
      const [w,s,e,n]=bounds, x=(w+e)/2, y=(s+n)/2;
      const parts=[[w,s,x,y],[x,s,e,y],[w,y,x,n],[x,y,e,n]];
      const answers=await pool(parts,2,b=>osmQuery(b,signal,false),signal);
      const seen=new Map();
      for(const answer of answers) for(const b of answer.buildings) seen.set(b.id,b);
      return {buildings:[...seen.values()],incomplete:answers.reduce((n,a)=>n+a.incomplete,0)};
    }
  }
  async function getBuildings(bounds,signal) {
    const key=bounds.map(v=>v.toFixed(7)).join(',');
    if(buildingCache.has(key)) return buildingCache.get(key);
    const [width,height]=dimensions(bounds);
    if (width*height>36e6 || Math.max(width,height)>12000)
      throw new Error('建筑查询支持 36 平方公里以内、最长边 12 公里以内的选区');
    const [w,s,e,n]=bounds;
    const left=wrap(w+180,360)-180, right=left+lonSpan(bounds);
    const parts=right>180 ? [[left,s,180,n],[-180,s,right-360,n]] : [[left,s,right,n]];
    const answers=await pool(parts,1,async bbox=>{
      try { return await overpassQuery(bbox,signal); }
      catch (error) {
        abortCheck(signal);
        try { return await overpassQuery(bbox,signal,overpassMirror); }
        catch {
          abortCheck(signal);
          if(width*height>9e6) throw new Error('建筑服务暂时不可用，缩小至 9 平方公里内可启用备用源');
          return await osmQuery(bbox,signal);
        }
      }
    },signal);
    const seen=new Map();
    const centre = w + lonSpan(bounds)/2;
    for(const answer of answers) for(const building of answer.buildings) {
      const rings=building.rings.map(ring=>ring.map(([lon,lat])=>[lon+360*Math.round((centre-lon)/360),lat]));
      seen.set(building.id,{...building,rings});
    }
    return remember(buildingCache,key,{buildings:[...seen.values()],incomplete:answers.reduce((n,a)=>n+a.incomplete,0)},8);
  }
  async function load({bounds, mode='city',resolution=128,signal,onProgress=()=>{}}) {
    validate(bounds);
    const res=clamp(Math.round(Number(resolution)||128),8,512);
    abortCheck(signal);
    onProgress(mode==='city'?'正在读取建筑轮廓与高程…':'正在读取真实地表高程…');
    const answers = await Promise.allSettled([getTerrain(bounds,res,signal), mode==='city' ? getBuildings(bounds,signal) : Promise.resolve(null)]);
    abortCheck(signal);
    const [heights,features]=answers, sources=[],warnings=[];
    const buildings=features.status==='fulfilled' ? (features.value?.buildings||[]) : [];
    let dem;
    if (heights.status==='fulfilled') {
      dem=heights.value;
      sources.push('Mapzen Terrain Tiles / AWS');
      if (dem.coarser) warnings.push('高精度瓦片未取得，已采用低一级的真实地形数据。');
    } else if (buildings.length) {
      dem={bounds:bounds.slice(),cols:2,rows:2,values:[0,0,0,0],flatFallback:true};
      warnings.push('高程服务不可用，本模型使用水平底板承托建筑。');
    } else {
      throw new Error(mode==='city'?'此范围未取得可建模的地形或建筑。请缩小选区或稍后重试。':'无法取得此范围的高程。请检查网络或更换选区后重试。');
    }
    if(mode==='city') {
      if (features.status==='rejected') warnings.push('未载入建筑，本次仅生成地形。'+(features.reason?.message?.startsWith('建筑')?features.reason.message+'。':''));
      else {
        sources.push('© OpenStreetMap contributors (ODbL)');
        if (!buildings.length) warnings.push('公开数据中未找到此选区的建筑轮廓，本次仅生成地形。');
        if(features.value.incomplete) warnings.push('部分轮廓不完整，已略过。');
        const byLevels=buildings.filter(b=>b.estimated&&b.byLevels).length;
        const byDefault=buildings.filter(b=>b.estimated&&!b.byLevels).length;
        if (byLevels || byDefault) {
          const parts=[];
          if(byLevels) parts.push(byLevels+' 个轮廓按每层 3 m 估高');
          if(byDefault) parts.push(byDefault+' 个无高度与层数的轮廓按 6 m 示意');
          warnings.push(parts.join('，')+'。');
        }
      }
    }
    return {dem,buildings,sources,warnings};
  }
  window.AtlasData = Object.freeze({load});
})();
