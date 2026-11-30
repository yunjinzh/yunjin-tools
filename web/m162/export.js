(function(root){
  const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  function stl(model){
    const {vertices:v,indices:t}=model,buf=new ArrayBuffer(84+50*t.length/3),view=new DataView(buf);new Uint8Array(buf,0,80).set(new TextEncoder().encode('Terraforma | millimetres | Z up'));view.setUint32(80,t.length/3,true);
    let j=84;const write=x=>{view.setFloat32(j,x,true);j+=4;};
    for(let i=0;i<t.length;i+=3){const a=t[i]*3,b=t[i+1]*3,c=t[i+2]*3;const u=[v[b]-v[a],v[b+1]-v[a+1],v[b+2]-v[a+2]],z=[v[c]-v[a],v[c+1]-v[a+1],v[c+2]-v[a+2]];
      const normal=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]],den=Math.hypot(...normal)||1;normal.forEach(n=>write(n/den));for(const k of [a,b,c]){write(v[k]);write(v[k+1]);write(v[k+2]);}j+=2;}
    return new Uint8Array(buf);
  }
  function threeMF(model,meta){
    const {vertices:v,indices:t}=model,xml=['<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="zh-CN" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Title">'+escape(meta.name)+'</metadata><metadata name="Application">Terraforma</metadata><metadata name="Description">'+escape(meta.description)+'</metadata><resources><basematerials id="1"><base name="'+escape(meta.material)+'" displaycolor="'+escape(meta.hex.toUpperCase())+'FF"/></basematerials><object id="2" type="model" name="'+escape(meta.name)+'" pid="1" pindex="0"><mesh><vertices>'];
    for(let i=0;i<v.length;i+=3)xml.push('<vertex x="'+v[i]+'" y="'+v[i+1]+'" z="'+v[i+2]+'"/>');
    xml.push('</vertices><triangles>');
    for(let i=0;i<t.length;i+=3)xml.push('<triangle v1="'+t[i]+'" v2="'+t[i+1]+'" v3="'+t[i+2]+'"/>');
    xml.push('</triangles></mesh></object></resources><build><item objectid="2"/></build></model>');
    const enc=s=>new TextEncoder().encode(s);
    return fflate.zipSync({'[Content_Types].xml':enc('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),'_rels/.rels':enc('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="model" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel" Target="/3D/3dmodel.model"/></Relationships>'),'3D/3dmodel.model':enc(xml.join(''))},{level:4});
  }
  root.TerraExport={stl,threeMF};
})(globalThis);
