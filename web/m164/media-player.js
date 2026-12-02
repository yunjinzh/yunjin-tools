/* Original instructional illustrations and simulations. All values are illustrative. */
(function(root) {
'use strict';
const cases=[
 {id:'strata',title:'地下地层剖面',short:'地层剖面',en:'SUBSURFACE ATLAS',subtitle:'把地表测点与地下层位放在同一个坐标系里。',parameter:'钻进目标',metric:'模拟进尺',unit:'m',accent:'#e9b97a',color:'#44332f',labels:['地层界面','钻孔轨迹','岩心编录'],question:'当钻进深度增加，取样点穿过了哪些界面？'},
 {id:'campus',title:'校园能源调度',short:'校园能源',en:'CAMPUS ENERGY',subtitle:'沿配电支路观察时段、负荷与建筑用能的关系。',parameter:'用能强度',metric:'模拟负荷',unit:'kW',accent:'#9ad9bb',color:'#2b443b',labels:['建筑单体','配电网络','时段负荷'],question:'用能强度相同时，哪些时段和建筑对负荷的影响更大？'},
 {id:'basin',title:'流域降雨响应',short:'流域水文',en:'WATERSHED STUDY',subtitle:'追踪降雨经过坡面汇入河道的时间差。',parameter:'降雨强度',metric:'模拟流量',unit:'m³/s',accent:'#8ccbd9',color:'#2c434a',labels:['地形分水岭','坡面汇流','河道响应'],question:'降雨峰值与河道流量峰值之间是否存在时差？'},
 {id:'drill',title:'钻机传动观察',short:'钻机传动',en:'MACHINE KINEMATICS',subtitle:'沿轴线观察电机、提升卷筒与立轴的运动。',parameter:'演示转速',metric:'模拟转速',unit:'r/min',accent:'#e3aa91',color:'#523830',labels:['驱动电机','提升卷筒','回转立轴'],question:'哪一处旋转发生在水平轴线上，哪一处发生在竖直轴线上？'}
];
const TAU=Math.PI*2, sin=Math.sin,cos=Math.cos,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
function color(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
function tint(a,b,p){const A=color(a),B=color(b);return 'rgb('+A.map((n,i)=>Math.round(lerp(n,B[i],clamp(p)))).join(',')+')'}
function poly(c,pts,fill,stroke,width=1) {if(!pts.length)return;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);if(fill)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function ln(c,pts,stroke,width=1){poly(c,pts,null,stroke,width)}
function circ(c,x,y,r,fill,stroke,width=1){c.beginPath();c.arc(x,y,r,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function rect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
function font(c,txt,x,y,size,fill='#e8e9d8',weight=400,family='sans-serif',align='left'){const face=family==='sans-serif'?(weight>=550?'"CN Bold","Noto Sans CJK SC","Microsoft YaHei",sans-serif':'"CN","Noto Sans CJK SC","Microsoft YaHei",sans-serif'):family;c.fillStyle=fill;c.font=(weight>=550?'bold ':'normal ')+size+'px '+face;c.textAlign=align;c.fillText(txt,x,y);c.textAlign='left'}
function mono(c,t,x,y,s,col){font(c,t,x,y,s,col,500,'monospace')}
function hash(i,j=0){const v=sin(i*127.1+j*311.7)*43758.5453123;return v-Math.floor(v)}
function iso(x,y,h=0){return [351+x*202-y*112,207+x*55+y*65-h]}
function tag(c,point,dx,dy,label,col){const [x,y]=point; const end=x+dx;ln(c,[[x,y],[x+dx*.65,y+dy],[end,y+dy]],col,1);circ(c,x,y,2.5,col);mono(c,label,end+(dx<0?-11-label.length*5:5),y+dy+3,9,col)}
function geoh(x,y){return 42+13*sin(2.35*x+.7*y)+9*cos(2.7*y-1.8*x)+7*sin(4.2*x+1.5*y)+4*cos(6*y)}
function layers(x,y){const h=geoh(x,y),f=sin(x*2.1-y*1.2),g=cos(y*2+x*2.8);return [h, h-11-3*f, 9+8*f+4*g,-14+9*f+6*g,-32+8*f+4*g,-52+9*f+2*g,-74+3*f,-91]}
const strata=['#738b77','#c4a878','#987357','#b88065','#647773','#a08a69','#3c5552'];
function meshTop(c,h,shade,N=27) {for(let a=0;a<N;a++)for(let b=0;b<N;b++){const x=a*2/N-1,y=b*2/N-1,d=2/N;const v=shade(x+d/2,y+d/2);poly(c,[iso(x,y,h(x,y)),iso(x+d,y,h(x+d,y)),iso(x+d,y+d,h(x+d,y+d)),iso(x,y+d,h(x,y+d))],v,v,.42)}}
function contours(c,h,levels,col,n=27){for(let i=0;i<n;i++)for(let j=0;j<n;j++){const d=2/n,x=-1+i*d,y=-1+j*d;const nodes=[[x,y],[x+d,y],[x+d,y+d],[x,y+d]],hs=nodes.map(([a,b])=>h(a,b)),lo=Math.min(...hs),hi=Math.max(...hs);for(const l of levels){if(l<lo||l>hi)continue;const p=[];for(let k=0;k<4;k++){let m=(k+1)%4;if((hs[k]<l)!==(hs[m]<l)){let t=(l-hs[k])/(hs[m]-hs[k]);p.push(iso(lerp(nodes[k][0],nodes[m][0],t),lerp(nodes[k][1],nodes[m][1],t),l+.3))}}if(p.length>=2)ln(c,p.slice(0,2),col,.8);if(p.length===4)ln(c,p.slice(2),col,.8)}}}
function geological(c){
 meshTop(c,geoh,(x,y)=>tint('#284840','#91a383',.48+.18*sin(x*4.1+1.3*y)+.15*cos(2*y-x*2)+.06*sin(21*x+9*y)+.035*hash(x,y)));
 contours(c,geoh,[13,18,23,28,33,38,43,48,53,58,63,68],'rgba(206,230,195,.49)');
 for(const axis of [0,1]){
  function ij(t){return axis?[1,t]:[t,1]}
  const n=50; const w=(t,k)=>{const q=ij(t);return iso(q[0],q[1],layers(...q)[k])};
  for(let k=0;k<7;k++){
   const edge=Array.from({length:n+1},(_,i)=>w(-1+2*i/n,k));
   poly(c,[...edge,...Array.from({length:n+1},(_,i)=>w(1-2*i/n,k+1))],axis?tint(strata[k],'#172c29',.18):strata[k]);
   ln(c,edge,'rgba(245,230,187,.45)',.9);
   for(let j=0;j<135;j++){const u=-1+2*hash(k*803+j,axis*29),v=.12+.76*hash(j,43+k);const q=ij(u);const ls=layers(...q);let hh=lerp(ls[k],ls[k+1],v); const p=iso(...q,hh),len=1+4*hash(j,122);ln(c,[p,[p[0]+len,p[1]+len*(axis?-.27:.27)]],j%3?'rgba(40,50,40,.22)':'rgba(228,218,179,.44)',.68)}
  }
 }
 for(const [x,y] of [[-.67,.09],[-.03,-.18],[.60,.25]]){const p=iso(x,y,geoh(x,y)+1);circ(c,...p,4,'#e2c588','#262e24',1);ln(c,[p,[p[0],p[1]-16]],'#ead9a7',.85)}
 tag(c,iso(-.62,.86,-13),-46,24,'L 03','#bdc7af');
 tag(c,iso(.75,1,-56),32,21,'L 06','#dfc9a4');
}
function geoMotion(c,t,intensity){const x=-.03,y=-.18,hh=geoh(x,y);const p=iso(x,y,hh+1);const tip=iso(x,y,hh-(33+75*intensity)*(.18+.82*t));ln(c,[p,tip],'#ffe0a1',2);circ(c,...tip,3.2,'#fff0c3');circ(c,...tip,5+6*((t*3)%1),null,'rgba(252,219,160,.48)',.8);tag(c,[p[0],p[1]-18],32,-17,'BH–02','#efd2a0');}
function block(c,x0,y0,x1,y1,h,b,cols){const a=iso(x0,y0,h),bb=iso(x1,y0,h),d=iso(x0,y1,h),e=iso(x1,y1,h),db=iso(x0,y1,b),eb=iso(x1,y1,b),fb=iso(x1,y0,b);poly(c,[d,e,eb,db],cols[1]);poly(c,[bb,e,eb,fb],cols[2]);poly(c,[a,bb,e,d],cols[0],cols[3]||null,.6)}
const cityBuildings=[[-.89,-.75,-.49,-.37,42],[-.22,-.88,.12,-.46,72],[.39,-.73,.79,-.37,47],[-.85,-.09,-.48,.22,56],[-.17,-.15,.15,.18,113],[.47,-.13,.9,.19,67],[-.78,.51,-.31,.79,36],[.18,.46,.75,.76,49]];
function city(c){
 block(c,-1,-1,1,1,-4,-19,['#43554b','#384641','#223732']);block(c,-1,-1,1,1,0,-5,['#596a5d','#a0b3a1','#607c72']);
 for(const a of [-.365,.305]){poly(c,[iso(a-.048,-.96,1),iso(a+.047,-.96,1),iso(a+.047,.96,1),iso(a-.048,.96,1)],'#394a46');}
 for(const b of [-.28,.35]){poly(c,[iso(-.96,b-.045,1),iso(.96,b-.045,1),iso(.96,b+.045,1),iso(-.96,b+.045,1)],'#394a46');}
 for(const a of [-.365,.305]){for(let s=-.93;s<.9;s+=.12)ln(c,[iso(a,s,1),iso(a,s+.063,1)],'#cbd3aa',.7)}
 for(let i=0;i<54;i++){const x=-.97+1.94*hash(i,31),y=i%2?-.965:.926;const p=iso(x,y,2);const r=2+hash(i,9)*3;circ(c,...p,r,'#344c44');circ(c,p[0]-1,p[1]-2.2,r*.76,'#8a9d7e')}
 const build=cityBuildings.slice().sort((a,b)=>a[0]+a[1]-b[0]-b[1]);for(const B of build){const [x,y,X,Y,h]=B;
 block(c,x-.019,y-.019,X+.019,Y+.019,3,0,['#b1b5a3','#6f7e73','#5a6a60']);
 block(c,x,y,X,Y,h,3,['#c5cfb8','#748f82','#526f66','#dae4c7']);
 let floors=Math.max(2,Math.floor(h/10));for(let f=0;f<floors;f++){const hi=7+(h-8)*f/floors;const hi2=hi+(h-10)/floors*.59;
 for(let k=0;k<8;k++){let a=x+(X-x)*(k+.12)/8,b=x+(X-x)*(k+.88)/8;poly(c,[iso(a,Y,hi),iso(b,Y,hi),iso(b,Y,hi2),iso(a,Y,hi2)],(k+f)%4?'#405d58':'#a5a88a')}
 for(let k=0;k<5;k++){let a=y+(Y-y)*(k+.12)/5,b=y+(Y-y)*(k+.88)/5;poly(c,[iso(X,a,hi),iso(X,b,hi),iso(X,b,hi2),iso(X,a,hi2)],(k+f)%3?'#2b4946':'#7d9d8d')}
 }
 block(c,x+.033,y+.03,X-.031,Y-.03,h+2,h,['#aab9a5','#697c71','#62786c']);block(c,x+.05,y+.05,x+.13,y+.12,h+6,h+2,['#c2cdb6','#869789','#6b8176']);
 }
 tag(c,iso(-.61,-.51,42),-24,-26,'BLD A','#c8dec6');tag(c,iso(.69,.57,52),31,-16,'BLD H','#c8dec6');
}
const route=[[-.93,.35],[-.365,.35],[-.365,-.28],[.305,-.28],[.305,.35],[.90,.35]];
function cityMotion(c,t,intensity){const p=route.map(a=>iso(...a,2.3));ln(c,p,'rgba(174,226,154,.49)',1.6);for(let i=0;i<7;i++){let s=((t*2+i/7)%1)*(p.length-1),k=Math.floor(s),q=s-k;const a=p[k],b=p[k+1];circ(c,lerp(a[0],b[0],q),lerp(a[1],b[1],q),1.8+intensity*1.3,'#ece3a6')}}
const stream=x=>.15+.29*sin(2.8*x)+.16*sin(5.3*x+.35);
function bh(x,y){const dist=Math.abs(y-stream(x));const rugged=.17+.16*sin(5.7*x+2.1*y)+.14*cos(8*y+3*x)+.06*sin(10*x-4*y);return 8+(1-x)*13+(1-Math.exp(-dist*2.5))*(44+36*rugged+21*sin(3.2*x-y*5.1))}
function basin(c){
 for(const axis of [0,1]){const p=[],base=[];for(let i=0;i<=55;i++){const t=-1+i/27.5,x=axis?1:t,y=axis?t:1;p.push(iso(x,y,bh(x,y)));base.unshift(iso(x,y,-32))}poly(c,[...p,...base],axis?'#314449':'#4e625e');ln(c,p,'#afbaa0',.8);
 for(let k=0;k<3;k++){let e=[];for(let j=0;j<=45;j++){const t=j/22.5-1,x=axis?1:t,y=axis?t:1;e.push(iso(x,y,-27+9*k+3*sin(t*5.1+k)))}ln(c,e,'rgba(180,172,140,.32)',.8)}}
 meshTop(c,bh,(x,y)=>{const h=bh(x,y),d=bh(x+.009,y)-bh(x-.009,y),s=.19+h/126+d*.066;return tint('#2d504d','#b0b69b',s)},31);
 contours(c,bh,[14,18,23,28,34,40,47,54,61,68,76,84,92],'rgba(213,222,181,.58)',32);
 for(const [v,label] of [[-.74,'UPSTREAM'],[.75,'OUTLET']])tag(c,iso(v,stream(v),bh(v,stream(v))+1),v<0?-38:23,v<0?-28:27,label,'#c2dad3');
}
function hydroMotion(c,t,I){const storm=Math.exp(-Math.pow((t-.40)/.155,2));const runoff=Math.exp(-Math.pow((t-.65)/.21,2));const w=.011+.046*I*(.18+.82*runoff);let pts=[],oth=[];for(let j=0;j<=80;j++){let x=-1+j/40,y=stream(x),h=bh(x,y)+1.75;pts.push(iso(x,y-w,h));oth.unshift(iso(x,y+w,h))}poly(c,[...pts,...oth],'#79b8bb');for(let j=0;j<19;j++){let a=((j/19+t*1.7)%1)*2-1,b=a+.036;ln(c,[iso(a,stream(a),bh(a,stream(a))+2.4),iso(b,stream(b),bh(b,stream(b))+2.4)],'#d0f5ea',1.5)}
 for(let j=0;j<115*I*storm;j++){const x=-1+hash(j,81)*2,y=-1+hash(j,42)*2,q=(hash(j,15)+t*5)%1;let p=iso(x,y,bh(x,y)+(1-q)*59+3);ln(c,[p,[p[0]-2.7,p[1]+6]],'rgba(194,232,236,.43)',.7)}
}
function mech(c){
 c.save();c.translate(6,49);const X=(x,y,h)=>iso(x,y,h);
 function ell(x,y,h,ry,rz,t){return X(x,y+ry*cos(t),h+rz*sin(t))}
 function cyl(x0,x1,yy,hh,ry,rz,main,end){let e=[],f=[];for(let i=0;i<44;i++){let t=i/44*TAU;e.push(ell(x0,yy,hh,ry,rz,t));f.push(ell(x1,yy,hh,ry,rz,t))}for(let i=0;i<44;i++){let j=(i+1)%44,t=(i+.5)/44*TAU;if(cos(t)*.8+sin(t)*.58<-.09)continue;poly(c,[e[i],f[i],f[j],e[j]],tint(main,'#f7dbb7',.06+.24*clamp(sin(t)*.65+cos(t)*.24)),null)}poly(c,f,end,'#273936',1)}
 function vert(x,y,h0,h1,rx,ry,main,end){const a=[],b=[];for(let i=0;i<36;i++){let t=i/36*TAU;a.push(X(x+rx*cos(t),y+ry*sin(t),h0));b.push(X(x+rx*cos(t),y+ry*sin(t),h1))}for(let i=0;i<36;i++){let j=(i+1)%36,t=(i+.5)/36*TAU;if(cos(t)*.55+sin(t)*.8<-.03)continue;poly(c,[a[i],a[j],b[j],b[i]],tint(main,'#efddbe',.25*clamp(sin(t-1.1)*.72+.5)),null)}poly(c,b,end,'#35453b',.65)}
 block(c,-1,-.46,1,.47,1,-15,['#697b6e','#384945','#233838']);block(c,-.96,-.41,.99,.43,10,1,['#9ca391','#668275','#486357']);
 for(let i=0;i<7;i++){let x=-.87+i*.275;poly(c,[X(x,.431,1),X(x+.13,.431,1),X(x+.13,.431,7),X(x,.431,7)],'#263c38')}
 block(c,-.89,-.26,-.43,.27,24,10,['#8f9b89','#617e74','#46655c']);cyl(-.96,-.43,0,47,.215,26,'#547f83','#416469');cyl(-.98,-.87,0,47,.24,28,'#62898c','#5a7671');
 for(let i=0;i<21;i++){let t=i/21*TAU;if(cos(t)*.8+sin(t)*.58<.02)continue;ln(c,[ell(-.86,0,47,.227,27.3,t),ell(-.49,0,47,.227,27.3,t)],'#b1bbae',1.45)}
 block(c,-.8,-.05,-.66,.06,80,70,['#94a99a','#678982','#517469']);cyl(-.43,-.33,0,47,.12,14,'#b1a38f','#59645d');cyl(-.34,-.2,0,47,.16,19,'#879688','#687669');
 block(c,-.18,-.32,.68,.31,62,12,['#a7ae95','#8b9d88','#647d6c']);block(c,-.2,.32,.60,.344,54,19,['#9eac93','#c0c4a6','#6c8674']);
 for(let i=0;i<2;i++){let p=X(.04+i*.27,.352,45);circ(c,...p,7.5,'#253b3a','#899985',1.1);circ(c,p[0]-.7,p[1]-.9,5.7,'#e0d7b5');ln(c,[p,[p[0]+2.6,p[1]-3.5]],'#38453c',.9)}
 for(let i=0;i<4;i++){let p=X(.07+i*.103,.36,29);ln(c,[p,[p[0]-3,p[1]-5]],'#383e36',1.7);circ(c,p[0]-3,p[1]-5,1.8,'#333c33')}
 for(const x of [-.17,.31]){block(c,x-.035,-.20,x+.035,.20,88,62,['#899985','#677f6c','#4e675b']);}
 cyl(-.21,.36,-.015,94,.15,19,'#3e5048','#52655b');for(let i=0;i<22;i++){let x=-.20+i*.024;cyl(x,x+.012,-.015,94,.158,20,'#847865','#4a5a4f')}
 for(const x of [-.225,.305]){cyl(x,x+.045,-.015,94,.233,28,'#71856e','#3e5449');for(let i=0;i<5;i++){let p=ell(x+.047,-.015,94,.13,16,i/5*TAU);circ(c,...p,3.2,'#253932')}}
 for(const x of [-.09,.24]){let p=X(x,.15,101);ln(c,[p,[p[0]-11,p[1]-36]],'#46594b',3);circ(c,p[0]-11,p[1]-36,2.5,'#c9c8b1')}
 vert(.80,0,-15,28,.031,.057,'#ae876e','#c5b299');vert(.80,0,24,82,.13,.2,'#334844','#667a68');vert(.80,0,80,139,.061,.084,'#293f3d','#879282');
 for(const off of [-1,1]){vert(.80+off*.085,.09,35,143,.014,.024,'#b8c7b9','#e2ddc6');vert(.80+off*.085,-.09,35,143,.014,.024,'#a5b7a6','#daddcb')}
 for(const H of [44,82,133])vert(.80,0,H,H+7,.16,.21,'#788c73','#a3af91');
 vert(.80,0,139,156,.157,.206,'#958d76','#aeaa94');vert(.80,0,155,164,.153,.201,'#3e5149','#566c5c');
 tag(c,X(-.66,-.04,77),-38,-27,'MOTOR','#c6d6c2');tag(c,X(.0,-.015,115),-26,-31,'DRUM','#d3ceb2');tag(c,X(.83,0,151),22,-28,'SPINDLE','#e2ceab');
 c.restore();
}
function mechMotion(c,t,I){c.save();c.translate(6,49);let p=iso(.356,-.016,94),angle=t*TAU*(2+Math.round(I*5));for(let i=0;i<3;i++){let a=angle+i*TAU/3;ln(c,[p,[p[0]-9*cos(a),p[1]+6*cos(a)-10*sin(a)]],'#e8bd8e',1.7)}let a=iso(.80,0,27),b=iso(.80,0,27-8*(.5+.5*sin(angle)));ln(c,[a,b],'#e6be87',3);c.restore()}
const statics=[geological,city,basin,mech],motions=[geoMotion,cityMotion,hydroMotion,mechMotion];
function chartVal(i,t,I){if(i===0)return (33+75*I)*(.18+.82*t);if(i===1){const d=.43+.28*Math.exp(-Math.pow((t-.39)/.19,2))+.40*Math.exp(-Math.pow((t-.73)/.15,2));return (220+610*I)*d}if(i===2)return (3+17*I)*(.18+.88*Math.exp(-Math.pow((t-.65)/.21,2)));return (175+710*I)*(.49+.48*(1-Math.exp(-6*t))+.025*sin(18*t))}
function extra(i,t,I){if(i===0)return [['钻孔编号','BH–02'],['目标深度',String(Math.round(33+75*I))+' m'],['当前层段','L '+String(1+Math.floor(chartVal(i,t,I)/17)).padStart(2,'0')]];if(i===1)return [['观测建筑','8 栋'],['模拟时刻',String(Math.floor(t*24)%24).padStart(2,'0')+':'+String(Math.floor(t*24*60)%60).padStart(2,'0')],['负荷系数',(chartVal(i,t,I)/920).toFixed(2)]];if(i===2)return [['降雨峰值',(12+I*46).toFixed(0)+' mm/h'],['雨峰时刻','00:24'],['流量峰时','00:39']];return [['输入转速',Math.round(175+710*I)+' r/min'],['演示进度',Math.round(t*100)+'%'],['观测机构','卷筒 / 立轴']]}
let canvasFactory=null;
function newCanvas(w,h){let can;if(canvasFactory)can=canvasFactory(w,h);else if(typeof OffscreenCanvas!=='undefined')can=new OffscreenCanvas(w,h);else if(typeof document!=='undefined')can=document.createElement('canvas');if(can){can.width=w;can.height=h}return can}
const cached=[];
function art(ctx,idx,time=.25,intensity=.55,scale=1){
 const density=scale>1.11?1.55:1;const key=idx+'_'+density;
 if(!cached[key]){const can=newCanvas(Math.ceil(710*density),Math.ceil(445*density));if(can){const c=can.getContext('2d');c.scale(density,density);statics[idx](c);cached[key]=can}}
 if(cached[key])ctx.drawImage(cached[key],0,0,710,445);else statics[idx](ctx);motions[idx](ctx,time,intensity);
}
function screenGrid(c){c.fillStyle='#142a2b';c.fillRect(0,0,1200,500);
 const g=c.createRadialGradient(450,230,10,450,230,510);g.addColorStop(0,'#304741');g.addColorStop(.62,'#203937');g.addColorStop(1,'#11292a');c.fillStyle=g;c.fillRect(0,0,1200,500);
 for(let x=0;x<1200;x+=26)ln(c,[[x,0],[x,500]],'rgba(173,207,181,.047)',.8);
 for(let y=0;y<500;y+=26)ln(c,[[0,y],[1200,y]],'rgba(173,207,181,.047)',.8);
 for(let j=0;j<16;j++){const xx=32+j*51;ln(c,[[xx,463],[xx,467]],'rgba(175,196,170,.48)',.7)}
}
function draw(can,idx=0,time=.25,I=.55){
 idx=clamp(Math.floor(Number(idx)||0),0,3);time=clamp(Number(time)||0);I=clamp(Number(I)||0);const c=can.getContext('2d');if(!c)return;
 c.save();c.setTransform(can.width/1200,0,0,can.height/500,0,0);screenGrid(c);
 const s=cases[idx],fg='#e5ebda',soft='#adc3b6',accent=s.accent;mono(c,'STRATA / DIGITAL TWIN LAB',36,32,12,'#c0cdbd');
 font(c,s.title,34,76,34,fg,650);mono(c,s.en,36,98,13,accent);
 c.save();c.translate(92,41);c.scale(1.01,1.01);art(c,idx,time,I,can.width/1200);c.restore();
 ln(c,[[831,32],[831,466]],'rgba(180,207,189,.36)',1);
 font(c,'教学模拟',867,45,17,fg,600);mono(c,'SIMULATION',972,44,11,'#9fb9ae');
 font(c,s.metric,867,105,15,soft);const val=chartVal(idx,time,I);font(c,idx===2?val.toFixed(1):String(Math.round(val)),863,163,58,fg,550,'sans-serif');
 font(c,s.unit,1018,157,18,accent);
 for(let a=0;a<4;a++)ln(c,[[868,191+a*19],[1159,191+a*19]],'rgba(190,212,195,.14)',.7);
 let mx=[108,830,21,900][idx];const curve=Array.from({length:70},(_,j)=>[868+j*291/69,245-52*clamp(chartVal(idx,j/69,I)/mx)]);ln(c,curve,'rgba(185,211,190,.32)',1);
 const past=curve.slice(0,Math.floor(time*69)+1);if(past.length>1)ln(c,past,accent,2);const pt=[868+time*291,245-52*clamp(val/mx)];circ(c,...pt,3,accent);
 mono(c,'0',867,264,10,soft);mono(c,idx===1?'24 h':idx===2?'60 min':'100%',1120,264,10,soft);
 extra(idx,time,I).forEach(([k,v],j)=>{const y=306+j*43;ln(c,[[867,y+13],[1159,y+13]],'rgba(157,192,169,.18)',.8);font(c,k,868,y,14,soft);font(c,v,1158,y,17,fg,600,'sans-serif','right')});
 rect(c,868,441,44,3,accent);font(c,'模拟数据 · 课堂演示',925,447,13,soft);c.restore();
}
root.StrataMedia={cases,draw,art,chartVal,setCanvasFactory(fn){canvasFactory=fn;for(const k of Object.keys(cached))delete cached[k]}};
})(typeof globalThis!=='undefined'?globalThis:window);
