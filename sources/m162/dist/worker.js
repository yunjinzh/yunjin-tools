let engine,geoLoaded=false;
self.onmessage=async({data:m})=>{
  try{
    if(!geoLoaded){await import(m.geo);geoLoaded=true;}
    if(!engine)engine=(async()=>{const mod=await import(m.manifold);const api=await mod.default({locateFile:()=>m.wasm});api.setup();return api;})();
    const result=TerraGeometry.build(await engine,m.req);
    self.postMessage({ok:true,result},[result.vertices.buffer,result.indices.buffer]);
  }catch(e){self.postMessage({ok:false,error:e?.message||String(e)});}
};
