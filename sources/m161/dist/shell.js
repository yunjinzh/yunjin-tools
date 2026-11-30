/* Permanent architecture for the Landscape Archive. All coordinates are in metres. */
(function () {
  'use strict';
  const paintings = new Map();

  function prng(seed) {
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function canvasFor(name, w, h, paint) {
    if (paintings.has(name)) return paintings.get(name);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    paint(c.getContext('2d'), w, h);
    paintings.set(name, c);
    return c;
  }

  function finish(name, kind) {
    return canvasFor(name, 512, 512, (g, w, h) => {
      const random = prng(kind === 'wood' ? 771 : 4330);
      const im = g.createImageData(w, h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const u = x * 2 * Math.PI / w, v = y * 2 * Math.PI / h;
        const grass = kind === 'wood' ?
          5 * Math.cos(u * 28 + Math.sin(v) * 1.5) + 6 * Math.sin(u * 73 + Math.cos(v * 2) * 1.2) :
          2.4 * Math.sin(u * 2.2 + 3 * Math.sin(v)) + 2 * Math.cos(v * 5 + Math.sin(u * 3));
        const k = 231 + grass + (random() - 0.5) * (kind === 'wood' ? 13 : 11);
        const i = (y * w + x) * 4;
        im.data[i] = k + 3; im.data[i + 1] = k + 1; im.data[i + 2] = k - 2; im.data[i + 3] = 255;
      }
      g.putImageData(im, 0, 0);
      if (kind === 'stone') {
        for (let i = 0; i < 2900; i++) {
          const x = random() * w, y = random() * h, r = 0.35 + random() * 1.6;
          g.fillStyle = random() > .4 ? 'rgba(98,91,78,.15)' : 'rgba(255,250,237,.45)';
          g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * 1.45, y + .1);
          g.lineTo(x - .3, y + .55 * r); g.lineTo(x - .9 * r, y); g.fill();
        }
      } else if (kind === 'plaster') {
        for (let i = 0; i < 450; i++) {
          const x = random() * w, y = random() * h;
          g.fillStyle = 'rgba(153,137,118,.045)'; g.fillRect(x, y, 3 + random() * 36, random() * 1.7);
        }
      }
    });
  }

  function oculusPainting() {
    return canvasFor('oculus-view', 1024, 768, (g, w, h) => {
      const sky = g.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#98a9ae'); sky.addColorStop(.38, '#d6d2bd');
      sky.addColorStop(.62, '#ffd6a0'); sky.addColorStop(.99, '#929d90');
      g.fillStyle = sky; g.fillRect(0, 0, w, h);
      const sun = g.createRadialGradient(w*.32,h*.44,0,w*.32,h*.44,w*.38);
      sun.addColorStop(0,'rgba(255,243,194,.89)'); sun.addColorStop(.2,'rgba(255,217,158,.24)');
      sun.addColorStop(1,'rgba(255,222,157,0)');g.fillStyle=sun;g.fillRect(0,0,w,h);
      const hills = ['#d3c9ac','#b9b7a4','#9da99c','#84978c','#647f75','#526f63'];
      for (let i = 0; i < hills.length; i++) {
        g.beginPath();g.moveTo(0,h);
        for (let x=0;x<=w+4;x+=3) {
          const s=x/w;
          const a=Math.sin(s*7.2+i*1.4)*.050+Math.sin(s*19.3+i*2.9)*.022+Math.sin(s*43.1+i*.52)*.012;
          g.lineTo(x,h*(.52+i*.068+a));
        }
        g.lineTo(w,h);g.closePath();g.fillStyle=hills[i];g.fill();
      }
    });
  }

  function stamp(name) {
    const side = name === 'sun' ? 512 : 256;
    return canvasFor('stamp-'+name, side, side, (g,w,h) => {
      if (name === 'sun') {
        const ss = [0, 0.22, 0.46, 0.72, 1];
        ss.slice(0,-1).forEach((a,i) => {
          g.save();
          g.beginPath();
          g.moveTo(w*(.04+ss[i]*.58),h*.04);g.lineTo(w*(.04+ss[i+1]*.58-.012),h*.04);
          g.lineTo(w*(.38+ss[i+1]*.58-.012),h*.96);g.lineTo(w*(.38+ss[i]*.58),h*.96);
          g.closePath();g.clip();
          const c=g.createLinearGradient(0,h*.04,0,h*.96);
          c.addColorStop(0,'rgba(255,234,188,0)');c.addColorStop(.18,'rgba(255,231,173,.73)');
          c.addColorStop(.68,'rgba(255,233,192,.56)');c.addColorStop(1,'rgba(255,240,205,0)');
          g.fillStyle=c;g.fillRect(0,0,w,h);g.restore();
        });
      } else {
        const g1 = g.createRadialGradient(w*.5, h*.50, 3, w*.5, h*.50, w*.5);
        const shadow=name==='shadow';
        g1.addColorStop(0,shadow?'rgba(31,27,22,.68)':'rgba(255,231,188,.85)');
        g1.addColorStop(.52,shadow?'rgba(42,37,29,.38)':'rgba(255,216,152,.42)');
        g1.addColorStop(1,shadow?'rgba(31,27,22,0)':'rgba(255,221,167,0)');
        g.fillStyle=g1;g.fillRect(0,0,w,h);
      }
    });
  }

  window.buildGalleryShell = function (T, scene, config) {
    const length=Math.max(11,Number(config.length)||23);
    const fz=4.18, bz=-length, depth=fz-bz, mid=(fz+bz)/2, ceiling=5.55;
    const slots=config.slots||[];
    const root=new T.Group();root.name='Permanent gallery architecture';scene.add(root);
    const ownedTextures=[], ownedMaterials=[], ownedGeometries=[];
    function texture(c, wrap=true) {
      const t=new T.CanvasTexture(c);
      t.colorSpace=T.SRGBColorSpace || 'srgb';
      if(wrap){t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;}
      t.anisotropy=2;
      ownedTextures.push(t);return t;
    }
    const stone=texture(finish('limestone','stone'));
    const chalk=texture(finish('limewash','plaster'));
    const veneer=texture(finish('woodgrain','wood'));
    function mat(color, roughness=.85, metalness=0, map, options={}) {
      const m=new T.MeshStandardMaterial(Object.assign({color,roughness,metalness,map:map||null},options));ownedMaterials.push(m);return m;
    }
    function flat(color,options={}) {
      const m=new T.MeshBasicMaterial(Object.assign({color},options));ownedMaterials.push(m);return m;
    }
    const floor=mat('#a99f85',.69,.04,stone);
    const plaster=mat('#beb399',.93,0,chalk);
    const sideReveal=mat('#786d59',.87,.02,chalk);
    const timber=mat('#755034',.70,.015,veneer);
    const oakEdge=mat('#977253',.65,.04,veneer);
    const bronze=mat('#907757',.50,.39);
    const dark=mat('#343a34',.83,.08);
    const pad=mat('#5e5a45',.85,0,chalk);
    const accent=new T.Color(config.accent||'#788577');
    const feature=mat(new T.Color('#45534a').lerp(accent,.18),.88,.025,chalk);
    const ceilingMat=mat('#494b40',.92,0,chalk);
    const seams=mat('#827965',.88,.02);
    const glass=flat('#dae0d3');
    const lightStrip=flat('#ffe0a6');
    const paleStone=mat('#cbbfa2',.76,.03,stone);
    const shadedMetal=mat('#504f43',.63,.24);
    const allBatches=new Map(),planeBatches=new Map();
    function writeBatch(collection,material,vertices,normals,uvs,indices) {
      let b=collection.get(material);
      if(!b){b={v:[],n:[],u:[],idx:[]};collection.set(material,b);}
      const base=b.v.length/3; b.v.push(...vertices);b.n.push(...normals);b.u.push(...uvs);
      for (const i of indices)b.idx.push(base+i);
    }
    function quad(material,a,b,c,d,n,uw,vh,collection=allBatches) {
      writeBatch(collection,material,[...a,...b,...c,...d],[...n,...n,...n,...n],[0,0,uw,0,uw,vh,0,vh],[0,1,2,0,2,3]);
    }
    function block(m,x,y,z,sx,sy,sz) {
      const X=x-sx/2,Y=y-sy/2,Z=z-sz/2, U=x+sx/2,V=y+sy/2,W=z+sz/2;
      const k=.56;
      quad(m,[X,Y,W],[U,Y,W],[U,V,W],[X,V,W],[0,0,1],sx*k,sy*k);
      quad(m,[U,Y,Z],[X,Y,Z],[X,V,Z],[U,V,Z],[0,0,-1],sx*k,sy*k);
      quad(m,[U,Y,W],[U,Y,Z],[U,V,Z],[U,V,W],[1,0,0],sz*k,sy*k);
      quad(m,[X,Y,Z],[X,Y,W],[X,V,W],[X,V,Z],[-1,0,0],sz*k,sy*k);
      quad(m,[X,V,W],[U,V,W],[U,V,Z],[X,V,Z],[0,1,0],sx*k,sz*k);
      quad(m,[X,Y,Z],[U,Y,Z],[U,Y,W],[X,Y,W],[0,-1,0],sx*k,sz*k);
    }
    function flush(batches,n) {
      for(const [m,b] of batches) {
        const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.v,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));g.setIndex(b.idx);
        g.computeBoundingSphere();ownedGeometries.push(g);
        const mesh=new T.Mesh(g,m);mesh.name=n;root.add(mesh);
      }
    }
    function makeMesh(g,m,x,y,z) {
      ownedGeometries.push(g);const o=new T.Mesh(g,m);o.position.set(x,y,z);root.add(o);return o;
    }
    function decal(which,opacity) {
      return flat(0xffffff,{map:texture(stamp(which),false),transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.1});
    }
    const softShadow=decal('shadow',.62), floorSun=decal('sun',.38), wash=decal('glow',.29);
    function floorPrint(m,x,z,w,d,offset=.008) {
      quad(m,[x-w/2,offset,z+d/2],[x+w/2,offset,z+d/2],[x+w/2,offset,z-d/2],[x-w/2,offset,z-d/2],[0,1,0],1,1,planeBatches);
    }
    function wallPrint(x,z,w,y,hh) {
      if(x<0)quad(wash,[x,y-hh/2,z+w/2],[x,y-hh/2,z-w/2],[x,y+hh/2,z-w/2],[x,y+hh/2,z+w/2],[1,0,0],1,1,planeBatches);
      else quad(wash,[x,y-hh/2,z-w/2],[x,y-hh/2,z+w/2],[x,y+hh/2,z+w/2],[x,y+hh/2,z-w/2],[-1,0,0],1,1,planeBatches);
    }
    // Stone underfoot, board-set walls, and a continuous skirting with a recessed bronze cap.
    block(floor,0,-.10,mid,14.38,.195,depth+.4);
    for(let x=-6;x<7;x+=1.5)block(seams,x,.0001,mid,.009,.002,depth);
    for(let i=0;i<10;i++){
      for(let z=bz+(i%2)*1.13+.54;z<fz;z+=2.26){
        block(seams,-6.75+i*1.5,.0002,z,1.49,.002,.010);
      }
    }
    for(const s of [-1,1]) {
      block(plaster,s*7.12,2.30,mid,.24,4.60,depth);
      block(sideReveal,s*6.996,.161,mid,.03,.31,depth);
      block(bronze,s*6.968,.319,mid,.028,.018,depth);
      block(dark,s*7.08,4.40,mid,.30,.34,depth);
      block(oakEdge,s*6.93,4.24,mid,.045,.045,depth);
      block(glass,s*7.09,4.86,mid,.12,.67,depth);
      block(ceilingMat,s*7.07,5.41,mid,.18,.48,depth);
      block(shadedMetal,s*6.95,4.57,mid,.15,.07,depth);
      for(let z=bz+.2;z<fz;z+=1.48)block(shadedMetal,s*7.00,4.87,z,.12,.69,.042);
      for(let z=bz+.4;z<fz;z+=4.44)block(sideReveal,s*6.985,2.2,z,.015,4.03,.014);
      block(bronze,s*5.83,.002,mid,.026,.005,depth);
      block(dark,s*5.05,4.98,mid,.06,.055,depth);
    }
    block(ceilingMat,0,ceiling+.13,mid,14.38,.28,depth+.2);
    // Two bands of translucent ceiling light. The interrupted fins make the changing natural
    // light legible as one moves down the hall, while the ceiling reads as a single assembly.
    for(const s of [-1,1]){
      block(glass,s*2.69,5.525,mid,.91,.045,depth);
      for(const dx of [-.49,.49])block(bronze,s*2.69+dx,5.47,mid,.05,.13,depth);
    }
    for(let z=fz-.25;z>bz;z-=.49){
      block(timber,0,5.40,z,4.17,.22,.075);
      block(oakEdge,0,5.282,z,4.17,.022,.076);
      for(const s of [-1,1]){
        block(timber,s*5.15,5.39,z,3.96,.25,.076);
        block(oakEdge,s*5.15,5.258,z,3.96,.018,.076);
      }
    }
    for(let z=fz-.9;z>bz;z-=3.94){
      for(const s of [-1,1])block(dark,s*2.69,5.48,z,.94,.095,.06);
    }
    // Quiet light pools integrate the cards with their actual wall, not a HUD layer.
    for(const slot of slots) {
      const s=slot.side==='left'||slot.x<0?-1:1,z=slot.z;
      wallPrint(s*6.98,z,4.6,2.61,3.64);
      for(const d of [-.77,.77]){
        const x=s*5.05;
        block(bronze,x,4.85,z+d,.042,.26,.042);
        block(dark,x+s*.055,4.68,z+d,.20,.14,.165);
        block(lightStrip,x+s*.07,4.602,z+d,.13,.012,.101);
      }
    }
    // Sun traces and the low, floating reading benches never cross the central walking line.
    for(let z=1.1;z>bz+2.9;z-=7.88)floorPrint(floorSun,-1.36,z,11.0,5.67);
    const benches=[];
    for(let z=-4.0;z>bz+4.65;z-=10.20) {
      const x=1.62;
      floorPrint(softShadow,x,z,1.80,3.83);
      block(oakEdge,x,.40,z,.69,.13,2.38);
      block(pad,x,.488,z,.666,.07,2.35);
      for(const dz of [-.82,.82]) {
        block(dark,x,.185,z+dz,.40,.37,.083);
        block(bronze,x,.051,z+dz,.59,.042,.23);
      }
      benches.push({x,z,halfX:.38,halfZ:1.2});
    }
    // Portal wall. Its landscape painting is baked into the glazing, so it also functions
    // offline without environment maps or a second render pass.
    block(feature,0,2.88,bz-.16,14.36,5.76,.36);
    block(plaster,0,2.85,fz+.15,14.35,5.70,.28);
    block(sideReveal,0,.18,fz-.006,14.00,.36,.028);
    block(bronze,0,.365,fz-.018,14.00,.025,.033);
    const moonY=3.13,moonZ=bz+.06;
    const vistaTex=texture(oculusPainting(),false);
    const vistaMat=flat(0xffffff,{map:vistaTex});
    makeMesh(new T.CircleGeometry(2.04,112),vistaMat,0,moonY,moonZ+.035);
    makeMesh(new T.RingGeometry(2.025,2.075,112),bronze,0,moonY,moonZ+.043);
    makeMesh(new T.RingGeometry(2.078,2.125,112),sideReveal,0,moonY,moonZ+.032);
    for(const s of [-1,1]){
      for(let i=0;i<9;i++)block(timber,s*(3.02+i*.385),2.79,bz+.096,.093,5.48,.14);
      block(bronze,s*2.73,2.78,bz+.069,.025,5.48,.075);
    }
    // A cast topographic study: each course has an irregular shoreline and a different
    // summit offset. The common mesh keeps all laminae in one draw call.
    const plinthZ=bz+2.25;
    floorPrint(softShadow,0,plinthZ,6.15,3.0);
    block(shadedMetal,0,.082,plinthZ,3.86,.16,1.65);
    block(paleStone,0,.43,plinthZ,4.10,.58,1.80);
    block(bronze,0,.739,plinthZ,4.13,.034,1.83);
    const coast=[],normals=[],colors=[];
    const edgeDark=new T.Color('#aa8756'),topLight=new T.Color('#cab18a');
    const courses=24,points=86,levelH=.055;
    function ridge(level,j,y) {
      const u=(level+.34)/courses,a=-j*2*Math.PI/points;
      const t=Math.pow(Math.max(.001,1-u),.68);
      const undulation=1+.16*Math.cos(3*a+.41+level*.039)+.071*Math.sin(5*a-.8)+.038*Math.sin(9*a+.1);
      return new T.Vector3(1.74*t*undulation*Math.cos(a)+.42*u-.11,y, .72*t*undulation*Math.sin(a)-.17*u+plinthZ);
    }
    function tri(a,b,c,color) {
      const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
      for(const v of [a,b,c]){coast.push(v.x,v.y,v.z);normals.push(n.x,n.y,n.z);colors.push(color.r,color.g,color.b);}
    }
    for(let l=0;l<courses;l++) {
      const h=.775+l*levelH,upper=h+levelH*.79;
      const face=topLight.clone().offsetHSL(0,0,.024*Math.sin(l*.48));
      const edge=edgeDark.clone().offsetHSL(0,0,.027*Math.cos(l));
      const center=new T.Vector3(.42*l/courses-.11,upper,plinthZ-.17*l/courses);
      for(let j=0;j<points;j++){
        const a=ridge(l,j,h),b=ridge(l,(j+1)%points,h);
        const u=a.clone();u.y=upper;const v=b.clone();v.y=upper;
        tri(center,u,v,face);tri(a,b,v,edge);tri(a,v,u,edge);
      }
    }
    const mountain=new T.BufferGeometry();mountain.setAttribute('position',new T.Float32BufferAttribute(coast,3));mountain.setAttribute('normal',new T.Float32BufferAttribute(normals,3));mountain.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    const ridgeMaterial=mat(0xffffff,.81,.08,null,{vertexColors:true,side:T.DoubleSide});
    const earth=makeMesh(mountain,ridgeMaterial,0,0,0);earth.name='Stratified contour study';
    flush(allBatches,'Architectural fabric');flush(planeBatches,'Baked indirect light');
    const ambient=new T.HemisphereLight('#fff0d2','#999d8a',1.28);root.add(ambient);
    const sun=new T.DirectionalLight('#ffdfac',1.40);sun.position.set(-5.7,9.3,bz+2);sun.target.position.set(2.2,0,bz+9.2);root.add(sun,sun.target);
    const bounce=new T.DirectionalLight('#d7e6de',.67);bounce.position.set(8,4,0);bounce.target.position.set(-2.6,1.7,-4);root.add(bounce,bounce.target);
    return {
      root, benches, end:{x:0,z:plinthZ,halfX:2.05,halfZ:.90},
      dispose() {
        if(root.parent)root.parent.remove(root);
        for (const g of ownedGeometries)g.dispose();
        for (const m of ownedMaterials)m.dispose();
        for (const t of ownedTextures)t.dispose();
      }
    };
  };
})();
