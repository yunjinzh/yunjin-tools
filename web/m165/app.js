(()=>{
'use strict';
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pkt=window.OFFLINE||null;
function asset(path){return pkt?.files[path]||(window.__resolveToolURL||String)(new URL(path,document.baseURI).href)}
async function bytes(path){if(pkt){let data=atob(pkt.files[path].split(',')[1]);return Uint8Array.from(data,c=>c.charCodeAt(0))}let res=await fetch(path);if(!res.ok)throw Error('读取失败 '+path);return new Uint8Array(await res.arrayBuffer())}
async function json(path){return pkt?pkt.data[path]:await (await fetch(path)).json()}
function decodeGLB(raw){
 const dv=new DataView(raw.buffer,raw.byteOffset,raw.byteLength),jl=dv.getUint32(12,true),g=JSON.parse(new TextDecoder().decode(raw.subarray(20,20+jl))),offset=28+jl;
 function acc(i){const a=g.accessors[i],v=g.bufferViews[a.bufferView],n={SCALAR:1,VEC2:2,VEC3:3}[a.type],ctor={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[a.componentType];return new ctor(raw.buffer,raw.byteOffset+offset+(v.byteOffset||0)+(a.byteOffset||0),a.count*n)}
 const materials=Object.fromEntries(g.materials.map(m=>[m.name,m.extras]));
 const meshes=[];for(const node of g.nodes){let c=node.translation||[0,0,0];for(const p of g.meshes[node.mesh].primitives){let pos=acc(p.attributes.POSITION).slice();for(let i=0;i<pos.length;i++)pos[i]+=c[i%3];let uv=p.attributes.TEXCOORD_0===undefined?new Float32Array(0):acc(p.attributes.TEXCOORD_0).slice();for(let i=1;i<uv.length;i+=2)uv[i]=1-uv[i];meshes.push({part:node.name,mat:g.materials[p.material].name,pos,nor:acc(p.attributes.NORMAL),idx:acc(p.indices),uv:uv.length?uv:new Float32Array(pos.length/3*2)})}}
 // An open longitudinal viewing window preserves the fixed outer string during retrieval.
 const windows=[];for(const m of meshes.filter(m=>m.part==='nqouter'||m.part==='nqguide')){
   const keep=[];for(let j=0;j<m.idx.length;j+=3){let x=0,z=0;for(let k=0;k<3;k++){let v=m.idx[j+k]*3;x+=m.pos[v];z+=m.pos[v+2]-1.63}
   if(x*.88+z*.48<-.005)keep.push(m.idx[j],m.idx[j+1],m.idx[j+2]);}
   if(keep.length)windows.push({...m,part:'window'+m.part,idx:new Uint32Array(keep)});
 }return {materials,meshes:[...meshes,...windows]}
}
const officialBook='https://flbook.com.cn/c/go47mJpzP6#page/';
const course=[
 {id:'feed',name:'钻进给进',sub:'整机协同',duration:18,steps:[
 ['机体支承','观察支脚、机架和钻桅的相对位置。镜头中红色钻桅是滑座的固定参照。'],
 ['动力头回转','马达通过传动机构向主轴传递转矩。注意下端钻杆开始绕自身轴线转动。'],
 ['沿桅给进','滑座、动力头与钻杆沿导轨向下移动。红色桅体、底盘及孔口夹持器保持原位。'],
 ['提回观察位','同一组活动件向上返回。可拖动时间轴反复对照滑座与导轨。']]},
 {id:'drive',name:'动力头传动',sub:'打开箱盖',duration:15,steps:[
 ['展开箱体','观察马达与两根轴的位置。为看清齿面，动画将箱盖和马达向外移开，再下移箱体。'],
 ['输入齿轮转动','小齿轮位于马达一侧。留意两轮接触处的齿如何依次进入啮合。'],
 ['输出主轴回转','示意外啮合齿轮反向回转，输出齿轮带动中空主轴和下方接头。'],
 ['沿轴线追踪','从齿轮中心向下找到主轴与输出接头。轴承支承轴系，箱体承担反力。']]},
 {id:'nq',name:'绳索打捞岩芯',sub:'NQ 配套钻具课例',duration:20,steps:[
 ['辨认内外管','观察固定外管与可回收内管。右侧菜单可打开外管观察窗，直接看见嵌套部件。'],
 ['打捞器下行','打捞器沿管柱内孔下降，钩口接近内管总成顶部的捞矛头。'],
 ['钩住捞矛头','观察成对打捞钩与捞矛头的位置，随后拉力由打捞器传到内管。'],
 ['提出装芯内管','外管、扩孔器及钻头留在孔内，打捞器带着内管和芯样向上回收。']]}
];
course.push({id:'shift',name:'动力头侧滑让孔',sub:'与轴向给进对照',duration:15,steps:[
 ['定位钻孔轴线','观察下方固定夹持器与钻杆中心线。动力头初始与这条轴线对正。'],
 ['脱离钻具连接','教学画面预设钻杆已被支承、接头已脱开，动力头稍微抬起，钻杆留在孔口。'],
 ['横向让开孔口','动力头沿侧滑方向离开钻孔轴线。注意它与沿钻桅上下给进的运动方向不同。'],
 ['回到钻轴上方','动力头回到钻孔中心线上方。此段只演示相对运动，位移经过放大。']]});
const quizzes=[
 {q:'整机上哪个部件为动力头的直线给进提供导向？',ids:['rails','tracks','intake'],a:'rails',why:'导轨固定在钻桅上，滑座沿其移动。履带承担行走，进气组件位于动力舱。'},
 {q:'哪一部件容纳并约束随动力头运动的软管？',ids:['tank','carrier','feet'],a:'carrier',why:'拖链限定软管的弯曲路径，能在动力头沿桅移动时减少软管拖拽。'},
 {q:'打开动力头后，哪一部件支承旋转轴并约束径向位置？',ids:['bearing','headcover','chuck'],a:'bearing',why:'轴承安装在轴与壳体之间，支承旋转。箱盖封闭壳体，输出接头与钻具连接。'},
 {q:'在 NQ 绳索取芯课例中，装载岩芯并随打捞器提出的是哪一部件？',ids:['nqouter','nqinner','nqreamer'],a:'nqinner',why:'内管收容岩芯并被回收，外管、扩孔器和钻头随外部钻具留在孔内。'},
 {q:'打捞钩抓取内管总成顶端的哪一个零件？',ids:['nqspear','nqbit','nqlifter'],a:'nqspear',why:'打捞钩与捞矛头结合以提起内管，卡簧靠近芯样入口，钻头位于孔底。'},
 {q:'要观察活塞和密封环，应拆看下面哪个组件？',ids:['sheave','feedpiston','drivewheel'],a:'feedpiston',why:'给进活塞、活塞杆及密封件位于给进油缸内。剖看这一组，可理解液压力如何转换成轴向运动。'}];
const state={mode:'overview',selected:null,kit:'rig',scope:'all',exp:0,cut:0,axis:'x',angle:'iso',pins:true,lesson:0,time:0,playing:false,speed:1,loop:false,xray:false,question:0,answers:[],ended:false,search:'',follow:false};
let view=null,cat={},moves={},source={},sets={},all=[],toolsOnly=[],animationFrame=0,lastFrame=0,prevStage=-1,changedAt=0;
const groups={base:'履带与动力舱',tower:'钻桅与给进',power:'动力头与夹持器',drill:'钻杆与取芯示意',nq:'NQ 双管与打捞器'};
const headparts='headcase headmotor headcover shaft gear drivegear bearing chuck'.split(' '),clampParts='clamp clampjaw clampcyl'.split(' '),rodParts=['rod','bit','barrel','core'];
function group(id){if(id?.startsWith('nq'))return 'nq';if(headparts.includes(id)||clampParts.includes(id))return 'power';if(rodParts.includes(id))return 'drill';if('mast rails slider lift sheave carrier feedram feedpiston tiltram'.split(' ').includes(id))return 'tower';return 'base'}
function name(id){return cat[id]?.name||id}
function mode(x){stop();Object.assign(state,{mode:x,selected:null,scope:'all',kit:'rig',exp:0,cut:0,angle:'iso',search:'',xray:false});state.follow=false;if(x==='process'){state.time=0;state.xray=state.lesson===2}if(x==='quiz')state.question=Math.min(state.question,quizzes.length-1);render();apply();focus(null,false)}
function select(id,focusIt=false){if(!cat[id])return;if(state.mode==='quiz'){answer(id);return}if(state.mode==='process'){state.playing=false;toast(name(id));updateTime();return}if(state.mode==='overview')state.mode='structure';state.selected=id;state.kit=id.startsWith('nq')?'nq':'rig';render();apply();if(focusIt)focus([id]);$('panel').scrollTop=0}
function contextIds(){return state.kit==='nq'?toolsOnly:all}
function inspectKit(kit,part){stop();Object.assign(state,{mode:'structure',kit,selected:part,scope:'all',exp:0,cut:0,axis:'x',search:''});render();apply();focus(kit==='nq'?toolsOnly:null)}
function visible(){
 if(state.mode==='process'){const lesson=course[state.lesson].id;if(lesson==='drive')return headparts;if(lesson==='nq')return toolsOnly;return all}
 if(state.mode==='quiz'&&!state.ended){const q=quizzes[state.question];if(q.a.startsWith('nq'))return toolsOnly;if(q.a==='bearing')return headparts;if(q.a==='feedpiston')return sets.tower;return all}
 if(state.mode!=='structure')return all;
 if(state.scope==='only'&&state.selected)return [state.selected];
 if(state.scope==='system'&&state.selected)return headparts.includes(state.selected)?headparts:clampParts.includes(state.selected)?clampParts:sets[group(state.selected)];
 return contextIds()
}
function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function poses(){
 let out={};const set=(ids,move,rotate,pivot)=>ids.forEach(id=>{out[id]={move,rotate,pivot}});
 if(state.mode==='structure'&&state.exp>0){let factor=state.exp;for(const id of visible()){const d=moves[id]||[0,0,0];out[id]={move:d.map(v=>v*factor)}}}
 if(state.mode==='quiz'&&!state.ended){let q=quizzes[state.question];if(q.a==='bearing'||q.a==='feedpiston'||q.a.startsWith('nq'))for(const id of visible())out[id]={move:(moves[id]||[0,0,0]).map(v=>v*.66)}}
 if(state.mode!=='process')return out;
 const f=state.time,l=course[state.lesson].id;
 if(l==='feed'){
    let down=-.39*ease((f-.46)/.28)+.39*ease((f-.76)/.22),spin=(Math.max(0,Math.min(f,.76)-.24))*62;
    set([...headparts,...rodParts,'slider'],[0,down,0]);
    set(['shaft','gear','chuck','rod','bit'],[0,down,0],[0,spin,0],[0,1.835,1.63]);set(['drivegear'],[0,down,0],[0,-spin*26/14,0],[.15,1.835,1.63]);
 }else if(l==='drive'){
    set(['headcase'],[0,-.205*ease(f*5),0]);set(['headcover'],[-.39*ease(f*5),.09*ease(f*5),-.05*ease(f*5)]);
    set(['headmotor'],[.31*ease(f*5),.09*ease(f*5),-.10*ease(f*5)]);
    const spin=Math.max(0,f-.25)*20;
    set(['gear','shaft','chuck'],[0,0,0],[0,spin,0],[0,1.835,1.63]);set(['drivegear'],[0,0,0],[0,-spin*26/14,0],[.15,1.835,1.63])
 }else if(l==='shift'){
    const up=.16*ease((f-.15)/.23),side=.43*(ease((f-.40)/.22)-ease((f-.76)/.20));
    set(headparts,[side,up,0]);set(['slider'],[0,up,0]);
 }else{
    const lower=-.105*ease((f-.25)/.24),lift=.75*ease((f-.66)/.32);
    set(['nqinner','nqlifter','nqcase','nqlatch','nqspear','nqcore'],[0,lift,0]);
    set(['nqovershot','nqdogL','nqdogR'],[0,lower+lift,0]);const open=.19*(1-ease((f-.45)/.15));set(['nqdogL'],[0,lower+lift,0],[0,0,-open],[-.021,.999,1.63]);set(['nqdogR'],[0,lower+lift,0],[0,0,open],[.021,.999,1.63]);
 }
 return out
}
function apply(){if(!view)return;let ids=visible();if(state.mode==='process'&&state.lesson===2&&state.xray)ids=ids.filter(id=>!['nqouter','nqguide'].includes(id)).concat('windownqouter','windownqguide');view.setState({visible:ids,selected:state.mode==='structure'?state.selected:null,poses:poses(),cut:state.mode==='structure'?state.cut:0,sectionAxis:state.axis});if(state.mode==='process'&&state.lesson===2&&state.follow)view.focus(['nqdogL','nqdogR','nqspear'],'iso',false);pins()}
function focus(ids=null,animate=true){
 if(!view)return;let target=ids||visible(),angle=state.angle,box=null;
 if(state.mode==='process'&&!ids){
  if(state.lesson===1){box=[[-.58,1.51,1.22],[.7,2.40,1.88]];if(angle==='iso')angle='detail'}
  if(state.lesson===2){box=[[-.13,.07,1.5],[.13,1.91,1.76]]}
  if(state.lesson===3)target=[...headparts,...clampParts,'rod'];
 }
 view.focus(target,angle,animate,box);
}
function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(changedAt);changedAt=setTimeout(()=>$('toast').classList.remove('show'),2100)}
function stop(){state.playing=false;cancelAnimationFrame(animationFrame);animationFrame=0;lastFrame=0}
function panelHead(ey,title,desc=''){return '<div class="panel-head"><div class="kicker">'+ey+'</div><h2>'+title+'</h2>'+(desc?'<p>'+desc+'</p>':'')+'</div>'}
function entry(i,title,sub,action){return '<button class="entry" '+action+'><span class="index-num">'+i+'</span><span><strong>'+title+'</strong><small>'+sub+'</small></span><b>↗</b></button>'}
function overview(){
 return panelHead('FIELD NOTES　/　整机','先沿钻轴读懂整机','从桅顶往下找导轨、动力头和孔口夹持器，再沿履带上方回看动力舱。点选模型上的部件，可进入它的拆解页。')+
 '<button class="feature-photo" data-photo="plates/head.jpg" data-caption="动力头 · 三维模型图版"><img src="'+asset('plates/head.jpg')+'" alt="动力头局部建模图"><span>动力头图版　↗</span></button><div class="section"><h3>学习入口</h3>'+
 entry('01','打开动力头','揭开箱盖，辨认传动件、轴承与主轴。','data-launch="head"')+entry('02','沿钻桅看给进','比较固定件与随钻头运动的部件。','data-lesson="0"')+entry('03','拆看 NQ 双管钻具','按原册编号认识内外管与打捞器。','data-launch="nq"')+'</div>'+
 '<div class="section"><p class="sub">建模对象为实拍 SDL-A1/100。内构、配套课例和实拍所见的依据可在各部件卡中查阅。</p></div>'
}
function catalogList(q=state.search){const ids=contextIds(),query=q.trim().toLowerCase();return Object.entries(groups).map(([k,title])=>{let filtered=ids.filter(id=>group(id)===k&&(!query||(id+' '+name(id)+' '+(cat[id]?.function||'')).toLowerCase().includes(query)));return filtered.length?'<details '+(query||k===group(state.selected)?'open':'')+'><summary>'+title+'　<small>'+filtered.length+'</small></summary>'+filtered.map(id=>'<button class="'+(id===state.selected?'active':'')+'" data-part="'+id+'">'+esc(name(id))+'</button>').join('')+'</details>':''}).join('')||'<p class="sub">没有匹配部件，试试“主轴”“NQ”或“油缸”。</p>'}
function partCard(id){if(!id)return '<div class="panel-head"><div class="kicker">ASSEMBLY INDEX</div><h2>部件目录</h2><p>点选模型或目录中的部件，然后拖动分解滑块。也可以只显示所属系统，再用剖切查看内部。</p></div>';
 const d=cat[id]||{};return panelHead('PART STUDY　/　'+esc(groups[group(id)]),esc(name(id)))+'<div class="section"><div class="row"><button class="primary" data-focus="'+id+'">聚焦部件</button><button class="soft" data-scope="system">只看总成</button><button class="soft" data-scope="only">只看此件</button></div><dl class="details-list">'+[['怎样辨认',d.observation],['作用',d.function],['与邻件的关系',d.relation],['资料依据',d.evidence]].map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(v||'详见资料索引。')+'</dd>').join('')+'</dl>'+ (group(id)==='nq'?'<a class="src-link" href="'+officialBook+(id.startsWith('nqdog')||id==='nqovershot'?25:24)+'" target="_blank" rel="noopener">核对原册分解图 ↗</a>':'')+oemPartLink(id)+'</div>'}
function structure(){return partCard(state.selected)+'<div class="section"><div class="row" style="margin-bottom:9px"><button class="soft '+(state.kit==='rig'?'on':'')+'" data-kit="rig">整机部件</button><button class="soft '+(state.kit==='nq'?'on':'')+'" data-kit="nq">NQ 钻具</button></div><input type="search" autocomplete="off" id="search" class="search" placeholder="查找部件或功能" aria-label="查找部件或功能" value="'+esc(state.search)+'"><div class="tree" id="tree">'+catalogList()+'</div></div>'}
function structureTools(){return '<div class="toolbox"><div class="row"><strong class="thin">'+(state.scope==='system'?'所属系统':state.scope==='only'?'部件单独观察':'全部部件')+'</strong><button class="control" data-scope="all">显示全套</button><button class="control" data-resetpart="1">合拢复位</button></div><div class="range-row"><label for="exp">拆解距离</label><input id="exp" type="range" min="0" max="100" value="'+Math.round(state.exp*100)+'"><span id="expval" class="readout">'+Math.round(state.exp*100)+'%</span></div><div class="range-row"><label for="cut">剖切深度</label><input id="cut" type="range" min="0" max="98" value="'+Math.round(state.cut*100)+'"><span id="cutval" class="readout">'+Math.round(state.cut*100)+'%</span><select id="axis" class="inline-select" aria-label="剖切方向">'+['x','y','z'].map((a,i)=>'<option '+(state.axis===a?'selected':'')+' value="'+a+'">'+['左右','上下','前后'][i]+'</option>').join('')+'</select></div></div>'}
function stageNo(){return Math.min(3,Math.floor(state.time*4))}
function process(){const l=course[state.lesson],s=stageNo();return panelHead('KINEMATICS　/　运动课例',l.name)+
 '<div class="section"><label class="thin" for="lesson">选择演示</label> <select class="inline-select" id="lesson">'+course.map((x,i)=>'<option value="'+i+'" '+(i===state.lesson?'selected':'')+'>'+x.name+'</option>').join('')+'</select><div class="process-step"><span class="kicker">'+l.sub+'</span><h3 id="stepName">'+l.steps[s][0]+'</h3><p id="stepDesc">'+l.steps[s][1]+'</p></div><div class="step-nav">'+l.steps.map((p,i)=>'<button class="'+(i===s?'active':'')+'" data-jump="'+i+'"><span class="index-num">0'+(i+1)+'</span>'+p[0]+'</button>').join('')+'</div>'+
 (state.lesson===2?'<button data-xray="1" class="control '+(state.xray?'on':'')+'">'+(state.xray?'显示完整外管':'打开外管观察窗')+'</button> <button data-follow="1" class="control '+(state.follow?'on':'')+'">'+(state.follow?'返回取芯全景':'跟随打捞钩')+'</button>':'')+'</div><div class="section"><p class="sub">'+(state.lesson===2?'独立配套钻具课例。编号与提芯原理来自原册电子页 21、24、25。管长与运动行程为了课堂观察作了缩短。':state.lesson===1?'展示马达、齿轮与主轴的传动关系。模型齿数、传动比与快慢均作教学表达。':state.lesson===3?'同型号操作手册第 72 页记录动力头侧滑。动画区分横移与给进；连接解除和钻杆支承已作为前置场景设置。':'动画演示部件间的相对运动。工作转速、压力及现场操纵次序请查阅本机随车文件。')+'</p></div>'}
function processTools(){return '<div class="toolbox"><div class="row"><button id="play" class="primary">'+(state.playing?'Ⅱ 暂停':'▶ 播放')+'</button><button data-rewind="1" class="soft">从头播放</button><select class="inline-select" id="speed" aria-label="播放速度">'+[.5,1,1.5,2].map(v=>'<option '+(state.speed===v?'selected':'')+' value="'+v+'">'+v+'×</option>').join('')+'</select><button class="soft '+(state.loop?'on':'')+'" data-loop="1">循环</button><button class="soft" data-motion-focus="1">聚焦动作</button></div><div class="range-row"><label for="time">时间轴</label><input id="time" type="range" min="0" max="1000" value="'+Math.round(state.time*1000)+'"><span id="timeval" class="readout"></span></div></div>'}
function launchLesson(i){stop();Object.assign(state,{mode:'process',lesson:i,time:0,angle:'iso',xray:i===2,follow:false,selected:null,cut:0,exp:0});render();apply();focus(null,false)}
function updateTime(){if(state.mode!=='process')return;const s=stageNo(),l=course[state.lesson];if($('time')){$('time').value=Math.round(state.time*1000);$('timeval').textContent=(state.time*l.duration).toFixed(1)+'s';$('play').textContent=state.playing?'Ⅱ 暂停':'▶ 播放'}
 if(prevStage!==s){prevStage=s;if($('stepName')){$('stepName').textContent=l.steps[s][0];$('stepDesc').textContent=l.steps[s][1];document.querySelectorAll('[data-jump]').forEach((b,i)=>b.classList.toggle('active',i===s))}}}
function tick(t){if(!state.playing)return;animationFrame=requestAnimationFrame(tick);if(!lastFrame){lastFrame=t;return}if(t-lastFrame< (view?.getMode()==='software'?65:33))return;state.time+=(t-lastFrame)*.001*state.speed/course[state.lesson].duration;lastFrame=t;if(state.time>=1){if(state.loop)state.time=0;else{state.time=1;stop()}}apply();updateTime()}
function play(){if(state.playing){stop();updateTime();return}if(state.time>=.999)state.time=0;state.playing=true;lastFrame=0;updateTime();animationFrame=requestAnimationFrame(tick)}
function answer(id){if(state.ended||state.answers[state.question]!=null)return;const q=quizzes[state.question];state.answers[state.question]=id;render();apply();if(id!==q.a)toast('可在反馈中定位正确部件')}
function quiz(){if(state.ended){const n=state.answers.filter((a,i)=>a===quizzes[i].a).length;let best=n;try{best=Math.max(n,+localStorage.getItem('pg-best')||0);localStorage.setItem('pg-best',best)}catch{}return panelHead('SELF CHECK　/　学习记录','本轮 '+n+' / '+quizzes.length,'本设备保留的最高成绩为 '+best+' / '+quizzes.length+'。')+'<div class="section">'+quizzes.map((q,i)=>entry(state.answers[i]===q.a?'✓':'×',esc(name(q.a)),esc(q.why),'data-review="'+q.a+'"')).join('')+'<button class="primary" data-retry="1">重新练习</button></div>'}
 const q=quizzes[state.question],a=state.answers[state.question];return panelHead('SELF CHECK　/　'+String(state.question+1).padStart(2,'0')+' OF 06','识图自测')+'<div class="section"><h3>'+q.q+'</h3><p class="sub">可以直接点三维模型作答，也可从下列部件中选择。</p>'+q.ids.map(id=>'<button class="option" data-answer="'+id+'" '+(a?'disabled':'')+'>'+esc(name(id))+'</button>').join('')+
 (a?'<div class="'+(a===q.a?'good':'bad')+'"><strong>'+(a===q.a?'答对了':'你选择了'+esc(name(a))+'，正确部件是'+esc(name(q.a)))+'</strong><br>'+q.why+'</div><div class="row" style="margin-top:9px"><button class="primary" data-next="1">'+(state.question===quizzes.length-1?'查看成绩':'下一题')+'</button><button class="soft" data-focus="'+q.a+'">定位正确部件</button></div>':'')+'</div>'}
function oemPage(p){return source.sourcePages?.[p]||source.pageImageBaseUrl+('0'+p).slice(-2)+'.png'}
function oemPartLink(id){const g=group(id);if(g==='nq')return '';let p=({console:65,gear:70,drivegear:70,headmotor:70,shaft:70,headcase:70,clamp:19,clampjaw:19,clampcyl:19,engine:18,feedram:69,feedpiston:69,slider:72})[id]||(g==='power'?19:g==='tower'?17:g==='base'?17:18);return '<a class="src-link" href="'+oemPage(p)+'" target="_blank" rel="noopener">同型号操作手册 · 第 '+p+' 页 ↗</a>'}
const labels=[['mast','侧视桅体与缸杆'],['head','动力头近景'],['chassis','履带与动力舱'],['exploded','动力头分解'],['hero','整机轴测'],['rear','整机背面']];
function openDlg(title,body){$('dialogTitle').textContent=title;$('dialogBody').innerHTML=body;if(!$('dialog').open)$('dialog').showModal();$('dialog').scrollTop=0}
function sourceLink(url,label,where){return '<a class="src-link" target="_blank" rel="noopener" href="'+url+'"><strong>'+label+'</strong><span>'+where+'　↗</span></a>'}
function gallery(paths){return '<div class="gallery">'+paths.map(([p,caption])=>'<button data-photo="'+p+'" data-caption="'+caption+'"><img loading="lazy" src="'+asset(p)+'" alt="'+caption+'"><small>'+caption+'</small></button>').join('')+'</div>'}
function sources(){openDlg('资料索引 · 实拍、手册与模型图版','<h3>现场实拍</h3>'+'<p>现场照片请在原站资料索引查看。</p><button class="control" data-original-photo="1">打开原站实拍资料 ↗</button>'+'<h3>同型号操作手册</h3><p>湖南融探智能装备有限公司《SDL-A1/100 型数字化多功能履带钻机操作手册》。下表为厂家机型参考值，最大扭矩和最高钻速对应的工况可不同。</p>'+
 '<div class="specs">'+(source.modelReferenceSpecifications||[]).map(s=>'<a href="'+oemPage(s.page)+'" target="_blank" rel="noopener"><small>'+esc(s.name)+'</small><b>'+esc(s.value)+' <em>'+esc(s.unit)+'</em></b><span>p.'+s.page+' ↗</span></a>').join('')+'</div>'+
 sourceLink(source.catalogUrl,'厂家手册目录','厂家官网')+sourceLink(oemPage(17),'整机组成','第 17 页')+sourceLink(oemPage(65),'操纵台部件辨识','第 65 页')+sourceLink(oemPage(70),'动力头回转','第 70 页')+sourceLink(oemPage(72),'动力头侧滑','第 72 页')+
 '<h3>融探数字化钻机电子手册</h3><p>你提供的产品册中，盘古整机页为 SDL-A1/300。此处引用配套钻具分册，NQ 课例编号可与原图逐件对照。</p>'+sourceLink(officialBook+6,'盘古系列机型对照','电子页 6')+sourceLink(officialBook+21,'绳索取芯工具','电子页 21')+sourceLink(officialBook+24,'NQ 双管总成','电子页 24 · 印刷页 10')+sourceLink(officialBook+25,'NQ 打捞器','电子页 25 · 印刷页 11')+
 '<h3>三维图版</h3>'+gallery(labels.map(([p,t])=>['plates/'+p+'.jpg',t]))+
 '<h3>建模依据</h3><p>整机红色钻桅、象牙色机罩、履带、滑轨、动力头和拖链的外形依据三张实拍重建。内部齿轮齿数、轴承排列、舱内元件安装位置和动画行程采用教学示意。NQ 系列是独立配套钻具课例。</p><p class="sub">[!!! 事实断层：资料不足，无法确认]　尚无该实训样机序列号对应的装配图、尺寸测量或选配清单。模型不能用于加工放样。原厂页面需要联网查看。</p>')}
function help(){openDlg('三维手册操作指南','<h3>观察与拆解</h3><p>拖动旋转，滚轮或双指缩放。用 Shift＋拖动、鼠标右键拖动或双指拖动可平移。聚焦三维画布后，用方向键转动，＋／－缩放。用视角菜单和准星按钮可随时重新取景。</p><p>点选部件后，可在部件卡中读它的作用。“只看系统”保留相邻部件，“只看此件”适合辨认被遮住的零件。用视窗下方的滑块调整拆解距离和剖切深度。</p><h3>演示与自测</h3><p>“作业动画”可选择课例、点选分步、变速或暂停拖动。NQ 课例可剖开外管，直接观察捞矛头和内管。“识图自测”支持在三维模型上点选，也可以使用候选名称。</p><p>本页提供模型、教学文字与三维图版。现场照片请在资料索引中打开原站查看；标有 ↗ 的外部资料需要网络。</p>')}
function photos(path,caption){openDlg(caption,'<button class="soft" data-sources="1">‹ 返回资料索引</button><img class="large-photo" src="'+asset(path)+'" alt="'+esc(caption)+'">')}
const anchors=[['mast','钻桅',[.17,4.10,1.2],true],['headcase','动力头',[.24,1.83,1.64],false],['tracks','履带底盘',[.73,.37,-.76],true]];
function pins(){if(!view)return;const layer=$('markerLayer');const show=(state.mode==='overview'&&state.pins)||(state.mode==='process'&&state.lesson===2&&!state.follow);
 if(!show){if(layer.childElementCount)layer.replaceChildren();return}
 const items=state.mode==='process'?[['nqovershot','打捞器',[0,1.10,1.63],false],['nqinner','内管',[0,.45,1.63],false],['nqbit','钻头 · 留孔',[0,.10,1.63],true]]:anchors;
 const markKey=state.mode+items.length;if(layer.dataset.key!==markKey||!layer.childElementCount){layer.dataset.key=markKey;layer.innerHTML=items.map(([id,label,pt,flip])=>'<button class="pin'+(flip?' flip':'')+'" data-part="'+id+'"><span>'+label+'</span></button>').join('')}
 const bounds=layer.getBoundingClientRect();items.forEach(([id,_,pt,flip],i)=>{const a=view.project(pt,id),b=layer.children[i];if(!b)return;b.style.visibility=a.visible?'visible':'hidden';b.style.left=Math.max(flip?84:6,Math.min(a.x,bounds.width-(flip?8:83)))+'px';b.style.top=Math.max(12,Math.min(a.y,bounds.height-13))+'px'})
}
function render(){document.querySelectorAll('[data-mode]').forEach(b=>{let on=b.dataset.mode===state.mode;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
 $('stageTitle').textContent=({overview:'整机观察　/　SDL-A1/100',structure:(state.kit==='nq'?'NQ 配套钻具':'整机')+'　/　结构观察',process:'运动演示　/　'+course[state.lesson].name,quiz:'识图练习　/　'+(state.ended?'本轮成绩':(state.question+1)+' of 6')})[state.mode];
 $('angle').value=state.angle;$('markers').hidden=state.mode!=='overview';$('markers').classList.toggle('on',state.pins);$('panel').innerHTML=state.mode==='overview'?overview():state.mode==='structure'?structure():state.mode==='process'?process():quiz();
 $('tools').innerHTML=state.mode==='structure'?structureTools():state.mode==='process'?processTools():'';
 $('scaleLegend').textContent=state.mode==='process'&&state.lesson===2?'NQ 独立配套课例 · 管长缩短展示':'模型比例示意';
 if(state.mode==='process'){prevStage=-1;updateTime()}pins()
}
function launchSystem(id){inspectKit('rig',id);state.scope='system';state.exp=.42;render();apply();focus(visible(),false)}
function inputAction(event){let x=event.target;if(x.id==='search'){state.search=x.value;$('tree').innerHTML=catalogList(x.value);return}
 if(x.id==='exp'||x.id==='cut'){state[x.id]=+x.value/100;$(x.id+'val').textContent=x.value+'%';apply()}if(x.id==='time'){stop();state.time=+x.value/1000;apply();updateTime()}}
document.addEventListener('input',inputAction);
document.addEventListener('change',e=>{let x=e.target;if(x.id==='axis'){state.axis=x.value;apply()}else if(x.id==='angle'){state.angle=x.value;focus()}else if(x.id==='lesson')launchLesson(+x.value);else if(x.id==='speed')state.speed=+x.value});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.originalPhoto){window.open('https://pangu-drill-atlas.yunjinzh.chatgpt.site','_blank','noopener,noreferrer');return}
 if(d.mode){if(!view)return;mode(d.mode);return}
 if(d.part){select(d.part,true);return}
 if(d.review){inspectKit(group(d.review)==='nq'?'nq':'rig',d.review);state.scope='system';state.exp=.5;render();apply();focus();return}
 if(d.focus){focus([d.focus]);return}
 if(d.scope){state.scope=d.scope;render();apply();focus();return}
 if(d.kit){inspectKit(d.kit,null);return}
 if(d.launch){if(d.launch==='head')launchSystem('headcase');else inspectKit('nq','nqinner');return}
 if(d.lesson!=null){launchLesson(+d.lesson);return}
 if(d.motionFocus){if(state.lesson===1){view.focus(['gear','drivegear','bearing','shaft'],'detail',true)}else if(state.lesson===2){state.follow=true;render();apply()}else focus([...headparts,...clampParts,'rod']);return}if(d.photo){photos(d.photo,d.caption);return}
 if(d.sources){sources();return}
 if(d.resetpart){state.exp=0;state.cut=0;state.scope='all';render();apply();focus();return}
 if(d.jump!=null){stop();state.time=+d.jump/4;apply();updateTime();return}
 if(d.rewind){stop();state.time=0;apply();play();return}
 if(d.loop){state.loop=!state.loop;render();return}
 if(d.follow){state.follow=!state.follow;render();apply();if(!state.follow)focus(null,false);return}if(d.xray){state.xray=!state.xray;render();apply();return}
 if(d.answer){answer(d.answer);return}
 if(d.next){if(state.question===quizzes.length-1)state.ended=true;else state.question++;render();apply();focus(null,false);return}
 if(d.retry){state.question=0;state.answers=[];state.ended=false;render();apply();focus(null,false);return}
 switch(b.id){case 'markers':state.pins=!state.pins;render();break;case 'homeView':state.angle='iso';$('angle').value='iso';focus();break;case 'zoomIn':view?.zoom(1.25);break;case 'zoomOut':view?.zoom(.8);break;case 'play':play();break;case 'guide':help();break;case 'sources':sources();break;case 'closeDlg':$('dialog').close();break;case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>toast('当前窗口不支持全屏'));break}
});
$('dialog').addEventListener('click',e=>{if(e.target===$('dialog')){let b=$('dialog').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('dialog').close()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state.playing){stop();updateTime()}});
(async()=>{try{
 let [raw,meta,mv,refs]=await Promise.all([bytes('rig.bin.gz'),json('catalog.json'),json('moves.json'),json('references.json')]);cat=meta;moves=mv;source=refs;all=Object.keys(cat).filter(id=>!id.startsWith('nq'));toolsOnly=Object.keys(cat).filter(id=>id.startsWith('nq'));for(let k in groups)sets[k]=Object.keys(cat).filter(id=>group(id)===k);
 const decoded=raw[0]===0x1f&&raw[1]===0x8b?globalThis.RigGunzip(raw):raw;const model=decodeGLB(decoded);view=await RigView.create($('scene'),model,{getImage:async path=>{const im=new Image();im.crossOrigin='anonymous';im.src=asset(path);await im.decode();return im},onPick:id=>select(id.replace(/^window/,'')),onChange:pins});
 $('load').hidden=true;$('status').textContent=view.getMode()==='webgl'?'WebGL 三维视图':'兼容三维视图';render();apply();focus(null,false);document.body.dataset.ready='yes';
 }catch(err){console.error(err);$('status').textContent='模型载入失败';$('load').innerHTML='模型未能载入，请重新打开文件或刷新页面。';$('panel').innerHTML=overview();document.body.dataset.ready='error'}})()

})();
