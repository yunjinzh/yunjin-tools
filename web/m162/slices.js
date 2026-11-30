(function(){
function contours(mesh,z){
 const {vertices:v,indices:t}=mesh,segments=[],nodes=[],lookup=new Map(),near=1e5;
 function vertex(x,y){const key=Math.round(x*near)+','+Math.round(y*near);let idx=lookup.get(key);if(idx===undefined){idx=nodes.length;nodes.push({x,y,edges:[]});lookup.set(key,idx);}return idx;}
 for(let i=0;i<t.length;i+=3){const ids=[t[i]*3,t[i+1]*3,t[i+2]*3],cut=[];
  for(let k=0;k<3;k++){const a=ids[k],b=ids[(k+1)%3],za=v[a+2],zb=v[b+2];if((za<=z)===(zb<=z))continue;
   const f=(z-za)/(zb-za);cut.push(vertex(v[a]+f*(v[b]-v[a]),v[a+1]+f*(v[b+1]-v[a+1])));}
  if(cut.length===2&&cut[0]!==cut[1]){const edge=segments.length;segments.push(cut);nodes[cut[0]].edges.push(edge);nodes[cut[1]].edges.push(edge);}
 }
 const used=new Uint8Array(segments.length),loops=[];let open=0;
 for(let i=0;i<segments.length;i++){if(used[i])continue;const first=segments[i][0],path=[nodes[first]];let at=first,edge=i;
  while(edge!==undefined&&!used[edge]){used[edge]=1;const ends=segments[edge];at=ends[0]===at?ends[1]:ends[0];path.push(nodes[at]);if(at===first)break;edge=nodes[at].edges.find(id=>!used[id]);}
  if(at===first&&path.length>3)loops.push(path);else open++;
 }
 return {loops,open};
}
function show(model,openDialog){
 openDialog('分层轮廓预览','<div class="sliceBar"><label for="layerH">切片层高</label><select id="layerH"><option value=".12">0.12 mm</option><option value=".16">0.16 mm</option><option value=".2" selected>0.20 mm</option><option value=".28">0.28 mm</option></select></div><canvas id="sliceCanvas" width="680" height="415"></canvas><div class="sliceBar"><strong id="sliceCount"></strong><span id="sliceZ" class="mono"></span></div><input id="layerAt" type="range" aria-label="选择预览层" min="1" step="1"><p id="sliceInfo"></p><p>俯视截面取自当前模型。浅绿色为该高度的实体范围，可用来检查首层、楼顶和细小轮廓。</p>');
 const $=id=>document.getElementById(id),layer=$('layerAt'),step=$('layerH');let raf=0;
 function render(){const h=+step.value,total=Math.ceil(model.stats.dz/h);layer.max=total;const nth=Math.max(1,Math.min(total,+layer.value)),z=Math.min(model.stats.dz-.00001,(nth-.5)*h);const {loops,open}=contours(model,z);
  const el=$('sliceCanvas'),ctx=el.getContext('2d'),w=el.width,H=el.height,{dx,dy}=model.stats,sc=Math.min((w-90)/dx,(H-55)/dy),cx=(w-dx*sc)/2,cy=(H+dy*sc)/2;
  ctx.fillStyle='#111c20';ctx.fillRect(0,0,w,H);ctx.lineWidth=1;ctx.strokeStyle='#2a393d';for(let x=w/2%26;x<w;x+=26){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}for(let y=H/2%26;y<H;y+=26){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
  ctx.setLineDash([5,4]);ctx.strokeStyle='#677a74';ctx.strokeRect(cx,cy-dy*sc,dx*sc,dy*sc);ctx.setLineDash([]);ctx.fillStyle='#81c9aa';ctx.strokeStyle='#b6edd2';ctx.beginPath();
  for(const ring of loops){ctx.moveTo(cx+ring[0].x*sc,cy-ring[0].y*sc);for(let i=1;i<ring.length;i++)ctx.lineTo(cx+ring[i].x*sc,cy-ring[i].y*sc);ctx.closePath();}
  ctx.fill('evenodd');ctx.lineWidth=1;ctx.stroke();$('sliceCount').textContent='第 '+nth+' / '+total+' 层';$('sliceZ').textContent='Z '+z.toFixed(2)+' mm';layer.style.setProperty('--pct',100*(nth-1)/Math.max(1,total-1)+'%');$('sliceInfo').textContent=loops.length+' 条闭合截面轮廓'+(open?'，另有 '+open+' 条数值精度范围内的未闭合截线。':'。');}
 layer.max=Math.ceil(model.stats.dz/+step.value);layer.value=1;render();
 layer.oninput=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(render);};step.onchange=()=>{layer.value=1;render();};
}
window.TerraSlices={show,contours};
})();
