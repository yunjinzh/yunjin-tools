// Keep the full quality GLB while respecting static hosts' per-file limits.
export async function loadPalaceAsset(loader,onProgress){
  const base=new URL('./assets/',location.href);
  const response=await fetch(new URL('model-manifest.json?v=detail-2',base),{cache:'no-cache'});
  if(!response.ok)throw new Error(`Model manifest: HTTP ${response.status}`);
  const manifest=await response.json();let loaded=0;
  const buffers=await Promise.all(manifest.chunks.map(async chunk=>{
    const partUrl=new URL(chunk.url,base);partUrl.searchParams.set('v',manifest.sha256.slice(0,16));
    const res=await fetch(partUrl);
    if(!res.ok)throw new Error(`Model part: HTTP ${res.status}`);
    const bytes=await res.arrayBuffer();
    if(bytes.byteLength!==chunk.bytes)throw new Error('Incomplete model part');
    loaded+=bytes.byteLength;onProgress({loaded,total:manifest.byteLength});
    return bytes;
  }));
  const packed=new Uint8Array(manifest.byteLength);let offset=0;
  for(let i=0;i<buffers.length;i++){
    packed.set(new Uint8Array(buffers[i]),offset);offset+=buffers[i].byteLength;buffers[i]=null;
  }
  if(offset!==manifest.byteLength)throw new Error('Incomplete model');
  if(crypto.subtle){
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',packed)),x=>x.toString(16).padStart(2,'0')).join('');
    if(hash!==manifest.sha256)throw new Error('Model checksum mismatch');
  }
  const gltf=await loader.parseAsync(packed.buffer,base.href);
  const downloadUrl=URL.createObjectURL(new Blob([packed],{type:'model/gltf-binary'}));
  return {gltf,downloadUrl};
}
