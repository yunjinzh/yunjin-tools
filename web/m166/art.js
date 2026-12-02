"use strict";
const Art=(()=>{
 const ink="#543a45",cream="#fff6cf",pink="#fb8fa7",rose="#dc6079",green="#6fad7b",gold="#ffc84f";
 const cv=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
 function painter(c){return {r:(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},p:(points,k)=>{ // scanline polygons preserve the pixel grid
  let ys=points.map(p=>p[1]),lo=Math.floor(Math.min(...ys)),hi=Math.ceil(Math.max(...ys));c.fillStyle=k;
  for(let y=lo;y<hi;y++){let hit=[];for(let i=0,j=points.length-1;i<points.length;j=i++){let a=points[j],b=points[i],z=y+.5;if((a[1]>z)!=(b[1]>z))hit.push(a[0]+(z-a[1])*(b[0]-a[0])/(b[1]-a[1]))}hit.sort((a,b)=>a-b);for(let i=0;i<hit.length;i+=2){const x=Math.round(hit[i]);c.fillRect(x,y,Math.max(0,Math.round(hit[i+1])-x),1)}}}}}
 const glyph={
 spring:["........OO.........",".......OrrO........",".......OGGO........",".....OOyyyyOO......","....OyhyyyyYYO.....","...OyhyyyyyyYYO....","...OyhyyyyyyYYO....","..OyyyyyyyyyYYYO...","..OYYYYYYYYYYYYO...",".OOwwRRwwRRwwRROO..",".OOOOOOOOOOOOOOOO..",".....OiiiiiOO......","......OOiiOO.......","......OiiOO........",".....OOiiiiiO......",".....OiiiOOOO......","....OOOOOOOOOO.....","...OYYyyyyyyYYO....","...OOOOOOOOOOOO...."],
 rocket:["........OO.........",".......OrrO........","......ORhRrO.......",".....ORhRRrrO......","....ORhRRRRrrO.....","....OGgGGggGGO.....","....OwwhhwwwcO.....","....OwOllLOwcO.....","....OwOllLOwcO.....","...OOwwOOOwwcOO....","..OrOwwwwwwwcOrO...",".ORrOwwwwwwwcORrO..",".OrOOccccccccOOrO..",".OO..OOOOOOOO..OO..","......OYYYYO.......",".......OyyO........",".......OyyO........","........OO........."],
 shield:["......OOOOOO......","....OOwwwwwlOO....","...OwwwllwwwllO...","..OwwwwwwwwlwllO..",".OwwwwwwwwwwwlllO.",".OwwwwwOOOwwwlllO.","OllwwOOyyOOwwllllO","OllwOyyyyyyOwlLllO","OllwOyhyYYYOwlLllO","OlllOyyyYYYOllLllO",".OlllOYYYOOllLLlO.",".OllllOOOllllLLlO.","..OlllllllllLLlO..","...OlllLLLLLLLO...","....OOllllllOO....","......OOOOOO......"],
 magnet:["..................","..OOOOO....OOOOO..","..OwwwO....OwwwO..","..OwwwO....OwwwO..","..OcccO....OcccO..","..OrrrO....OlllO..","..ORRrO....OllLO..","..ORhrO....OllLO..","..ORhrO....OllLO..","..ORhrOO..OOllLO..","...ORhrrOOlllLO...","...ORRrrllllLLO...","....ORRrrllLLO....",".....OrrrLLLO.....","......OOOOOO......",".................."],
 berry:[".......GG......","....GGgG.Gg....",".....gGggG.....","...OOOGGGOOO...","..ORRRgRRrrrO..",".ORhRRRRRrRrrO.",".ORhRyhRRyrrrO.",".ORRRRRRRRrrrO.",".ORyRRRyRRryrO.","..ORRRRRRrrrrO.","..ORRyRRyrrrO..","...ORRRRrrrO...","....OryrrrO....",".....OrrrO.....","......OOO......"],
 flag:["...OO..........","..OyyO.........","...OO.OOOOOO...","...OiORRRhhRO..","...OiORhhRRRO..","...OiORRRhhRO..","...OiOhhhRRRO..","...OiOOOOOOOO..","...OiO.........","...OiO.........","...OiO.........","...OiO.........",".OOgggOO.......","OggGGgggO......","OOOOOOOOO......"],
 calendar:["...OO.....OO....","..OiiO...OiiO...","..OiiOOOOOiiOO..",".OrOOrrrrrOOrrO.",".OrRRRRRRRRRrrO.",".OOOOOOOOOOOOOO.",".OwwwwwwwwwwwhO.",".OwllwwwwwwlwhO.",".OwwwwwywwwlwhO.",".OwllwyyywwwlhO.",".OwwwwwywwllwhO.",".OwllwwwwwllwhO.",".OhwwwwwwwwwhhO.",".OOhhhhhhhhhOO..","..OOOOOOOOOOO..."],
 coin:["....OOOO....","..OOyyyyOO..",".OyyhhyYYYO.",".OyhYYYyyYO.","OyhyYyyIyYYO","OyhyYyyIyYYO","OyhyYyyIyYYO","OyyhyYYyYYYO",".OyhhyyYYYO.",".OyyyyyYYYO.","..OOYYYYOO..","....OOOO...."],
 shard:[".......OO....","......OwwO...",".....OwllwO..","....OwllLLwO.","...OwllllLLO.","..OwnnnnLLLO.",".OwwnnhnLLO..","OwwwwnnLLO...","OhhnnnLLO....",".OnnnLLO.....","..OnLLO......","...OOO......."],
 key:["..OOOOOOOOOOOOOOO..",".OwwwwwwwwwwwwwwcO.",".OwwwwwwwwwwwwwwcO.",".OwwcwwwwwwwwcwwcO.",".OwwccccccccccwwcO.",".OwwwwwwwwwwwwwwcO.","OiiOOOOOOOOOOOOOiiO","OiiiiiiiiiiiiiiiiiO",".OOOOOOOOOOOOOOOOO."],
 pad:["...OOOO.....OOOO...","..OwwwcOOOOOcwwwO..",".OwwIIwwwwwwwwRwwO.",".OwIIIIwwiiwwRwywO.","OwwwIIwwwwwwwwwwwwO","OwwwwwwwOOOwwwwwwwO","OwwwwOOO...OOOwwwwO",".OOOO.........OOOO."],
 boot:[".....OOOOOO...",".....OwwhhO...","....OwwwwwO...","...OwwIIwwOO..","..OwwwIIwwwwO.",".OhhhhhhhhhhO.",".OOOOOOOOOOOO."],
 trophy:["...OOOOOOO...","OOOOyyyyyOOOO","OyOOyyhyOOOyO","OyyOyhyyOyyO.",".OOOyyyyOOO..","....OyyO.....",".....OyO.....","....OyyyO....","...OOOOOOO..."],
 sound:[".......OO....","......OwO..I.",".OOOOOwwO...I",".OwwwwwwO.I.I",".OwwwwwwO.I.I",".OwwwwwwO.I.I",".OOOOOwwO...I","......OwO..I.",".......OO...."],
 mute:[".......OO....","......OwO....",".OOOOOwwO....",".OwwwwwwO.I.I",".OwwwwwwO..I.",".OwwwwwwO.I.I",".OOOOOwwO....","......OwO....",".......OO...."],
 store:["...OOOOOOOOOO...",".OOwwRRwwRRwwO..",".OwRRwwRRwwRRRO.","OwwRRwwRRwwRRwwO","OwwRRwwRRwwRRwwO",".OOrrOOrrOOrrOO.",".OwccccccccccwO.",".OwOOOwwOOOOOwO.",".OwOiwOwOlllwO..",".OwOiwOwOlllwO..",".OwOiwOwOOOOOwO.",".OOOOOOOOOOOOOO."]
 };
 const pal={O:ink,I:"#77575a",w:"#fff9e6",c:"#e8c9bd",i:"#c6a296",R:"#fb6b7b",r:"#d94967",h:"#ffd0cb",y:"#ffe693",Y:"#e8aa46",G:"#4d865d",g:"#91bd73",l:"#c9b1ee",L:"#a281bd",n:"#e99ebd"};
 function stamp(c,pattern,x,y,s=1,palette=pal){let i=0;for(const row of pattern){for(let j=0;j<row.length;j++){const k=palette[row[j]];if(k){c.fillStyle=k;c.fillRect(Math.round(x+j*s),Math.round(y+i*s),s,s)}}i++}}
 const cache=new Map();
 function icon(name){if(cache.has(name))return cache.get(name);let a;if(name==='logo'){a=cv(36,33);drawCake(a.getContext('2d'),17,14,31,'straw',1,true)}else{const g=glyph[name]||glyph.berry;a=cv(Math.max(...g.map(s=>s.length)),g.length);stamp(a.getContext('2d'),g,0,0)}cache.set(name,a);return a}
 function cloneImg(a){const b=cv(a.width,a.height);b.getContext('2d').drawImage(a,0,0);b.className="icon";b.setAttribute('aria-hidden','true');return b}
 function fill(el,img){el.replaceChildren(cloneImg(typeof img==="string"?icon(img):img))}
 const cakes={
 straw:['#f98fa8','#db617e','#fff6dd','#f8c78c','#e4a96e','#da506c','#ffe0df'],mint:['#9edbbb','#69ab94','#f0ffdd','#efd09e','#d5a979','#87b998','#d7f5d8'],ube:['#c0a1e7','#9872c0','#fff3ec','#e4bd94','#c9987d','#a17ab3','#e7d5ff'],cocoa:['#b78368','#865a51','#fff0c6','#dca779','#c18b6a','#80504c','#edc699'],lemon:['#ffd36d','#e5a049','#fffce0','#edc083','#d9a064','#e7a756','#fff1a7'],blue:['#9dc9e2','#6e9dbb','#f3f7ff','#e8c6a4','#d3a37c','#8d83ba','#d5e9fe'],moon:['#cab8f1','#9177ba','#fff2d1','#daa9c1','#b983a5','#8174b4','#f1e2ff'],royal:['#e0a3de','#ab70b7','#fff3dc','#edc087','#ce9b77','#ca82ae','#ffe1ee']};
 function drawCake(c,x,y,w,flavor='straw',seed=1,mini=false){
  c.save();c.translate(Math.round(x-w/2),Math.round(y));const {r,p}=painter(c),a=cakes[flavor]||cakes.straw;
  const d=mini?6:Math.max(8,Math.round(w*.15)),e=mini?4:Math.max(6,Math.round(d*.62)),f=w-d,h=mini?14:Math.round(17+w*.12);
  p([[0,0],[d,-e],[w,-e],[w,h-e],[f,h+1],[0,h+1]],ink);
  r(1,1,f-1,h-1,a[3]);p([[f,1],[w-1,-e+1],[w-1,h-e-1],[f,h-1]],a[4]);
  for(let k=0;k<2;k++){const by=Math.round(h*(k?.73:.47));r(1,by,f-1,k?2:3,k?a[2]:a[5]);p([[f,by],[w-1,by-e+1],[w-1,by-e+(k?3:4)],[f,by+(k?2:3)]],k?"#f5d6b5":a[1])}
  for(let i=3;i<f-1;i+=5){let j=Math.abs(Math.sin(i*22+seed)*135)|0;r(i,Math.round(h*.31)+(j%2),2,1,a[4]);r(i+1,Math.round(h*.61),1+(j%2),1,a[4]);if(i%2)r(i, h-3,2,1,a[4])}
  r(1,1,f-1,5,a[0]);for(let i=2;i<f-2;i+=5){let depth=2+Math.abs(Math.round(3*Math.sin(i+seed)));r(i,4,3,depth,a[1]);r(i,3,3,depth,a[0]);r(i,4,1,1,a[6])}
  p([[f,1],[w-1,-e+1],[w-1,-e+6],[f,6]],a[1]);
  p([[1,0],[d,-e+1],[w-2,-e+1],[f,1]],a[6]);r(1,1,f-1,2,a[2]);
  for(let i=4;i<f;i+=8){const j=(i+seed)%3;r(i,-1-j,2,1,a[0]);if(i%3)r(i+1,-e+2,2,1,a[2])}
  function whip(px,py){p([[px-4,py],[px-4,py-2],[px-2,py-3],[px,py-6],[px+1,py-4],[px+2,py-3],[px+4,py-2],[px+4,py]],'#c9a8ab');p([[px-4,py-1],[px-2,py-4],[px,py-6],[px+1,py-4],[px+3,py-3],[px+3,py-1]],'#fff9e4');r(px,py-1,3,1,'#ead4c4')}
  function berry(px,py,sz){c.save();c.translate(px,py);c.scale(sz,sz);const {r,p}=painter(c);p([[0,0],[-4,-3],[-4,-6],[-2,-8],[2,-8],[4,-6],[4,-3],[2,-1]],'#a94f65');p([[-1,-1],[-3,-4],[-3,-6],[-1,-7],[2,-7],[3,-5],[2,-3]],'#fa657c');r(-2,-5,1,1,'#ffe29b');r(1,-4,1,1,'#ffdb9e');r(-2,-8,5,1,'#548a68');r(-1,-9,2,2,'#89b779');c.restore()}
  const sy=-e+2;if(mini){whip(10,sy+2);berry(18,sy,1);berry(25,sy+1,.72)}
  else{for(let k=0;k<3;k++){let px=d+5+k*8;if(px<f-4)whip(px,sy+((k%2)?0:1))}
  if(flavor==='moon'){const bx=w-14;p([[bx-5,sy-1],[bx-7,sy-4],[bx-7,sy-8],[bx-5,sy-11],[bx-2,sy-12],[bx-3,sy-8],[bx-2,sy-5],[bx+2,sy-4],[bx+5,sy-6],[bx+4,sy-2],[bx+1,sy]],'#c99c55');p([[bx-5,sy-2],[bx-6,sy-5],[bx-6,sy-8],[bx-4,sy-10],[bx-4,sy-6],[bx-2,sy-4],[bx+2,sy-3],[bx+4,sy-5],[bx+2,sy-2]],'#ffe798');for(let i=6;i<f-4;i+=13){r(i,8,1,4,'#fff9c5');r(i-1,9,3,1,'#fff9c5')}}
  else if(flavor==='royal'){const bx=w-20;p([[bx-6,sy-9],[bx-2,sy-6],[bx,sy-11],[bx+3,sy-6],[bx+7,sy-9],[bx+5,sy],[bx-4,sy]],'#ae784b');p([[bx-4,sy-7],[bx-1,sy-4],[bx,sy-9],[bx+3,sy-4],[bx+5,sy-7],[bx+4,sy-2],[bx-3,sy-2]],'#ffdf7c');r(bx,sy-4,2,2,'#ec7a94');for(let i=4;i<f-2;i+=8){r(i,8,2,2,'#fff2b5');r(i+3,9,1,2,'#fbe1eb')}berry(w-8,sy+1,.7)}
  else if(flavor==='straw'){berry(w-16,sy+2,1.2);berry(w-9,sy+1,.8)}
  else if(flavor==='mint'){p([[w-18,sy],[w-19,sy-8],[w-15,sy-7],[w-13,sy-2],[w-11,sy-7],[w-6,sy-8],[w-7,sy-4],[w-14,sy+1]],'#59876b');r(w-17,sy-6,2,2,'#a1ce8d');whip(w-23,sy+2)}
  else if(flavor==='lemon'){p([[w-20,sy],[w-19,sy-5],[w-15,sy-8],[w-10,sy-8],[w-8,sy-4],[w-8,sy]],'#c58e49');p([[w-18,sy-1],[w-17,sy-5],[w-14,sy-7],[w-11,sy-6],[w-9,sy-3],[w-9,sy-1]],'#ffdb68');r(w-14,sy-6,1,4,'#fff2ab')}
  else if(flavor==='cocoa'){p([[w-22,sy],[w-18,sy-9],[w-9,sy-8],[w-12,sy]],'#764d49');r(w-17,sy-7,6,2,'#bd8370');whip(w-7,sy)}
  else{for(let j=0;j<3;j++){const bx=w-22+j*5,by=sy-(j%2)*3;r(bx,by-3,5,4,'#796498');r(bx+1,by-4,3,1,'#9688bf');r(bx+1,by-3,2,1,'#d6c9ea')}}
  }c.restore();
 }
 const boy=[".......ooooo......",".....ooaaaaaoo....","....oaabbbbaaaO...","...oabbbaaaabaaO..","...oabbaaabaaaaO..","..OabaaabsbsbaaO..","..OabbbbsbsbbaaO..","...ObbsssssbsbO...","...OssOsssOsssO...","...OssOsssOsssO...","....Orssssrsso....",".....OssmsssO.....","......OsssOO......",".....OwsOswwO.....","....OwwwwwcwwO....","...OwwwwwwcwwO....","...OsOwwwwcOssO...","...OsOwwwwcOssO...","....OOwwwwwOOO....",".....OqqqQqO......",".....OqqOqqO......",".....OssOssO......",".....OssOssO......","....OwwwOwwwO.....","....OOOOOOOOO....."];
 const girl=[".......ooooo......",".....ooaaaaaoo....","....oaabbbbaaaO...","...oabbbaaaabaaO..","...oabbaaabaaaaO..","..OabaaabsbsbaaO..","..OabbbbsbsbbaaO..","..OabbsssssbsbbO..","..OabsOsssOssabO..","..OabsOsssOssabO..","..OabrssssrsbabO..","..ObaOssmsssOabO..","...OabOsssOOabO...","....OOwsOswwOO....","....OwwwwwcwwO....","...OwwwwwwcwwO....","...OsOwwwwcOssO...","...OsOwwwwcOssO...","....OwwwwwwcOO....","....OwwwwwwcO.....","...OwwwwwwwccO....","...OOOOOOOOOOO....",".....OssOssO......","....OwwwOwwwO.....","....OOOOOOOOO....."];
 const skin={white:['#fffaf0','#d9d3cf'],peach:['#ffacc2','#da859e'],mint:['#9ee3c8','#77b7ae'],lemon:['#ffe186','#e2b765'],lilac:['#dac2f8','#b39acb'],sky:['#a8d5fb','#80b1d7']};
 function avatar(base='boy',look='white',phase=0){const ani=look.startsWith('daily'),colors=ani?['hsl('+((Number(look.slice(-2))*19+phase*7)%360)+' 79% 84%)','#c0a7d5']:(skin[look]||skin.white),key=base+look+(ani?phase:'');if(cache.has(key))return cache.get(key);const a=cv(18,25);stamp(a.getContext('2d'),base==='girl'?girl:boy,0,0,1,{o:'#563b3e',O:'#543940',a:'#805341',b:'#a87755',s:'#ffd5b3',r:'#efa49a',m:'#b47a72',w:colors[0],c:colors[1],q:'#887f8b',Q:'#706877'});cache.set(key,a);return a}
 const basic={'C':['0111','1000','1000','1000','0111'],'A':['0110','1001','1111','1001','1001'],'K':['1001','1010','1100','1010','1001'],'E':['1111','1000','1110','1000','1111'],'H':['1001','1001','1111','1001','1001'],'O':['0110','1001','1001','1001','0110'],'P':['1110','1001','1110','1000','1000']};
 function word(){const a=cv(47,5),c=a.getContext('2d');let x=0;for(const k of 'CAKE HOP'){if(k===' '){x+=3;continue}stamp(c,basic[k],x,0,1,{'1':'#a95772'});x+=6}return a}
 return {cv,icon,cloneImg,fill,drawCake,avatar,word,cakes,painter,skin};
})();
document.querySelectorAll('[data-art]').forEach(el=>Art.fill(el,el.dataset.art));Art.fill(document.getElementById('wordmark'),Art.word());
