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
let W=550,H=190,platforms=[],runner={},on=null,camera=0,score=0,centers=0,streak=0,runGold=0,runShard=0,charge=0,hold=0,holdSince=0,lastCharge=0,missHint='',elapsed=0,effects=[],messageTime=0,rng=Math.random,pointer=null,dragStart=0,steerPointer=null,steer=0,keys=new Set(),lastNow=0,leftStart=0;
const PHYS={g:490,minRange:31,maxRange:165,minUp:112,maxUp:155,chargeTime:1.02};
const goalFor=l=>6+2*l;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const background=new Image();background.src='island.webp';
const cakesCache=new Map();
function cakeSprite(w,kind,seed){const key=w+'/'+kind+'/'+(seed%7);if(!cakesCache.has(key)){const a=Art.cv(w+4,64);Art.drawCake(a.getContext('2d'),w/2+1,29,w,kind,seed%7);cakesCache.set(key,a)}return cakesCache.get(key)}
function drawIcon(c,k,x,y,w,h){c.drawImage(Art.icon(k),Math.round(x),Math.round(y),w,h)}
const meters=Array.from({length:16},()=>{const el=document.createElement('span');$('meter').append(el);return el});
let powerDrawn=-1;
function drawPower(){const p=Math.round(charge*100);if(powerDrawn===p)return;powerDrawn=p;$('powerLabel').textContent=p+'%';meters.forEach((s,i)=>s.classList.toggle('on',i<Math.round(charge*meters.length)))}
function refreshUI(){const ready=state==='ready',end=state==='failed'||state==='won';$('coins').textContent=save.coins;$('shards').textContent=save.shards;$('score').textContent=String(score).padStart(3,'0');$('record').textContent='最佳 '+save.best[mode];
 $('avatarName').textContent=(save.look==='white'?'白衣':'')+(save.base==='girl'?'女孩':'男孩');Art.fill($('avatarMini'),Art.avatar(save.base,save.look));Art.fill($('soundBtn'),save.sound?'sound':'mute');$('soundBtn').setAttribute('aria-label',save.sound?'关闭音效':'开启音效');$('soundBtn').setAttribute('aria-pressed',String(save.sound));
 $('modeMini').textContent=MODE[mode];$('actionText').textContent=ready?'开始游戏':end?'再来一局':state==='paused'?'继续游戏':state==='air'||state==='fall'?'跳跃中':state==='charge'?'松手起跳':'按住蓄力';$('actionIcon').textContent=ready||end||state==='paused'?'▶':'◆';$('mainBtn').disabled=state==='fall';$('pauseBtn').disabled=ready||end;$('pauseBtn').textContent=state==='paused'?'▶':'Ⅱ';$('pauseBtn').ariaLabel=state==='paused'?'继续游戏':'暂停游戏';
 $('sceneHint').textContent=ready?(mode==='free'?'每连续跳过 50 个蛋糕，可领取金币和碎片':mode==='level'?'第 '+level+' 关 · 跳过 '+goalFor(level)+' 个蛋糕':'今日任务 · '+task.detail):'';
 $('goalHud').textContent=mode==='level'?'第 '+level+' 关　'+score+' / '+goalFor(level):mode==='daily'?task.name+'　'+(task.type==='center'?centers:score)+' / '+task.goal:'';
 $('claimDaily').hidden=!(mode==='daily'&&save.earned.includes(today)&&!save.claimed.includes(today));
 document.querySelectorAll('.modecard').forEach(b=>{b.classList.toggle('chosen',b.dataset.mode===mode);b.setAttribute('aria-pressed',String(b.dataset.mode===mode))});drawPower()}
function resize(){const {width,height}=scene.getBoundingClientRect();if(!width||!height)return;let h=188,w=Math.round(width/height*h);if(w<250){w=250;h=Math.round(w*height/width)}W=w;H=h;play.width=w;play.height=h;ctx.imageSmoothingEnabled=false}
new ResizeObserver(resize).observe(scene);
let audio=null;
function tone(f,d=0.07,delay=0,type='sine',gain=.045){if(!save.sound||!audio||audio.state!=='running')return;try{let osc=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;osc.type=type;osc.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(gain,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);osc.connect(g).connect(audio.destination);osc.start(t);osc.stop(t+d+.02)}catch{}}
function primeAudio(){if(!save.sound)return;try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function jingle(){[523,659,784,1046].forEach((n,i)=>tone(n,.14,i*.075,'triangle',.065))}
let toastTimer;
function toast(s){$('toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').textContent=''},2400)}
function speak(s,seconds=1){$('callout').textContent=s;messageTime=seconds}
function anchor(){return Math.min(82,W*.24)}
function slopeLevel(){return mode==='level'?Math.min(1,(level-1)/15):mode==='free'?Math.min(.55,score/210):.3}
function flavorFor(id){if(mode==='daily'&&task.type==='pink')return 'straw';const item=items.find(i=>i.group==='cake'&&i.id===save.cake);if(item&&item.id!=='mix')return item.flavor||item.id;const sequence=['straw','mint','ube','lemon','cocoa','blue'];return sequence[id<sequence.length?id:Math.abs(Math.imul(id,2654435761)>>>7)%sequence.length]}
function addPlatform(){const prev=platforms.filter(p=>!p.decoy).at(-1),id=prev?prev.id+1:0,D=slopeLevel();const firstWidths=[85,66,71,62,70],firstGaps=[0,104,96,111,101],firstY=[0,-13,0,-8,4];
 const tutorial=(mode==='free'||(mode==='level'&&level===1))&&id<5;
 const w=id===0?85:tutorial?firstWidths[id]:Math.round(66-17*D+rng()*12);
 let x=prev?prev.x+(tutorial?firstGaps[id]:Math.round(83+21*D+rng()*(24+13*D))):70;
 const y=id===0?0:tutorial?firstY[id]:clamp(prev.y+Math.round((rng()-.5)*(22+12*D)),-23-D*6,10+D*3);
 if(prev){const t=trajectory(1),flight=(t.up+Math.sqrt(t.up*t.up+2*PHYS.g*(y-prev.y)))/PHYS.g;const maxGap=t.vx*flight-prev.w/2+w/2-9;x=Math.min(x,prev.x+Math.floor(maxGap))}
 const a={id,x,y,w,kind:flavorFor(id),seed:Math.floor(rng()*60),coin:id>0&&(id%4===1),bounce:0,decoy:false};if(prev&&mode==='daily'&&task.type==='pink'){platforms.push({id:id-.5,x:(x+prev.x)/2,y:Math.max(y,prev.y)+27,w:32,kind:id%2?'ube':'mint',seed:1,coin:false,bounce:0,decoy:true})}platforms.push(a);return a}
function populate(){while(!platforms.length||platforms.at(-1).x<camera+W+180)addPlatform();platforms=platforms.filter(p=>p.x+p.w>camera-100||p===on)}
function dismiss(){modal='';if(dialog.open)dialog.close()}
function resetRun(nextState='ready'){dismiss();today=dateKey();runDay=today;task=dailyFor(today);score=centers=streak=runGold=runShard=leftStart=0;state=nextState;charge=0;hold=0;pointer=steerPointer=null;keys.clear();steer=0;effects=[];speak('',0);
 rng=mode==='level'?prng(1457+level*9271):mode==='daily'?prng(Number(today.replaceAll('-',''))):Math.random;platforms=[];camera=70-anchor();on=addPlatform();runner={x:on.x,y:on.y,vx:0,vy:0};populate();refreshUI();if(nextState==='stand')play.focus({preventScroll:true})}
function tickDate(){const k=dateKey();if(k===today)return;today=k;if(state==='ready'&&mode==='daily'&&!dialog.open)resetRun();else{refreshUI();if(modal==='daily')openDaily()}}
function begin(){if(state!=='ready')return;primeAudio();if(mode==='daily'&&runDay!==dateKey())resetRun();state='stand';tone(523,.08);refreshUI();play.focus({preventScroll:true})}
function beginHold(id){if(dialog.open)return;if(state==='ready')begin();if(state!=='stand'||pointer!==null)return;primeAudio();pointer=id;holdSince=performance.now();hold=0;charge=0;state='charge';tone(294,.065,0,'triangle');refreshUI()}
function trajectory(q){const up=PHYS.minUp+(PHYS.maxUp-PHYS.minUp)*q,range=PHYS.minRange+(PHYS.maxRange-PHYS.minRange)*q;return {up,range,vx:range*PHYS.g/(2*up)}}
function predictedLanding(q){const t=trajectory(q);let hit=null;const next=platforms.find(p=>!p.decoy&&p.id===on.id+1);let nextX=null;
 for(const p of platforms){if(p.id<=on.id||p.x>runner.x+230)continue;const disc=t.up*t.up+2*PHYS.g*(p.y-on.y);if(disc<0)continue;const time=(t.up+Math.sqrt(disc))/PHYS.g,x=runner.x+t.vx*time;if(p===next)nextX=x;
 if(x>=p.x-p.w/2+3&&x<=p.x+p.w/2-4&&(!hit||time<hit.time))hit={p,time,x}}
 return {hit,next,nextX,t}}
function release(id){if(state!=='charge'||pointer!==id)return;pointer=null;charge=clamp(Math.max(charge,(performance.now()-holdSince)/(PHYS.chargeTime*1000)),0,1);const aim=predictedLanding(charge),tr=aim.t;lastCharge=Math.round(charge*100);missHint=aim.next&&aim.nextX!==null&&aim.nextX>aim.next.x?'这次跳远了，试试早一点松手。':'这次跳短了，试试再多蓄一点力。';runner.vx=tr.vx;runner.vy=-tr.up;runner.y=on.y;state='air';leftStart=on.id;burst(runner.x,runner.y,'#fff4d7',7);tone(420+charge*150,.09,0,'triangle');tone(620+charge*160,.09,.055,'triangle');charge=0;hold=0;refreshUI()}
function burst(x,y,color,count){if(reduced)return;for(let i=0;i<count;i++){const angle=(i/count*Math.PI*1.6)+Math.PI*.7;effects.push({x,y,vx:Math.cos(angle)*(12+Math.random()*20),vy:-15-Math.random()*40,life:.36+Math.random()*.32,color,size:i%3===0?2:1})}}
function awardCoin(n){save.coins+=n;runGold+=n}
function best(){save.best[mode]=Math.max(save.best[mode],score)}
function land(p){if(p.decoy){finish(false,'碰到了其他颜色的蛋糕');return}
 on=p;runner.y=p.y;runner.vy=runner.vx=0;state='stand';steer=0;steerPointer=null;on.bounce=1;score++;best();
 const perfect=Math.abs(runner.x-(p.x-2))<=Math.max(7,p.w*.145);const hasCoin=p.coin;p.coin=false;
 if(perfect){centers++;streak++;awardCoin(1);burst(runner.x,p.y-3,'#fff0a0',13);speak(streak>1?'连续中心 ×'+streak+'　+1 金币':'完美落点！ +1 金币',.9);tone(784,.1);tone(1046,.12,.07)}else{streak=0;burst(runner.x,p.y,'#fff5e0',7);tone(550,.07,0,'triangle')}
 if(hasCoin){awardCoin(1);if(!perfect)speak('糖心金币 +1',.7);else speak('完美落点 + 糖心金币　+2',.9)}
 if(mode==='free'&&score%50===0){awardCoin(50);save.shards+=3;runShard+=3;speak('50 跳奖励！ +50 金币 · +3 碎片',2.6);jingle()}
 if(mode==='level'&&score>=goalFor(level)){awardCoin(goalFor(level)*2);save.maxLevel=Math.max(save.maxLevel,level+1);const dye=items.find(i=>i.unlock===level);if(dye&&!save.owned.includes(dye.id))save.owned.push(dye.id);finish(true);return}
 if(mode==='daily'&&((task.type==='center'?centers:score)>=task.goal)){if(!save.earned.includes(runDay))save.earned.push(runDay);finish(true);return}
 persist();populate();refreshUI()}
function finish(win,why=''){if(state==='won'||state==='failed')return;const count=score;best();state=win?'won':'failed';pointer=steerPointer=null;keys.clear();charge=0;hold=0;persist();if(win)jingle();else{tone(262,.13,0,'triangle');tone(175,.18,.1,'triangle')}if(!win)score=0;refreshUI();resultView(win,count,why)}
function update(dt){if(dialog.open||state==='paused')return;elapsed+=dt;if(messageTime>0&&(messageTime-=dt)<=0)speak('',0);
 for(const p of platforms)p.bounce=Math.max(0,p.bounce-dt*3.2);
 if(state==='charge'){hold=(performance.now()-holdSince)/1000;charge=Math.min(1,hold/PHYS.chargeTime);drawPower()}
 if(state==='air'||state==='fall'){const oldY=runner.y;let dx=(keys.has('ArrowRight')||keys.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')?1:0);runner.x+=(runner.vx+clamp(dx+steer,-1,1)*25)*dt;runner.y+=runner.vy*dt+.5*PHYS.g*dt*dt;runner.vy+=PHYS.g*dt;
 if(state==='air'&&runner.vy>=0){for(const p of platforms){if(p.id<=leftStart||p.y<oldY-.1||p.y>runner.y+.1)continue;if(runner.x>=p.x-p.w/2+3&&runner.x<=p.x+p.w/2-4){land(p);break}}}
 if(state==='air'&&runner.y>55)state='fall';if(state==='fall'&&runner.y>H*.48+36){finish(false);return}}
 if(state!=='ready'){const target=runner.x-anchor();camera+=(target-camera)*(1-Math.exp(-dt*6.7));populate()}
 effects=effects.filter(f=>f.life>0);for(const f of effects){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=90*dt;f.life-=dt}}
const worldY=()=>Math.round(H*.61);
function platformRise(p){return Math.round(Math.sin((1-p.bounce)*Math.PI*2)*p.bounce*2)}
function sky(){if(background.complete&&background.naturalWidth){const scale=Math.max(W/background.width,H/background.height),sw=W/scale,sh=H/scale,spare=background.width-sw;const shift=spare*(.42+.12*Math.sin(camera/950));ctx.drawImage(background,shift,(background.height-sh)*.45,sw,sh,0,0,W,H)}else{ctx.fillStyle='#92d2ee';ctx.fillRect(0,0,W,H);ctx.fillStyle='#f4b7cf';ctx.fillRect(0,H*.78,W,H*.22)}}
function spark(x,y,k=1,color='#fffce1'){ctx.fillStyle=color;const a=Math.round(x),b=Math.round(y);ctx.fillRect(a-k,b,2*k+1,1);ctx.fillRect(a,b-k,1,2*k+1)}
function draw(){if(!W||!H)return;sky();const base=worldY();ctx.save();ctx.translate(-Math.round(camera),base);
 for(const p of platforms){if(p.x+p.w/2<camera||p.x-p.w/2>camera+W)continue;const a=cakeSprite(p.w,p.kind,p.seed),rise=platformRise(p);ctx.drawImage(a,Math.round(p.x-p.w/2-1),Math.round(p.y-29+rise));if(p.coin&&!p.decoy){const bob=reduced?0:Math.sin(elapsed*3+p.id)*1.5;drawIcon(ctx,'coin',p.x-6,p.y-32+bob,12,12);spark(p.x+9,p.y-31+bob,1)}if((p.kind==='royal'||p.kind==='moon')&&!reduced)spark(p.x+11,p.y-12-Math.sin(elapsed*2+p.id)*2,1)}
 if(state==='charge'){const aim=predictedLanding(charge),t=aim.t,baseY=on.y,duration=aim.hit?aim.hit.time:(2*t.up/PHYS.g+.09);
 for(let k=1;k<=14;k++){const s=k/14*duration,x=runner.x+t.vx*s,y=baseY-t.up*s+PHYS.g*s*s*.5;ctx.fillStyle='#78515f';ctx.fillRect(Math.round(x)-1,Math.round(y)-1,3,3);ctx.fillStyle=aim.hit&&!aim.hit.p.decoy?'#ddffd9':'#fff6cf';ctx.fillRect(Math.round(x),Math.round(y)-1,2,2)}
 if(aim.hit){const x=Math.round(aim.hit.x),y=Math.round(aim.hit.p.y);ctx.fillStyle=aim.hit.p.decoy?'#ab3a63':'#378362';ctx.fillRect(x-5,y,11,2);ctx.fillRect(x-1,y-3,3,7);ctx.fillStyle='#fff6de';ctx.fillRect(x,y-2,1,5)}}
 const px=Math.round(runner.x),py=Math.round(runner.y);if(state!=='fall'&&state!=='failed'){const below=platforms.find(p=>Math.abs(runner.x-p.x)<p.w*.44&&runner.y<=p.y+.5);if(below){const len=clamp(15+(runner.y-below.y)*.17,4,15);ctx.fillStyle='#b578846e';ctx.fillRect(px-Math.round(len/2),Math.round(below.y),Math.round(len),2)}}
 const isAir=state==='air'||state==='fall',squat=state==='charge'?Math.round(charge*6):0,idle=(state==='ready'||state==='stand')&&!reduced?Math.round(Math.max(0,Math.sin(elapsed*3))):0,poseArt=Art.avatar(save.base,save.look,Math.floor(elapsed*5)%48);
 const w=20+squat*.45,h=29-squat+idle+(isAir?1:0);ctx.drawImage(poseArt,Math.round(px-w/2),Math.round(py-h+(isAir?0:platformRise(on))),Math.round(w),Math.round(h));
 if((state==='ready'||(state==='stand'&&score===0))&&!dialog.open){const pointY=py-h-7-Math.round(reduced?0:Math.sin(elapsed*3));const {p}=Art.painter(ctx);p([[px-4,pointY-4],[px+4,pointY-4],[px,pointY+1]],'#654552');p([[px-3,pointY-4],[px+3,pointY-4],[px,pointY-1]],'#ffcccb')}
 if(save.look.startsWith('daily')&&!reduced){for(let i=0;i<3;i++)spark(px+Math.sin(elapsed*3+i*2)*12,py-12+Math.cos(elapsed*2.8+i*2)*13,1,i%2?'#fff7cd':'#fff2ff')}
 for(const f of effects){if(f.life<.15&&Math.floor(f.life*35)%2)continue;ctx.fillStyle=f.color;ctx.fillRect(Math.round(f.x),Math.round(f.y),f.size,f.size)}ctx.restore()}
function frame(now){let dt=lastNow?Math.min(.06,(now-lastNow)/1000):0;lastNow=now;while(dt>.00001){const part=Math.min(1/100,dt);update(part);dt-=part}draw();requestAnimationFrame(frame)}
function el(tag,cls,txt){const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a}
function button(label,fn,cls='flatBtn'){const b=el('button',cls,label);b.type='button';b.onclick=fn;return b}
function artNode(img){const i=el('i');Art.fill(i,img);return i}
function openBox(id,en,title){if(state==='charge'){state='stand';pointer=null;charge=0;hold=0}steerPointer=null;steer=0;keys.clear();modal=id;$('modalEn').textContent=en;$('modalTitle').textContent=title;const b=$('modalBody');b.replaceChildren();if(!dialog.open)dialog.showModal();refreshUI();return b}
function closeBox(){if(modal==='result'){resetRun();return}if(modal==='pause'){dismiss();state=pausedState;refreshUI();lastNow=performance.now();play.focus({preventScroll:true});return}dismiss();refreshUI();lastNow=performance.now();if(state==='stand'||state==='air')play.focus({preventScroll:true})}
$('closeDialog').onclick=closeBox;dialog.addEventListener('cancel',e=>{e.preventDefault();closeBox()});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeBox()}});
function openHelp(){const b=openBox('help','HOW TO PLAY','跳跃指南');[['01　按住蓄力','按住空格键、画面或粉色按钮，虚线会显示预计的跳跃轨迹。蓄满后会保持力度。'],['02　松开起跳','看准下一块蛋糕松手。空中可按方向键或 A / D 微调，触屏可再按画面并左右滑动。'],['03　瞄准中心','落在蛋糕中央加 1 金币，跳到带糖心金币的蛋糕再加 1 金币。落空会结束本局，已入账的奖励保留。']].forEach(([a,d])=>{b.append(el('b','',a),el('p','smallNote',d))});b.append(button('我知道了',closeBox,'flatBtn primary'))}
function pause(){if(dialog.open){if(modal==='pause')closeBox();return}if(!['stand','charge','air','fall'].includes(state))return;pausedState=state==='charge'?'stand':state;state='paused';pointer=null;hold=charge=0;const b=openBox('pause','PAUSED','休息一口');b.append(el('p','',MODE[mode]+' · 本局已跳 '+score+' 个蛋糕。'));const a=el('div','modalactions');a.append(button('继续游戏',closeBox,'flatBtn primary'),button('从起点重玩',()=>resetRun('stand')));b.append(a)}
function setFlavor(){for(const p of platforms){if(p.decoy)continue;p.kind=flavorFor(p.id)}}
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
function levelPicker(){const choice=browseLevel,b=openBox('level','STAGE RUN','选择关卡');const first=Math.floor((choice-1)/8)*8+1;b.append(el('p','smallNote','每关的目标和跨度逐渐增加。第 3、6、9 关可解锁白衣染色。'));const grid=el('div','levels');for(let i=first;i<first+8;i++){const n=i,bt=button('第 '+i+' 关',()=>{browseLevel=n;levelPicker()},i===choice?'selected':'');bt.disabled=i>save.maxLevel;grid.append(bt)}b.append(grid);const pages=el('div','tabs');if(first>1)pages.append(button('上一组',()=>{browseLevel=first-1;levelPicker()}));if(save.maxLevel>=first+8)pages.append(button('下一组',()=>{browseLevel=first+8;levelPicker()}));if(pages.childNodes.length)b.append(pages);
 b.append(el('p','balance','第 '+choice+' 关　·　'+goalFor(choice)+' 跳　·　通关 +'+goalFor(choice)*2+' 金币'));b.append(button('挑战第 '+choice+' 关',()=>{mode='level';level=choice;resetRun('stand');primeAudio()},'flatBtn primary'))}
function claim(k){if(!save.earned.includes(k)||save.claimed.includes(k))return;const id=skinId(k);save.claimed.push(k);if(!save.owned.includes(id))save.owned.push(id);save.look=id;persist();refreshUI();jingle();toast('已领取并穿上「'+skinTitle(id)+'」')}
function claimPanel(b,k){if(!save.earned.includes(k))return;const row=el('div','modalactions');if(save.claimed.includes(k)){row.append(el('span','balance','✓ 已收藏「'+skinTitle(skinId(k))+'」'))}else row.append(button('领取限定动态皮肤',()=>{claim(k);claimPanelReplace()},'flatBtn primary'));b.append(row);function claimPanelReplace(){row.replaceChildren(el('span','balance','✓ 已领取并装备「'+skinTitle(skinId(k))+'」'))}}
function openDaily(){const k=dateKey(),d=dailyFor(k),b=openBox('daily','DAILY QUEST','每日挑战');const row=el('div','resultRow');row.append(artNode('calendar'),el('b','',k+' · '+d.name));b.append(row,el('p','',d.detail),el('p','smallNote','奖励为今日专属「'+skinTitle(skinId(k))+'」动态皮肤。每日按设备本地时间 00:00 刷新。'));claimPanel(b,k);const a=el('div','modalactions');a.append(button(save.claimed.includes(k)?'再次挑战':'开始今日挑战',()=>{mode='daily';resetRun('stand');primeAudio()},'flatBtn primary'));b.append(a)}
function chooseMode(v){if(v==='free'){mode='free';resetRun();return}if(v==='level'){browseLevel=Math.min(Math.max(1,level),save.maxLevel);levelPicker()}else openDaily()}
function askSwitch(v){if(['stand','air','charge','fall','paused'].includes(state)&&score>0){const b=openBox('switch','CHANGE MODE','切换游戏模式？');b.append(el('p','','本局已跳 '+score+' 个蛋糕。切换会回到起点，已获得的金币和碎片会保留。'));const a=el('div','modalactions');a.append(button('继续本局',closeBox),button('切换模式',()=>{resetRun();chooseMode(v)},'flatBtn primary'));b.append(a)}else chooseMode(v)}
function resultView(win,count,why){const b=openBox('result',win?'SWEET SUCCESS':'TRY AGAIN',win?(mode==='level'?'第 '+level+' 关通关！':'今日挑战完成！'):'掉进奶油云了');const row=el('div','resultRow');row.append(artNode(win?'trophy':'berry'),el('span','bigScore',String(count).padStart(3,'0')),el('b','','个蛋糕'));b.append(row);if(why)b.append(el('p','',why+'。'));else if(!win)b.append(el('p','smallNote','上次蓄力 '+lastCharge+'%。'+missHint));b.append(el('p','balance','本局所得　+'+runGold+' 金币　 /　 +'+runShard+' 碎片'));if(win&&mode==='level'){const dye=items.find(i=>i.unlock===level);b.append(el('p','smallNote','含双倍通关奖励 '+goalFor(level)*2+' 金币。'+(dye?'已解锁「'+dye.n+'」白衣染色。':'')))}
 if(win&&mode==='daily')claimPanel(b,runDay);
 if(!win)b.append(el('p','smallNote',mode==='level'?'从本关起点重新出发，重试免费。':mode==='free'?'本局连续计数已清零，最佳纪录和奖励已保存。':'可以重新挑战今日任务。'));
 const a=el('div','modalactions');if(win&&mode==='level')a.append(button('挑战下一关',()=>{level++;resetRun('stand')},'flatBtn primary'));else a.append(button('再跳一次',()=>resetRun('stand'),'flatBtn primary'));a.append(button('返回起点',()=>resetRun()));b.append(a)}
document.querySelectorAll('.modecard').forEach(b=>b.onclick=()=>askSwitch(b.dataset.mode));$('shopBtn').onclick=()=>openInventory('shop');$('closetBtn').onclick=()=>openInventory('closet');$('helpBtn').onclick=openHelp;$('pauseBtn').onclick=pause;$('soundBtn').onclick=()=>{save.sound=!save.sound;primeAudio();tone(660,.1);persist();refreshUI()};$('claimDaily').onclick=openDaily;
$('fullBtn').onclick=async()=>{const g=document.querySelector('.game');try{if(document.fullscreenElement)await document.exitFullscreen();else if(g.requestFullscreen)await g.requestFullscreen();else g.classList.toggle('mobilefull')}catch{g.classList.toggle('mobilefull')}};
const action=$('mainBtn');let buttonStarted=false;
function capture(e){try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}
action.addEventListener('pointerdown',e=>{if(e.button!==0||dialog.open)return;e.preventDefault();capture(e);buttonStarted=state==='ready'||state==='won'||state==='failed';if(buttonStarted){if(state==='ready')begin();else resetRun('stand')}beginHold(e.pointerId)});
action.addEventListener('pointerup',e=>{if(buttonStarted&&performance.now()-holdSince<170)cancelPointer(e);else release(e.pointerId);buttonStarted=false});
action.addEventListener('click',e=>{if(e.detail!==0)return;if(state==='ready')begin();else if(state==='won'||state==='failed')resetRun('stand');else if(state==='paused')closeBox()});
play.addEventListener('pointerdown',e=>{if(e.button!==0||dialog.open)return;e.preventDefault();capture(e);if(state==='air'){steerPointer=e.pointerId;dragStart=e.clientX;steer=0}else beginHold(e.pointerId)});
play.addEventListener('pointermove',e=>{if(e.pointerId===steerPointer)steer=clamp((e.clientX-dragStart)/28,-1,1)});
play.addEventListener('pointerup',e=>{if(e.pointerId===steerPointer){steerPointer=null;steer=0}release(e.pointerId)});
function cancelPointer(e){if(e.pointerId===steerPointer){steerPointer=null;steer=0}if(e.pointerId===pointer&&state==='charge'){pointer=null;state='stand';charge=hold=0;refreshUI()}}
[play,action].forEach(t=>{t.addEventListener('pointercancel',cancelPointer);t.addEventListener('lostpointercapture',cancelPointer);t.addEventListener('contextmenu',e=>e.preventDefault())});
document.addEventListener('keydown',e=>{if(dialog.open)return;if(e.code==='Space'){if(e.target.closest?.('button')&&e.target!==action)return;e.preventDefault();if(!e.repeat)beginHold('space')}if(e.key==='Escape'||e.key.toLowerCase()==='p'){e.preventDefault();pause()}if(['ArrowLeft','ArrowRight','a','d'].includes(e.key)){e.preventDefault();keys.add(e.key)}});
document.addEventListener('keyup',e=>{if(e.code==='Space'&&pointer==='space'){e.preventDefault();release('space')}keys.delete(e.key)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else{tickDate();lastNow=performance.now()}});
window.addEventListener('blur',()=>{if(!dialog.open)pause()});window.setInterval(tickDate,15000);
resize();resetRun();requestAnimationFrame(frame);
