"use strict";
const $=id=>document.getElementById(id);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const MODE={free:'自由模式',level:'闯关模式',daily:'每日挑战'};
const dateKey=(date=new Date())=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
const dailyFor=key=>{const day=Math.floor(Date.parse(key+'T00:00:00Z')/86400000),i=((day%3)+3)%3;return [{type:'streak',name:'一口气跳完',detail:'连续跳过 20 个蛋糕，中途不能掉落。',goal:20},{type:'pink',name:'只爱草莓',detail:'连续落在 10 个粉色蛋糕上。其他颜色会结束本局。',goal:10},{type:'center',name:'奶油靶心',detail:'在同一局中获得 6 次中心落点。普通落点也可以继续。',goal:6}][i]};
const skinId=k=>'daily'+k.replaceAll('-','');
const dateFromSkin=id=>id.slice(5,9)+'-'+id.slice(9,11)+'-'+id.slice(11,13);
function prng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let n=Math.imul(seed^seed>>>15,1|seed);n=n+Math.imul(n^n>>>7,61|n)^n;return ((n^n>>>14)>>>0)/4294967296}}
const items=[
 {id:'white',n:'原色白衣',group:'skin',start:true},{id:'peach',n:'蜜桃奶霜',group:'skin',cost:12},{id:'mint',n:'薄荷汽水',group:'skin',cost:24},
 {id:'lemon',n:'柠檬奶油',group:'skin',unlock:3},{id:'sky',n:'海盐苏打',group:'skin',unlock:6},{id:'lilac',n:'紫芋奶昔',group:'skin',unlock:9},
 {id:'mix',n:'缤纷拼盘',group:'cake',start:true},{id:'straw',n:'草莓鲜奶',group:'cake',cost:16},{id:'mintcake',flavor:'mint',n:'开心果慕斯',group:'cake',cost:24},{id:'cocoa',n:'可可千层',group:'cake',cost:32},
 {id:'ube',flavor:'moon',n:'月光芋云',group:'cake',cost:3,shard:true},{id:'royal',n:'星糖莓塔',group:'cake',cost:6,shard:true}];
const KEY='cakeHopSugarIslesV1',fresh=()=>({coins:0,shards:0,maxLevel:1,best:{free:0,level:0,daily:0},owned:['white','mix'],base:'boy',look:'white',cake:'mix',sound:true,earned:[],claimed:[]});
function readSave(){let s=fresh();try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(!v||typeof v!=='object')return s;for(const k of ['coins','shards','maxLevel'])if(Number.isSafeInteger(v[k])&&v[k]>=(k==='maxLevel'?1:0))s[k]=v[k];for(const k of ['owned','earned','claimed'])if(Array.isArray(v[k]))s[k]=[...new Set([...s[k],...v[k].filter(x=>typeof x==='string')])];for(const k of Object.keys(s.best))if(Number.isSafeInteger(v.best?.[k])&&v.best[k]>=0)s.best[k]=v.best[k];if(v.base==='girl')s.base='girl';if(s.owned.includes(v.look))s.look=v.look;if(s.owned.includes(v.cake))s.cake=v.cake;s.sound=v.sound!==false}catch{}return s}
let save=readSave(),saveWarn=false;
function persist(){try{localStorage.setItem(KEY,JSON.stringify(save))}catch{if(!saveWarn){saveWarn=true;toast('当前浏览器无法保存，进度仅在本次打开期间有效。')}}}
const play=$('play'),scene=$('scene'),ctx=play.getContext('2d',{alpha:false}),dialog=$('dialog');
let mode='free',level=save.maxLevel,today=dateKey(),runDay=today,task=dailyFor(today),state='ready',pausedState='stand',modal='',browseLevel=level;
let coinsFlying=[];
let W=490,H=274,platforms=[],runner={},on=null,camera=0,score=0,centers=0,streak=0,runGold=0,runShard=0,charge=0,hold=0,holdSince=0,lastCharge=0,missHint='',elapsed=0,effects=[],messageTime=0,rng=Math.random,pointer=null,dragStart=0,steerPointer=null,steer=0,keys=new Set(),lastNow=0;
const PHYS={g:545,chargeTime:.92};
const goalFor=l=>6+2*l;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const background=new Image();background.src='mountain.webp';
const cakesCache=new Map();
function cakeSprite(w,kind,seed){const key=w+'/'+kind+'/'+(seed%7);if(!cakesCache.has(key)){const a=Art.cv(w+4,64);Art.drawCake(a.getContext('2d'),w/2+1,29,w,kind,seed%7);cakesCache.set(key,a)}return cakesCache.get(key)}
function drawIcon(c,k,x,y,w,h){c.drawImage(Art.icon(k),Math.round(x),Math.round(y),w,h)}
const meters=Array.from({length:16},()=>{const el=document.createElement('span');$('meter').append(el);return el});
let powerDrawn=-1;
function drawPower(){const p=Math.round(charge*100);if(powerDrawn===p)return;powerDrawn=p;$('powerLabel').textContent=p+'%';meters.forEach((s,i)=>s.classList.toggle('on',i<Math.round(charge*meters.length)))}
function refreshUI(){const ready=state==='ready',end=state==='failed'||state==='won';$('coins').textContent=save.coins;$('shards').textContent=save.shards;$('score').textContent=String(score).padStart(3,'0');$('record').textContent='最佳 '+save.best[mode];
 $('avatarName').textContent=(save.look==='white'?'白衣':'')+(save.base==='girl'?'女孩':'男孩');Art.fill($('avatarMini'),Art.avatar(save.base,save.look));Art.fill($('soundBtn'),save.sound?'sound':'mute');$('soundBtn').setAttribute('aria-label',save.sound?'关闭音效':'开启音效');$('soundBtn').setAttribute('aria-pressed',String(save.sound));
 $('modeMini').textContent=MODE[mode];$('actionText').textContent=ready?'开始游戏':end?'再来一局':state==='paused'?'继续游戏':state==='boost'?'自动攀升':state==='rescue'?'泡泡救援':state==='air'||state==='fall'?'跳跃中':state==='charge'?'松手起跳':'按住蓄力';$('actionIcon').textContent=ready||end||state==='paused'?'▶':'◆';$('mainBtn').disabled=['boost','rescue','fall'].includes(state);$('pauseBtn').disabled=ready||end;$('pauseBtn').textContent=state==='paused'?'▶':'Ⅱ';$('pauseBtn').ariaLabel=state==='paused'?'继续游戏':'暂停游戏';
 $('sceneHint').textContent=ready?(mode==='free'?'第一层有弹簧！蓄力，等虚线落在蛋糕上再松手':mode==='level'?'第 '+level+' 关 · 跳过 '+goalFor(level)+' 个蛋糕':'今日任务 · '+task.detail):'';
 $('goalHud').textContent=mode==='level'?'第 '+level+' 关　'+score+' / '+goalFor(level):mode==='daily'?task.name+'　'+(task.type==='center'?centers:score)+' / '+task.goal:'';
 $('claimDaily').hidden=!(mode==='daily'&&save.earned.includes(today)&&!save.claimed.includes(today));
 document.querySelectorAll('.modecard').forEach(b=>{b.classList.toggle('chosen',b.dataset.mode===mode);b.setAttribute('aria-pressed',String(b.dataset.mode===mode))});drawPower();syncTrail()}
function resize(){const {width,height}=scene.getBoundingClientRect();if(!width||!height)return;let h=274,w=Math.round(width/height*h);if(w<222){w=222;h=Math.round(w*height/width)}W=w;H=h;play.width=w;play.height=h;ctx.imageSmoothingEnabled=false}
new ResizeObserver(resize).observe(scene);
let audio=null;
function tone(f,d=0.07,delay=0,type='sine',gain=.045){if(!save.sound||!audio||audio.state!=='running')return;try{let osc=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;osc.type=type;osc.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(gain,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);osc.connect(g).connect(audio.destination);osc.start(t);osc.stop(t+d+.02)}catch{}}
function primeAudio(){if(!save.sound)return;try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function jingle(){[523,659,784,1046].forEach((n,i)=>tone(n,.14,i*.075,'triangle',.065))}
let toastTimer;
function toast(s){$('toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').textContent=''},2400)}
function speak(s,seconds=1){$('callout').textContent=s;messageTime=seconds}

function flavorFor(id){if(mode==='daily'&&task.type==='pink')return 'straw';const item=items.find(i=>i.group==='cake'&&i.id===save.cake);if(item&&item.id!=='mix')return item.flavor||item.id;const sequence=['straw','mint','ube','lemon','cocoa','blue'];return sequence[id<sequence.length?id:Math.abs(Math.imul(id,2654435761)>>>7)%sequence.length]}
const supplies = {
 spring: {name:'布丁弹簧', short:'自动连跳 3 层', text:'踩中后自动弹向上方三个蛋糕，每一次落地都计入攀登层数。'},
 rocket: {name:'草莓火箭', short:'极速上升 5 层', text:'连续飞过五段登山路线，沿途照常收金币。到达关卡终点会立刻停下。'},
 shield: {name:'泡泡护盾', short:'接住一次失足', text:'第一次跳空时，泡泡会把你送回刚才站稳的蛋糕。护盾最多保留一个。'},
 magnet: {name:'糖果磁铁', short:'吸附 5 层金币', text:'接下来的五层，吸走两条路线上的所有金币。遇到一串金币的岔路尤其划算。'}
};
const peaks = ['草莓山麓','薄荷云腰','星糖峰顶'];
let chosenRoute = null;
let pack, ride, rescue;

function routeOptions() {
 return on ? platforms.filter(p => p.id === on.id + 1) : [];
}
function targetCake() {
 return chosenRoute || routeOptions()[0];
}
function pickupName(p) {
 if (!p) return '山顶营地';
 if (p.decoy) return '异色蛋糕';
 if (p.pickup) return supplies[p.pickup].name;
 return p.coins ? '糖心金币 ×' + p.coins : '奶油蛋糕';
}
function setRoute(p) {
 if (!p || !['ready','stand','charge'].includes(state)) return;
 chosenRoute = p;
 refreshUI();
}
function syncTrail() {
 const floor = on?.id || 0;
 const region = Math.floor(floor / 12) % peaks.length;
 $('zoneName').textContent = peaks[region];
 $('worldName').textContent = 'PEAK ' + String(1 + Math.floor(floor / 36)).padStart(2,'0');
 $('nextCamp').textContent = (12 - floor % 12) + ' 层';
 $('campName').textContent = '下一站 · ' + peaks[(region + 1) % peaks.length];
 $('trailFill').style.width = (floor % 12 / 12 * 100) + '%';
 const target = targetCake();
 $('routeName').textContent = pickupName(target);
 $('routeBtn').disabled = routeOptions().length < 2 || !['ready','stand'].includes(state);
 const equipment = [];
 if (pack.shield) equipment.push('护盾 ×1');
 if (pack.magnet) equipment.push('磁铁 '+pack.magnet+' 层');
 if (ride) equipment.push(supplies[ride.kind].name+' · 余 '+ride.left+' 层');
 $('gearHud').textContent = equipment.join('　');
}
function mountainSupply(id) {
 if (id === 1) return 'spring';
 if (id === 3 || id === 5) return 'shield';
 if (id === 6) return 'magnet';
 if (id === 8) return 'rocket';
 if (id % 4 !== 0) return null;
 return ['magnet','spring','shield','rocket'][Math.floor(rng() * 4)];
}
function addPlatform() {
 const prev = platforms.filter(p => !p.alt).at(-1);
 const id = prev ? prev.id + 1 : 0;
 const difficulty = mode === 'level' ? Math.min(1,(level-1)/15) : Math.min(.7,id/110);
 const firstX = [-32, 24, -25, 47, -13, -49, 16, 54, -22];
 let x = firstX[id];
 if (x === undefined) {
  const lane = prev.x > 32 ? -1 : prev.x < -32 ? 1 : rng() > .5 ? 1 : -1;
  x = clamp(prev.x + lane * Math.round(30 + rng()*33 + difficulty*9), -60, 60);
 }
 const rise = id <= 1 ? 51 : Math.round(47 + rng()*8 + difficulty*13);
 const y = prev ? prev.y - rise : 0;
 const w = !id ? 80 : Math.round(58 - difficulty*15 + rng()*5);
 const pinkOnly = mode === 'daily' && task.type === 'pink';
 const strictStreak = mode === 'daily' && task.type === 'streak';
 let pickup = mountainSupply(id);
 if (strictStreak && pickup === 'shield') pickup = 'magnet';
 const p = {id,x,y,w,kind:flavorFor(id),seed:Math.floor(rng()*60),coins:!pickup&&id?1:0,pickup,bounce:0,alt:false,decoy:false};
 platforms.push(p);
 const fork = id && (pinkOnly || id === 1 || id === 6 || id === 8 || id % 5 === 2);
 if (fork) {
  const ax = x >= 0 ? -65 : 65;
  let supply = !pinkOnly && !pickup && id%2 === 0 ? 'magnet' : null;
  platforms.push({...p,x:ax,y:y+3,w:48,kind:pinkOnly?'ube':save.cake==='mix'?['lemon','blue','mint'][id%3]:p.kind,
   pickup:supply,coins:supply?0:3,alt:true,decoy:pinkOnly});
 }
 return p;
}
function populate() {
 while (!platforms.length || platforms.at(-1).id < (on?.id || 0) + Math.ceil(H/45) + 3) addPlatform();
 platforms = platforms.filter(p=>p.id >= (on?.id || 0)-4);
}

function dismiss(){modal='';if(dialog.open)dialog.close()}
function resetRun(nextState='ready'){dismiss();today=dateKey();runDay=today;task=dailyFor(today);score=centers=streak=runGold=runShard=0;state=nextState;charge=0;hold=0;pointer=steerPointer=null;keys.clear();steer=0;effects=[];speak('',0);
 rng=mode==='level'?prng(1457+level*9271):mode==='daily'?prng(Number(today.replaceAll('-',''))):Math.random;platforms=[];on=null;camera=0;pack={shield:false,magnet:0};chosenRoute=ride=rescue=null;coinsFlying=[];on=addPlatform();runner={x:on.x,y:on.y,vx:0,vy:0};populate();refreshUI();if(nextState==='stand')play.focus({preventScroll:true})}
function tickDate(){const k=dateKey();if(k===today)return;today=k;if(state==='ready'&&mode==='daily'&&!dialog.open)resetRun();else{refreshUI();if(modal==='daily')openDaily()}}
function begin(){if(state!=='ready')return;primeAudio();if(mode==='daily'&&runDay!==dateKey())resetRun();state='stand';tone(523,.08);refreshUI();play.focus({preventScroll:true})}
function beginHold(id){if(dialog.open)return;if(state==='ready')begin();if(state!=='stand'||pointer!==null)return;primeAudio();pointer=id;holdSince=performance.now();hold=0;charge=0;state='charge';tone(294,.065,0,'triangle');refreshUI()}
function idealCharge(p = targetCake()) {
 return clamp(.35 + (on.y - p.y)/310 + Math.abs(p.x-runner.x)/680, .48, .76);
}
function trajectory(q, target = targetCake()) {
 const ideal = idealCharge(target);
 const impulse = power => Math.sqrt(2 * PHYS.g * (23 + 81 * power));
 const bestUp = impulse(ideal);
 const time = (bestUp + Math.sqrt(Math.max(0,bestUp*bestUp + 2*PHYS.g*(target.y-on.y)))) / PHYS.g;
 return {up:impulse(q),vx:(target.x-runner.x)/time * (.54 + .46*q/ideal)};
}
function predictedLanding(q) {
 const next = targetCake(), t = trajectory(q,next);
 let hit = null, nextX = null;
 for (const p of routeOptions()) {
  const disc = t.up*t.up + 2*PHYS.g*(p.y-on.y);
  if (disc < 0) continue;
  const time = (t.up + Math.sqrt(disc))/PHYS.g;
  const x = runner.x+t.vx*time;
  if (p === next) nextX = x;
  if (x >= p.x-p.w/2+3 && x <= p.x+p.w/2-3 && (!hit || time<hit.time)) hit={p,x,time};
 }
 return {hit,next,nextX,t};
}

function release(id){if(state!=='charge'||pointer!==id)return;pointer=null;charge=clamp(Math.max(charge,(performance.now()-holdSince)/(PHYS.chargeTime*1000)),0,1);const aim=predictedLanding(charge),tr=aim.t;lastCharge=Math.round(charge*100);missHint=charge>idealCharge()?'试试早点松手，让虚线末端落在蛋糕上。':'再蓄一点力，等虚线爬到上一层蛋糕。';runner.vx=tr.vx;runner.vy=-tr.up;runner.y=on.y;state='air';burst(runner.x,runner.y,'#fff4d7',7);tone(420+charge*150,.09,0,'triangle');tone(620+charge*160,.09,.055,'triangle');charge=0;hold=0;refreshUI()}
function burst(x,y,color,count){if(reduced)return;for(let i=0;i<count;i++){const angle=(i/count*Math.PI*1.6)+Math.PI*.7;effects.push({x,y,vx:Math.cos(angle)*(12+Math.random()*20),vy:-15-Math.random()*40,life:.36+Math.random()*.32,color,size:i%3===0?2:1})}}
function awardCoin(n){save.coins+=n;runGold+=n}
function best(){save.best[mode]=Math.max(save.best[mode],score)}
function startRide(kind) {
 ride = {kind,left:kind==='spring'?3:5,t:0,start:null,end:null};
 nextRideStep();
}
function nextRideStep() {
 const destination = routeOptions().find(p=>!p.alt);
 ride.start = {x:runner.x,y:runner.y};
 ride.end = destination;
 ride.t = 0;
 state = 'boost';
 tone(ride.kind==='spring'?460+ride.left*35:770,.07,0,'triangle');
}
function updateRide(dt) {
 const b = ride;
 b.t = Math.min(1, b.t + dt / (b.kind==='spring'?.43:.29));
 const t=b.t, arc=b.kind==='spring'?43:17;
 runner.x=b.start.x + (b.end.x-b.start.x)*t;
 runner.y=b.start.y + (b.end.y-b.start.y)*t - 4*arc*t*(1-t);
 if (t<1) return;
 b.left--;
 land(b.end,true);
}
function startRescue() {
 pack.shield = false;
 state='rescue';
 streak=0;
 rescue={t:0,x:runner.x,y:runner.y};
 speak('泡泡接住了！',1.1);
 tone(460,.16);tone(690,.14,.1);
 refreshUI();
}
function updateRescue(dt) {
 rescue.t=Math.min(1,rescue.t+dt/.66);
 const t=rescue.t, f=t*t*(3-2*t);
 runner.x=rescue.x+(on.x-rescue.x)*f;
 runner.y=rescue.y+(on.y-rescue.y)*f-13*Math.sin(Math.PI*t);
 if(t>=1){state='stand';rescue=null;runner.vx=runner.vy=0;refreshUI()}
}
function collectCoins(p) {
 let n=0;
 const available=pack.magnet?platforms.filter(a=>a.id===p.id):[p];
 for(const a of available){
  if (!a.coins) continue;
  n+=a.coins;
  if(pack.magnet && !reduced) {
   for(let i=0;i<a.coins;i++) coinsFlying.push({x:a.x+i*4,y:a.y-25-i*2,t:-i*.05});
  }
  a.coins=0;
 }
 if(pack.magnet) pack.magnet--;
 if(n) awardCoin(n);
 return n;
}
function land(p, assisted=false) {
 if(p.decoy){finish(false,'落在了异色蛋糕上');return}
 on=p;runner.y=p.y;runner.vy=runner.vx=0;state='stand';steer=0;steerPointer=null;
 chosenRoute=null;on.bounce=1;score++;best();
 const notices=[];
 const perfect=!assisted && Math.abs(runner.x-p.x)<=Math.max(5,p.w*.13);
 if(perfect){
  centers++;streak++;awardCoin(1);
  notices.push('完美落点 +1');
  if(streak%3===0){awardCoin(3);notices.push('三连击 +3');tone(1320,.12,.14)}
  burst(runner.x,p.y-3,'#fff0a0',13);tone(784,.1);tone(1046,.12,.07);
 }else if(!assisted){streak=0;tone(550,.07,0,'triangle')}
 const coins=collectCoins(p);
 if(coins) notices.push('金币 +'+coins);
 let pickup=p.pickup;
 p.pickup=null;
 if(assisted && (pickup==='rocket'||pickup==='spring')) pickup=null;
 if(pickup==='shield')pack.shield=true;
 if(pickup==='magnet')pack.magnet=5;
 if(pickup){notices.push(supplies[pickup].name);burst(p.x,p.y-12,'#fff5c0',18)}
 if(mode==='free' && score%50===0){
  awardCoin(50);save.shards+=3;runShard+=3;notices.push('50 层奖励 +50 金币、3 碎片');jingle();
 }
 if(score%12===0)notices.push('抵达'+peaks[Math.floor(score/12)%3]);
 if(mode==='level' && score>=goalFor(level)){
  awardCoin(goalFor(level)*2);save.maxLevel=Math.max(save.maxLevel,level+1);
  const dye=items.find(i=>i.unlock===level);
  if(dye&&!save.owned.includes(dye.id))save.owned.push(dye.id);
  ride=null;finish(true);return;
 }
 if(mode==='daily' && (task.type==='center'?centers:score)>=task.goal){
  if(!save.earned.includes(runDay))save.earned.push(runDay);
  ride=null;finish(true);return;
 }
 populate();
 if (ride && ride.left>0) nextRideStep();
 else {
  ride=null;
  if(pickup==='spring'||pickup==='rocket')startRide(pickup);
 }
 if(notices.length)speak(notices.join(' · '),pickup||score%12===0?1.5:.7);
 persist();refreshUI();
}

function finish(win,why=''){if(state==='won'||state==='failed')return;const count=score;best();state=win?'won':'failed';pointer=steerPointer=null;keys.clear();charge=0;hold=0;persist();if(win)jingle();else{tone(262,.13,0,'triangle');tone(175,.18,.1,'triangle')}if(!win)score=0;refreshUI();resultView(win,count,why)}
function update(dt){
 if(dialog.open||state==='paused')return;
 elapsed+=dt;
 if(messageTime>0&&(messageTime-=dt)<=0)speak('',0);
 for(const p of platforms)p.bounce=Math.max(0,p.bounce-dt*3.2);
 if(state==='charge'){
  hold=(performance.now()-holdSince)/1000;
  charge=Math.min(1,hold/PHYS.chargeTime);drawPower();
 }
 if(state==='boost')updateRide(dt);
 else if(state==='rescue')updateRescue(dt);
 else if(state==='air'||state==='fall'){
  const oldY=runner.y;
  const dir=(keys.has('ArrowRight')||keys.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')?1:0);
  const vx=runner.vx+clamp(dir+steer,-1,1)*32, oldX=runner.x;
  runner.x+=vx*dt;runner.y+=runner.vy*dt+.5*PHYS.g*dt*dt;runner.vy+=PHYS.g*dt;
  if(state==='air'&&runner.vy>=0){
   for(const p of routeOptions()){
    if(p.y<oldY-.00001||p.y>runner.y+.00001)continue;
    const t=clamp((p.y-oldY)/(runner.y-oldY||1),0,1);
    const crossX=oldX+(runner.x-oldX)*t;
    if(crossX>=p.x-p.w/2+3&&crossX<=p.x+p.w/2-3){runner.x=crossX;land(p);break}
   }
  }
  if(state==='air' && runner.vy>0 && runner.y>on.y+7)state='fall';
  if(state==='fall'&&runner.y>on.y+43){
   if(pack.shield)startRescue();else{finish(false);return}
  }
 }
 if(!['won','failed','ready'].includes(state)){
  // Rest the climber in the lower half. Follow a leap only if the head approaches the top edge.
  const desired=Math.min(on.y,runner.y+H*.35);
  camera+=(desired-camera)*(1-Math.exp(-dt*(state==='boost'?12:8)));
 }
 for(const f of effects){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=90*dt;f.life-=dt}
 effects=effects.filter(f=>f.life>0);
 for(const f of coinsFlying)f.t+=dt*2.5;
 coinsFlying=coinsFlying.filter(f=>f.t<1);
}
const worldY = () => Math.round(H*.84 - camera);
function platformRise(p){return Math.round(Math.sin((1-p.bounce)*Math.PI*2)*p.bounce*2)}
function sky(){
 const ascent=Math.max(0,-camera),zone=Math.floor(on.id/12)%3;
 if(background.complete && background.naturalWidth){
  const scale=Math.max(W/background.width,H/background.height);
  const sw=W/scale, sh=H/scale;
  const phase = Math.min(1,ascent/1150);
  const left=(background.width-sw)*(.36+.05*Math.sin(ascent/840));
  ctx.drawImage(background,left,(background.height-sh)*(.85-.81*phase),sw,sh,0,0,W,H);
 }else{ctx.fillStyle='#ade2ee';ctx.fillRect(0,0,W,H)}
 if(zone){ctx.fillStyle=zone===1?'#7cdac52e':'#75659b4c';ctx.fillRect(0,0,W,H)}
 if(zone===2){
  for(let i=0;i<23;i++)spark((i*79+13)%W,Math.round((i*39+ascent*.08)%H),i%4===0?2:1,'#ffefc9');
 }
}
function spark(x,y,k=1,color='#fffce1'){
 ctx.fillStyle=color;const a=Math.round(x),b=Math.round(y);
 ctx.fillRect(a-k,b,2*k+1,1);ctx.fillRect(a,b-k,1,2*k+1);
}
function drawSupply(p) {
 const bob=reduced?0:Math.sin(elapsed*3+p.id)*1.5;
 const top=p.y-27+bob, icon=p.pickup;
 if(icon){
  const px=Math.round(p.x-8),py=Math.round(top-1);
  ctx.fillStyle='#fff2cc';ctx.fillRect(px+1,py-1,14,17);ctx.fillRect(px-1,py+2,18,11);
  drawIcon(ctx,icon,px-1,py-2,19,19);
  spark(px+19,py+3,1,'#fff5b4');
 }else if(p.coins){
  for(let i=0;i<p.coins;i++){
   const dx=(i-(p.coins-1)/2)*10;
   drawIcon(ctx,'coin',p.x+dx-5,top+(i%2)*-3,10,10);
  }
 }
}
function drawPlatform(p, target) {
 const a=cakeSprite(p.w,p.kind,p.seed),rise=platformRise(p);
 ctx.drawImage(a,Math.round(p.x-p.w/2-1),Math.round(p.y-29+rise));
 if(p===target && ['ready','stand','charge'].includes(state)){
  const x=Math.round(p.x-p.w/2),y=Math.round(p.y+1);
  ctx.fillStyle='#694251';ctx.fillRect(x-1,y-1,p.w-7,3);
  ctx.fillStyle=p.decoy?'#ff9fa9':'#cbffba';ctx.fillRect(x,y,p.w-9,1);
 }
 if(p.id>on.id)drawSupply(p);
 if(!p.alt && (p.id===0||p.id%12===0))
  drawIcon(ctx,'flag',p.x-p.w*.42,p.y-26,17,24);
 const label=p.id===0?'BASE':p.id+'F';
 ctx.font='bold 8px monospace';ctx.textBaseline='middle';
 const width=label.length*5+4,xx=Math.round(p.x-width/2-3),yy=Math.round(p.y+10);
 ctx.fillStyle='#66434c';ctx.fillRect(xx,yy,width,9);
 ctx.fillStyle='#fff1d6';ctx.fillText(label,xx+2,yy+5);
 if((p.kind==='royal'||p.kind==='moon')&&!reduced)spark(p.x+11,p.y-12-Math.sin(elapsed*2+p.id)*2,1);
}
function drawRope(p,q) {
 if(!q)return;
 const n=9;
 for(let i=1;i<n;i++){
  const t=i/n,x=Math.round(p.x+(q.x-p.x)*t),y=Math.round(p.y+(q.y-p.y)*t+5*Math.sin(t*Math.PI));
  ctx.fillStyle='#80655799';ctx.fillRect(x,y,2,2);ctx.fillStyle='#ffe4bb';ctx.fillRect(x,y,1,1);
 }
}
function drawAim(){
 const aim=predictedLanding(charge),t=aim.t;
 const duration=aim.hit?aim.hit.time:(2*t.up/PHYS.g);
 for(let k=1;k<=15;k++){
  const s=k/15*duration,x=Math.round(runner.x+t.vx*s),y=Math.round(on.y-t.up*s+PHYS.g*s*s*.5);
  ctx.fillStyle='#67445a';ctx.fillRect(x-1,y-1,3,3);ctx.fillStyle=aim.hit&&!aim.hit.p.decoy?'#d6ffba':'#fff4c2';ctx.fillRect(x,y-1,2,2);
 }
 if(aim.hit){const x=Math.round(aim.hit.x),y=Math.round(aim.hit.p.y);ctx.fillStyle=aim.hit.p.decoy?'#bc4864':'#3c9465';ctx.fillRect(x-5,y,11,2);ctx.fillRect(x-1,y-3,3,7)}
}
function bubble(px,py){
 ctx.save();ctx.beginPath();ctx.arc(px,py-14,19,0,Math.PI*2);
 ctx.fillStyle='#c8f5ff55';ctx.fill();ctx.strokeStyle='#6aa9b9';ctx.lineWidth=1.5;ctx.stroke();
 ctx.fillStyle='#fff8ed';ctx.fillRect(px-13,py-25,3,3);ctx.fillRect(px-10,py-28,5,2);ctx.restore();
}
function draw(){
 if(!W||!H||!on)return;
 sky();
 ctx.save();ctx.translate(Math.round(W/2),worldY());
 const visible=platforms.filter(p=>p.y+worldY()>-32&&p.y+worldY()<H+44);
 const target=targetCake();
 for(const p of visible){if(p.alt)continue;const next=platforms.find(a=>a.id===p.id+1&&!a.alt);drawRope(p,next)}
 for(const p of visible.slice().reverse())drawPlatform(p,target);
 if(state==='charge')drawAim();
 const px=Math.round(runner.x),py=Math.round(runner.y);
 const flying=['air','fall','boost','rescue'].includes(state),squat=state==='charge'?Math.round(charge*5):0;
 const idle=!flying&&!reduced?Math.round(Math.max(0,Math.sin(elapsed*3))):0;
 const w=21+squat*.45,h=30-squat+idle;
 const bottom=py+(flying?0:platformRise(on));
 if(state==='boost' && ride?.kind==='rocket'){
  for(let i=0;i<3;i++){ctx.fillStyle=['#fff0aa','#ffaa67','#f8748c'][i];ctx.fillRect(px-3+i,bottom+i*3,6-i*2,9-i)}
  drawIcon(ctx,'rocket',px-16,bottom-22,17,24);
 }
 if(state==='boost' && ride?.kind==='spring')drawIcon(ctx,'spring',px-9,bottom-3,18,13);
 if(pack.shield || state==='rescue')bubble(px,py);
 ctx.drawImage(Art.avatar(save.base,save.look,Math.floor(elapsed*5)%48),Math.round(px-w/2),Math.round(bottom-h),Math.round(w),Math.round(h));
 if(state==='ready'){
  const y=bottom-h-9+(reduced?0:Math.round(Math.sin(elapsed*3)));
  Art.painter(ctx).p([[px-4,y-4],[px+4,y-4],[px,y+1]],'#a83d63');
 }
 if(save.look.startsWith('daily')&&!reduced)for(let i=0;i<3;i++)spark(px+Math.sin(elapsed*3+i*2)*12,py-12+Math.cos(elapsed*2.8+i*2)*13,1);
 for(const f of effects){ctx.fillStyle=f.color;ctx.fillRect(Math.round(f.x),Math.round(f.y),f.size,f.size)}
 for(const f of coinsFlying){if(f.t<0)continue;const t=clamp(f.t,0,1);drawIcon(ctx,'coin',f.x+(px-f.x)*t-4,f.y+(py-14-f.y)*t-9*Math.sin(t*Math.PI),8,8)}
 ctx.restore();
}

function frame(now){let dt=lastNow?Math.min(.15,(now-lastNow)/1000):0;lastNow=now;while(dt>.00001){const part=Math.min(1/100,dt);update(part);dt-=part}draw();requestAnimationFrame(frame)}
function el(tag,cls,txt){const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a}
function button(label,fn,cls='flatBtn'){const b=el('button',cls,label);b.type='button';b.onclick=fn;return b}
function artNode(img){const i=el('i');Art.fill(i,img);return i}
function openBox(id,en,title){if(state==='charge'){state='stand';pointer=null;charge=0;hold=0}steerPointer=null;steer=0;keys.clear();modal=id;$('modalEn').textContent=en;$('modalTitle').textContent=title;const b=$('modalBody');b.replaceChildren();if(!dialog.open)dialog.showModal();refreshUI();return b}
function closeBox(){if(modal==='result'){resetRun();return}if(modal==='pause'){dismiss();state=pausedState;refreshUI();lastNow=performance.now();play.focus({preventScroll:true});return}dismiss();refreshUI();lastNow=performance.now();if(state==='stand'||state==='air')play.focus({preventScroll:true})}
$('closeDialog').onclick=closeBox;dialog.addEventListener('cancel',e=>{e.preventDefault();closeBox()});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeBox()}});
function supplyGuide(selected){
 const b=openBox('guide','SUPPLY GUIDE','沿途补给');
 const list=el('div','guideList');
 const order=Object.keys(supplies).sort((a,b)=>Number(b===selected)-Number(a===selected));
 for(const k of order){const row=el('div','guideRow'),label=el('div');label.append(el('b','',supplies[k].name),el('p','',supplies[k].text));row.append(artNode(k),label);list.append(row)}
 b.append(list,el('p','smallNote','助力飞行逐层结算。自动落地可补充护盾和磁铁，中心连击需要亲自落地。'));
}
function openHelp(){
 const b=openBox('help','HOW TO CLIMB','登山指南');
 const steps=[
 ['01　瞄准上一层','按住空格键、画面或粉色按钮。虚线末端在目标蛋糕上出现绿色标记时松手。'],
 ['02　选择岔路','同一层可能有两块蛋糕。按「换条路」、方向键左右，或直接按住想去的蛋糕起跳。空中可用左右键，或再按画面左右滑动微调。'],
 ['03　接住补给','站上有道具的蛋糕即可使用。连续三次手动落在中央，加奖 3 金币。每 12 层抵达一座营地，自由模式每 50 层奖励 50 金币和 3 碎片。']];
 for(const [h,t] of steps)b.append(el('b','',h),el('p','smallNote',t));
 b.append(button('查看四种道具',()=>supplyGuide(null)),button('开始攀登',closeBox,'flatBtn primary'));
}

function pause(){if(dialog.open){if(modal==='pause')closeBox();return}if(!['stand','charge','air','fall','boost','rescue'].includes(state))return;pausedState=state==='charge'?'stand':state;state='paused';pointer=null;hold=charge=0;const b=openBox('pause','PAUSED','休息一口');b.append(el('p','',MODE[mode]+' · 本局已跳 '+score+' 个蛋糕。'));const a=el('div','modalactions');a.append(button('继续游戏',closeBox,'flatBtn primary'),button('从起点重玩',()=>resetRun('stand')));b.append(a)}
function setFlavor(){for(const p of platforms){if(p.decoy)continue;p.kind=p.alt&&save.cake==='mix'?['lemon','blue','mint'][p.id%3]:flavorFor(p.id)}}
function itemArt(item){if(item.group==='skin')return Art.avatar(save.base,item.id,4);const a=Art.cv(56,49);Art.drawCake(a.getContext('2d'),28,20,52,item.flavor||({mix:'straw'})[item.id]||item.id,2);return a}
function balanceText(){return '金币 '+save.coins+'　 /　 蛋糕碎片 '+save.shards}
function optionCard(img,name,sub,fn,selected=false,locked=false){const b=button('',fn,'option'+(selected?' selected':'')),t=el('span');t.append(el('b','itemname',name),el('small','',sub));b.append(artNode(img),t);b.disabled=locked;return b}
function skinTitle(id){return id.startsWith('daily')?'星糖流光 · '+dateFromSkin(id).slice(5).replace('-','.'):(items.find(i=>i.id===id)?.n||id)}
function openInventory(which,sub=which==='shop'?'skin':'base',notice=''){const shop=which==='shop',b=openBox(which,shop?'SWEET SHOP':'DRESSING ROOM',shop?'甜点商店':'角色衣橱');if(shop)b.append(el('p','balance',balanceText()));const tabs=el('div','tabs');for(const [id,name] of shop?[['skin','角色皮肤'],['cake','蛋糕外观']]:[['base','基础角色'],['skin','我的皮肤'],['cake','我的蛋糕']])tabs.append(button(name,()=>openInventory(which,id),'tab'+(sub===id?' active':'')));b.append(tabs);if(notice){const m=el('p','smallNote',notice);m.setAttribute('role','status');b.append(m)}
 const grid=el('div','inventory');b.append(grid);
 if(sub==='base'){for(const base of ['boy','girl'])grid.append(optionCard(Art.avatar(base,'white'),base==='boy'?'白衣男孩':'白衣女孩',save.base===base?'已选择':'选择角色',()=>{save.base=base;persist();openInventory(which,sub)},save.base===base));return}
 const display=items.filter(i=>i.group===sub&&(shop?!i.unlock:save.owned.includes(i.id)||i.unlock));
 if(!shop&&sub==='skin'){for(const id of save.owned.filter(v=>v.startsWith('daily')).reverse())display.unshift({id,n:skinTitle(id),group:'skin'})}
 for(const item of display){const owned=save.owned.includes(item.id),equipped=save[sub==='skin'?'look':'cake']===item.id,locked=!owned&&!!item.unlock,coinKey=item.shard?'shards':'coins';
 let note=equipped?'✓ 使用中':owned?'已拥有 · 装备':locked?'第 '+item.unlock+' 关解锁':item.cost+' '+(item.shard?'蛋糕碎片':'金币');grid.append(optionCard(itemArt(item),item.n,note,()=>{if(equipped)return;if(!owned){if(!shop||locked)return;if(save[coinKey]<item.cost){openInventory(which,sub,'还差 '+(item.cost-save[coinKey])+' '+(item.shard?'个蛋糕碎片。自由模式每 50 跳可得 3 个。':'枚金币。落在蛋糕中央即可积累。'));return}save[coinKey]-=item.cost;save.owned.push(item.id);primeAudio();tone(740,.12);tone(990,.12,.09)}
 save[sub==='skin'?'look':'cake']=item.id;if(sub==='cake')setFlavor();persist();openInventory(which,sub,(owned?'已换上':'已兑换并装备')+'「'+item.n+'」。')},equipped,locked))}
 if(!shop&&sub==='skin'){for(const k of save.earned.filter(d=>!save.claimed.includes(d)))claimPanel(b,k)}
 if(!shop&&sub==='skin')b.append(el('p','smallNote bottomnote','完成每日挑战，可在此穿上当天的限定动态皮肤。'))}
function levelPicker(){const choice=browseLevel,b=openBox('level','STAGE RUN','选择关卡');const first=Math.floor((choice-1)/8)*8+1;b.append(el('p','smallNote','每关的层数、台阶高度和落点难度逐渐增加。第 3、6、9 关可解锁白衣染色。'));const grid=el('div','levels');for(let i=first;i<first+8;i++){const n=i,bt=button('第 '+i+' 关',()=>{browseLevel=n;levelPicker()},i===choice?'selected':'');bt.disabled=i>save.maxLevel;grid.append(bt)}b.append(grid);const pages=el('div','tabs');if(first>1)pages.append(button('上一组',()=>{browseLevel=first-1;levelPicker()}));if(save.maxLevel>=first+8)pages.append(button('下一组',()=>{browseLevel=first+8;levelPicker()}));if(pages.childNodes.length)b.append(pages);
 b.append(el('p','balance','第 '+choice+' 关　·　'+goalFor(choice)+' 跳　·　通关 +'+goalFor(choice)*2+' 金币'));b.append(button('挑战第 '+choice+' 关',()=>{mode='level';level=choice;resetRun('stand');primeAudio()},'flatBtn primary'))}
function claim(k){if(!save.earned.includes(k)||save.claimed.includes(k))return;const id=skinId(k);save.claimed.push(k);if(!save.owned.includes(id))save.owned.push(id);save.look=id;persist();refreshUI();jingle();toast('已领取并穿上「'+skinTitle(id)+'」')}
function claimPanel(b,k){if(!save.earned.includes(k))return;const row=el('div','modalactions');if(save.claimed.includes(k)){row.append(el('span','balance','✓ 已收藏「'+skinTitle(skinId(k))+'」'))}else row.append(button('领取限定动态皮肤',()=>{claim(k);claimPanelReplace()},'flatBtn primary'));b.append(row);function claimPanelReplace(){row.replaceChildren(el('span','balance','✓ 已领取并装备「'+skinTitle(skinId(k))+'」'))}}
function openDaily(){const k=dateKey(),d=dailyFor(k),b=openBox('daily','DAILY QUEST','每日挑战');const row=el('div','resultRow');row.append(artNode('calendar'),el('b','',k+' · '+d.name));b.append(row,el('p','',d.detail),el('p','smallNote','奖励为今日专属「'+skinTitle(skinId(k))+'」动态皮肤。每日按设备本地时间 00:00 刷新。'));claimPanel(b,k);const a=el('div','modalactions');a.append(button(save.claimed.includes(k)?'再次挑战':'开始今日挑战',()=>{mode='daily';resetRun('stand');primeAudio()},'flatBtn primary'));b.append(a)}
function chooseMode(v){if(v==='free'){mode='free';resetRun();return}if(v==='level'){browseLevel=Math.min(Math.max(1,level),save.maxLevel);levelPicker()}else openDaily()}
function askSwitch(v){if(['stand','air','charge','fall','boost','rescue','paused'].includes(state)&&score>0){const b=openBox('switch','CHANGE MODE','切换游戏模式？');b.append(el('p','','本局已跳 '+score+' 个蛋糕。切换会回到起点，已获得的金币和碎片会保留。'));const a=el('div','modalactions');a.append(button('继续本局',closeBox),button('切换模式',()=>{resetRun();chooseMode(v)},'flatBtn primary'));b.append(a)}else chooseMode(v)}
function resultView(win,count,why){const b=openBox('result',win?'SWEET SUCCESS':'TRY AGAIN',win?(mode==='level'?'第 '+level+' 关通关！':'今日挑战完成！'):'掉进奶油云了');const row=el('div','resultRow');row.append(artNode(win?'trophy':'berry'),el('span','bigScore',String(count).padStart(3,'0')),el('b','','个蛋糕'));b.append(row);if(why)b.append(el('p','',why+'。'));else if(!win)b.append(el('p','smallNote','上次蓄力 '+lastCharge+'%。'+missHint));b.append(el('p','balance','本局所得　+'+runGold+' 金币　 /　 +'+runShard+' 碎片'));if(win&&mode==='level'){const dye=items.find(i=>i.unlock===level);b.append(el('p','smallNote','含双倍通关奖励 '+goalFor(level)*2+' 金币。'+(dye?'已解锁「'+dye.n+'」白衣染色。':'')))}
 if(win&&mode==='daily')claimPanel(b,runDay);
 if(!win)b.append(el('p','smallNote',mode==='level'?'从本关起点重新出发，重试免费。':mode==='free'?'本局连续计数已清零，最佳纪录和奖励已保存。':'可以重新挑战今日任务。'));
 const a=el('div','modalactions');if(win&&mode==='level')a.append(button('挑战下一关',()=>{level++;resetRun('stand')},'flatBtn primary'));else a.append(button('再跳一次',()=>resetRun('stand'),'flatBtn primary'));a.append(button('返回起点',()=>resetRun()));b.append(a)}
document.querySelectorAll('.modecard').forEach(b=>b.onclick=()=>askSwitch(b.dataset.mode));$('shopBtn').onclick=()=>openInventory('shop');$('closetBtn').onclick=()=>openInventory('closet');$('helpBtn').onclick=openHelp;$('pauseBtn').onclick=pause;$('soundBtn').onclick=()=>{save.sound=!save.sound;primeAudio();tone(660,.1);persist();refreshUI()};$('claimDaily').onclick=openDaily;
$('fullBtn').onclick=async()=>{const g=document.querySelector('.game');try{if(document.fullscreenElement)await document.exitFullscreen();else if(g.requestFullscreen)await g.requestFullscreen();else g.classList.toggle('mobilefull')}catch{g.classList.toggle('mobilefull')}};
for(const [key,info] of Object.entries(supplies)){
 const tile=button('',()=>supplyGuide(key),'supplyCard');
 tile.append(artNode(key),el('span','',info.name));tile.setAttribute('aria-label',info.name+'，'+info.short+'，查看说明');tile.title=info.short;
 $('supplyGrid').append(tile);
}
$('routeBtn').onclick=()=>{const opts=routeOptions();setRoute(opts.find(p=>p!==targetCake()));play.focus({preventScroll:true})};
const action=$('mainBtn');let buttonStarted=false,selectingPointer=null;
function capture(e){try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}
action.addEventListener('pointerdown',e=>{if(e.button!==0||dialog.open)return;e.preventDefault();capture(e);buttonStarted=state==='ready'||state==='won'||state==='failed';if(buttonStarted){if(state==='ready')begin();else resetRun('stand')}beginHold(e.pointerId)});
action.addEventListener('pointerup',e=>{if(buttonStarted&&performance.now()-holdSince<170)cancelPointer(e);else release(e.pointerId);buttonStarted=false});
action.addEventListener('click',e=>{if(e.detail!==0)return;if(state==='ready')begin();else if(state==='won'||state==='failed')resetRun('stand');else if(state==='paused')closeBox()});
play.addEventListener('pointerdown',e=>{if(e.button!==0||dialog.open)return;e.preventDefault();capture(e);if(state==='air'){steerPointer=e.pointerId;dragStart=e.clientX;steer=0}else {
 const rect=play.getBoundingClientRect(),wx=(e.clientX-rect.left)/rect.width*W-W/2,wy=(e.clientY-rect.top)/rect.height*H-worldY();
 const under=routeOptions().find(p=>Math.abs(wx-p.x)<p.w/2+3&&wy>p.y-42&&wy<p.y+22);
 if(under&&under!==targetCake()){setRoute(under);selectingPointer=e.pointerId}
 beginHold(e.pointerId)
 }});
play.addEventListener('pointermove',e=>{if(e.pointerId===steerPointer)steer=clamp((e.clientX-dragStart)/28,-1,1)});
play.addEventListener('pointerup',e=>{if(e.pointerId===steerPointer){steerPointer=null;steer=0}if(selectingPointer===e.pointerId&&performance.now()-holdSince<180)cancelPointer(e);else release(e.pointerId);selectingPointer=null});
function cancelPointer(e){if(e.pointerId===steerPointer){steerPointer=null;steer=0}if(e.pointerId===pointer&&state==='charge'){pointer=null;state='stand';charge=hold=0;refreshUI()}}
[play,action].forEach(t=>{t.addEventListener('pointercancel',cancelPointer);t.addEventListener('lostpointercapture',cancelPointer);t.addEventListener('contextmenu',e=>e.preventDefault())});
document.addEventListener('keydown',e=>{if(dialog.open)return;if(e.code==='Space'){if(e.target.closest?.('button')&&e.target!==action)return;e.preventDefault();if(!e.repeat)beginHold('space')}if(e.key==='Escape'||e.key.toLowerCase()==='p'){e.preventDefault();pause()}if(['ArrowLeft','ArrowRight','a','d'].includes(e.key)){e.preventDefault();keys.add(e.key);if(!e.repeat&&['ready','stand','charge'].includes(state)){const opts=routeOptions().sort((a,b)=>a.x-b.x);if(opts.length>1)setRoute(e.key==='a'||e.key==='ArrowLeft'?opts[0]:opts.at(-1))}}});
document.addEventListener('keyup',e=>{if(e.code==='Space'&&pointer==='space'){e.preventDefault();release('space')}keys.delete(e.key)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else{tickDate();lastNow=performance.now()}});
window.addEventListener('blur',()=>{if(!dialog.open)pause()});window.setInterval(tickDate,15000);
resize();resetRun();requestAnimationFrame(frame);
