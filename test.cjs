const fs=require('fs'),vm=require('vm'),assert=require('node:assert')
const ids=new Set(Array.from(fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[0].matchAll(/\bid="([^"]+)"/g),m=>m[1]))
const els={}
const document={getElementById(id){if(!ids.has(id))return null;return els[id]??={hidden:true,style:{},classList:{toggle(){}},blur(){}}},querySelector:()=>({getContext:()=>({scale(){}})})}
const src=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('window.addEventListener')[0]
for(let technique=-1;technique<3;technique++)vm.runInNewContext(src+`
loaded=true;audio=false;seenWave=10;document.getElementById("panel").hidden=true
let runSeed=348;Math.random=()=>((runSeed=(Math.imul(runSeed,1664525)+1013904223)>>>0)/4294967296)
function advance(ms){for(let j=0;j<ms;j+=10)tick(10)}
function key(code='Space',repeat=false){onkeydown({code,repeat,preventDefault(){}})}
function up(code='Space'){onkeyup({code})}
function state(){return [hp,eh,risk,rage,turn,hits,inputs,mode]}
advance(60000);assert.equal(hits,0)
key();advance(1450);assert(risk>0)
const before=state()
for(let i=0;i<6000;i++){key('Space',i%2===0);tick(10)}
assert.deepEqual(before,state());up()
if(technique===-1){
 const n=risk;guard=cap=3;
 key();up();advance(1450);assert.equal(hp,100-n)
 const s=state();advance(60000);assert.deepEqual(s,state())
 gold=15;$('heal').onclick();assert(hp===100&&gold===0&&hits===2)
 console.log('60s idle, pending attack, held input, damage and potion OK')
}else{
 const enemyBefore=eh
 key('KeyQ');up('KeyQ');advance(170)
 assert(act.caught&&!act.hit&&freeze>0&&hp===100&&eh===enemyBefore&&hits===1)
 const stop=act.age;assert.equal(freeze,295);advance(270);assert.equal(act.age,stop)
 key('Space');up('Space');advance(150);assert(!act.hit&&eh===enemyBefore&&hits===1)
 advance(100);assert(!act.hit&&act.swing&&eh===enemyBefore);tick(77);assert(!act.hit);tick(1);assert(act.hit&&eh<enemyBefore&&freeze===175);tick(174);assert.equal(freeze,1);tick(1);assert.equal(freeze,0);tick(201);assert(!unlocked());tick(1);assert(act?.id===0&&!act.hit&&queued===null,'Faustschlag aus dem Puffer');assert(hp===100&&rage===3&&hits===2);while(act||freeze>0)tick(10)
 for(let i=0;i<400&&mode!=='end';i++){
 if(mode==='loot'){equip(technique===2?-1:technique)};if(mode==='road'){takeDoor(road.doors[0])};if(mode==='rest'){restHeal()};if(mode==='event'){eventPick(1)};if(mode==='level'){const path=technique;choice=[path,3+2*path,4+2*path].find(canLearn);accept()}
 if(active()){
 assert.strictEqual($('one').disabled,false,'Faustschlag Welle '+w)
 assert.strictEqual($('elem').disabled,shoulderCD>0,'Schulterstoß Welle '+w)
 if(hp<=maxhp()-30&&gold>=15)$('heal').onclick()
 const code=risk&&!shoulderCD&&guard===2?'KeyE':risk&&guard===3&&rage>=3?'KeyB':canCounter()&&guard>1?'KeyQ':skill>=0&&rage>=3?'Digit2':'Digit1'
 if(code==='KeyB'){adjustRage(1);adjustRage(1)}
 const start=inputs
 if(!turn&&technique===1)$('one').onpointerdown({isPrimary:true,button:0,preventDefault(){}})
 else{key(code);up(code)}
 advance(1450);assert.equal(inputs,start+1)
 assert.equal(inputs,hits)
 if(active()){const s=state();advance(2500);assert.deepEqual(s,state())}
 }else advance(2400)
 }
 console.log(technique,w,lv,hp,eh,mode,inputs,hits)
 assert(mode==='end'&&inputs===hits&&(hp===0||w===10&&eh===0))
}
`,{technique,assert,Image:class{},window:{},document,performance,console})

vm.runInNewContext(src+`
loaded=true;audio=false;seenWave=10;document.getElementById("panel").hidden=true;w=10;mx=eh=5000;hp=1000;prepare();rage=3
function step(i){strike(i);for(let n=0;n<145;n++)tick(10)}
adjustRage(1);adjustRage(1);step(4);assert.equal(guard,2);assert.equal(rage,0)
step(3);assert.equal(broken,1);assert.equal(shoulderCD,3)
step(3);assert.equal(hits,2);assert.equal(shoulderCD,3)
step(0);assert.equal(broken,0);assert.equal(guard,5);assert.equal(shoulderCD,2)
step(0);step(0);assert.equal(shoulderCD,0);assert.equal(guard,3)
step(3);assert.equal(guard,1);assert.equal(hits,6)
console.log('Wutschlag, Schulterstoß und Deckung OK')
`,{assert,Image:class{},window:{},document,performance,console})

const store=new Map(),localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)}
function load(code){return vm.runInNewContext(src+';loaded=true;audio=false;seenWave=10;document.getElementById("panel").hidden=true;restore();'+code,{assert,Image:class{},window:{},document,performance,console,localStorage})}
let initial=load("gold=20;eh=0;reward();reroll();JSON.stringify(offers)")
assert.equal(load("assert(mode==='loot'&&rolls===1);JSON.stringify(offers)"),initial)
load("equip(0);selectTalent(1)")
load("assert(mode==='level'&&choice===1&&canLearn(1));accept();assert(w===2&&gear.filter(Boolean).length===1);strike(0);for(let i=0;i<115;i++)tick(10)")
load("assert(w===2&&hits===1&&mode==='run'&&skill===1);w=10;mx=600;eh=301;prepare();strike(0);for(let i=0;i<115;i++)tick(10);assert(phase===2&&cap===6)")
load("assert(w===10&&phase===2&&cap===6);finish(true)")
load("assert(mode==='end'&&stash===2)")
console.log('Loot, reroll, level, gear, phase II and result restored')



store.clear()
load("gear=[roll(0,1),null,null];persist()")
store.set('nachtkloster-xxx-run-1',store.get('outlevel-god-run-1'));store.delete('outlevel-god-run-1')
load("assert(gear[0]&&gear.length===8);for(let z=1;z<8;z++){newOffers();const [a,b]=offers;assert(!gear[a.slot]&&a.slot!==b.slot);gear[a.slot]=a}assert(gear.every(Boolean));persist()")
load("assert(gear.every(Boolean));plan='heal';risk=0;mx=200;eh=80;guard=3;gear=slots.map(()=>null);ring=0;persist()")
load("assert.equal(plan,'heal');strike(0);for(let n=0;n<145;n++)tick(10);assert.equal(eh,96-peak);assert.equal(turn,1)")
load("plan='heal';guard=2;eh=100;peak=0;risk=0;strike(3);for(let n=0;n<145;n++)tick(10);assert.equal(eh,100-peak);assert.equal(broken,1)")
load("plan='block';guard=2;broken=0;eh=100;peak=0;risk=0;strike(0);for(let n=0;n<145;n++)tick(10);assert(peak<=17);assert.equal(eh,100-peak)")
load("plan='smash';risk=27;hp=100;guard=3;strike(0);for(let n=0;n<145;n++)tick(10);assert.equal(hp,73)")
console.log("Save upgrade, 8 slots, healing, interrupt, block, heavy hit OK")



store.clear()
load("tal=[1,0,1];skill=0;editor();pending=2;closeEditor(false);assert.equal(skill,0);editor();pending=2;closeEditor(true);assert.equal(skill,2);assert.equal(turn,0)")
load("assert.equal(skill,2);plan='attack';risk=14;guard=2;strike(2);for(let n=0;n<145;n++)tick(10);assert(peak>=10&&peak<=14);assert.equal(hp,100);assert.equal(rage,2);assert.equal(combo,turn);Math.random=()=>0;reward();assert.equal(profit,11)")
console.log("Technique swap, counter range, flawless bonus OK")

for(const hz of [30,60,120,144])for(const move of ['attack'])for(const noise of [0,100]){
 vm.runInNewContext(src+`
 loaded=true;audio=false;seenWave=10;let seq=27;Math.random=()=>((seq=(Math.imul(seq,1664525)+1013904223)>>>0)/4294967296)
 prepare();plan=move;risk=20;eh=mx=200;strike(2)
 let t=0
 function until(target){while(target-t>1e-8){const dt=Math.min(1000/hz,target-t);for(let n=0;n<noise;n++)visualRandom();tick(dt);t+=dt}}
 const block=move==='attack'?165:215,stop=move==='attack'?300:380,end=block+stop+303
 until(block-.01);assert(!act.caught);until(block+.01);assert(act.caught)
 until(end-.01);assert(!act.hit);until(end+.01);assert(act.hit)
 until(end+376.99);assert(!unlocked());until(end+377.01);assert(unlocked())
 assert.equal(hits,1);assert.equal(hp,100);assert.equal(rage,2)
 const key=JSON.stringify([eh,plan,risk,gearPool()]);if(saved.key)assert.equal(key,saved.key);else saved.key=key
 `,{hz,move,noise,saved:els,Image:class{},window:{},document,performance,console,assert})
}
console.log("Timing & RNG across 30/60/120/144 Hz OK")
 
store.clear()
load("eh=mx=1000;plan='smash';risk=21;guard=cap=6;hud();assert($('parry').disabled);strike(2);assert(!act&&!turn&&!inputs);plan='attack';hud();assert(!$('parry').disabled);strike(2);tick(1500);assert.equal(counterCD,2);plan='attack';risk=14;hud();assert($('parry').disabled)")
load("assert.equal(counterCD,2);tick(30000);openBag();openBag();strike(2);assert(!act&&turn===1&&counterCD===2);strike(0);tick(1500);assert.equal(counterCD,1);plan='attack';risk=14;strike(2);assert(!act);strike(3);tick(1500);assert.equal(counterCD,0);plan='attack';risk=14;hud();assert(!$('parry').disabled);strike(2);tick(1500);assert.equal(counterCD,2);next();assert.equal(counterCD,2)")
console.log("Heavy lock, two actions, persistence and wave change OK")

store.clear()
load("gold=60;hp=20;eh=mx=1000;strike(3);tick(1600);assert.equal(shoulderCD,3);$('heal').onclick();assert.equal(hp,50);assert.equal(gold,45);persist()")
load("assert.equal(shoulderCD,3);$('heal').onclick();assert.equal(gold,45);tick(30000);strike(3);assert(!act);next();assert.equal(shoulderCD,3);$('heal').onclick();assert.equal(gold,30);assert.equal(shoulderCD,3)")
console.log("Shoulder CD, potion limit and wave persistence OK")


store.clear()
load("tal=[1,0,1];skill=0;editor();chooseSlot(1);chooseSlot(3);pending=2;assert.equal(keyOf(1),'2');closeEditor(false);assert.equal(skill,0);assert.equal(keyOf(1),'2');editor();chooseSlot(1);chooseSlot(3);pending=2;closeEditor(true);assert.equal(skill,2);assert.equal(keyOf(1),'E');assert.equal(turn,0)")
load("assert.equal(skill,2);assert.equal(keyOf(1),'E');rage=3;onkeydown({code:'KeyE',preventDefault(){}});assert.equal(act.id,1);tick(1500);assert.equal(hits,1);assert.equal(rage,0)")
console.log("Slot swap, cancel, save, restore, hotkey OK")

store.clear()
load("tal=[1,0,1];skill=0;editor();filterBook(2);assert.equal(pages().join(), '1');inspectPage(1);assert.equal(pending,0);filterBook(1);assert.equal(pages().join(), '0,2');inspectPage(2);assert.equal(pending,2);openBookTab(1);chooseSlot(1);chooseSlot(4);openBookTab(0);assert.equal(keyOf(1,draft),'B');closeEditor(true);assert.equal(skill,2);assert.equal(keyOf(1),'B');assert.equal(turn,0)")
console.log("Filters, locked preview, tabs and assignment OK")

store.clear()
load("gold=100;rage=3;expandRage();expandRage();expandRage();expandRage();assert.equal(rageMax,6);assert.equal(gold,10);rage=6;plan='attack';risk=0;guard=cap=6;eh=mx=1000;onkeydown({code:'KeyR',preventDefault(){}});assert.equal(stake,2);onkeydown({code:'KeyR',repeat:true,preventDefault(){}});assert.equal(stake,2);assert.equal(inputs,0);persist()")
load("assert.equal(rageMax,6);assert.equal(stake,2);strike(4);adjustRage(1);tick(1500);assert.equal(rage,4);assert.equal(guard,4);assert.equal(stake,1);skill=0;tal=[1,0,0];strike(1);tick(1500);assert.equal(rage,1)")
console.log("Rage upgrades, selection, storage, spending and reserve OK")

store.clear()
load("rage=3;adjustRage(1);onkeydown({code:'KeyR',shiftKey:true,preventDefault(){}});assert.equal(stake,1);persist()")
const runKey='outlevel-god-run-1'
store.set(runKey,JSON.stringify(JSON.parse(store.get(runKey)).slice(0,38)))
load("assert.equal(rageMax,3);assert.equal(rage,3);assert.equal(stake,1);strike(4);tick(1500);assert.equal(rage,2)")

store.clear()
load("rage=1;hud();assert($('more').disabled);rage=3;hud();assert(!$('more').disabled);adjustRage(1);assert($('chargeLabel').textContent.includes('+90 %'));assert($('more').innerHTML.includes('Erneut'));adjustRage(1);assert($('more').disabled);assert(!$('less').disabled);assert.equal($('chargeBars').innerHTML.match(/lit/g).length,3);assert.equal(inputs,0);assert.equal(rage,3);adjustRage(-1);assert(!$('more').disabled)")
console.log("Charge preview, activation and max feedback OK")

store.clear()
load("mode='level';choice=-1;selectTalent(5);assert.equal(choice,-1);selectTalent(1);accept();assert.equal(skill,1);mode='level';choice=-1;selectTalent(5);persist()")
load("assert.equal(choice,5);accept();if(mode==='road')takeDoor('fight');assert.equal(guardLoss(3),3);assert(!canLearn(5));assert(canLearn(6));assert(canLearn(0));assert.equal(tal[1],2);marks=3;warcry();assert(shout);warcry();assert(!shout&&marks===3);warcry();persist()")
load("assert(shout&&hasTalent(5));assert.equal(mult(0),1.35);assert.equal(guardLoss(3),4);plan='attack';risk=6;guard=cap=6;mx=eh=3000;strike(2);tick(1600);assert(shout);strike(0);tick(1600);assert(!shout&&marks===0&&guard===4);assert.equal(inputs,2)")
store.clear()
load("mode='loot';gear[0]={slot:0,effect:0,tier:0,value:5};offers=[{slot:0,effect:2,tier:1,value:8},roll(2)];reviewLoot(0);assert.equal(bonus(0),5);assert($('panel').innerHTML.includes('Jetzt ersetzen'));showLoot();reviewLoot(0);equip(0);assert.equal(bonus(0),0);assert.equal(bonus(2),8);assert.equal(gear.filter(Boolean).length,1)")
store.clear()
load("gold=19;hud();assert($('expand').innerHTML.includes('Noch 1 Gold'));expandRage();assert.equal(rageMax,3);gold=20;expandRage();assert.equal(rageMax,4);assert.equal(gold,0)")
console.log("Talent prerequisites, passive effects, warcry, gear replacement and upgrade cost OK")
store.clear()
load("w=1;xp=0;mode='loot';offers=[roll(0)];equip(0);assert.equal(mode,'ready','no doors after wave 1');eh=0;mode='loot';w=2;xp=0;offers=[roll(0)];equip(0);assert.equal(mode,'road');assert.equal(road.doors[0],'fight');assert.equal(road.doors.length,3);assert(new Set(road.doors).size===3)")
load("assert.equal(mode,'road');showRoad();const d=road.doors.find(k=>k!=='fight');takeDoor('elite')||0;if(road.doors.includes('elite')){assert.equal(w,3);assert(road.elite>=0);assert($('name').textContent.includes(eliteMods[road.elite][0]));eh=0;reward();assert(offers.every(g=>g.tier>=1),'elite loot is rare');assert.equal(road.elite,-1)}")
store.clear()
load("w=9;mode='road';crossroad();assert.deepEqual(road.doors,['rest']);takeDoor('rest');assert.equal(mode,'rest');hp=10;restHeal();assert.equal(w,10);assert(hp>10)")
store.clear()
load("w=4;road.last='rest';for(let k=0;k<30;k++){crossroad();assert(!road.doors.includes('rest'),'no two rests in a row')};road.last='';road.used=[];road.doors=['fight','event'];mode='road';takeDoor('event');assert.equal(mode,'event');const e=road.event;persist()")
load("assert.equal(mode,'event');assert(road.event>=0&&road.used.includes(road.event));const g=gold;eventPick(1);assert.equal(w,5);assert.equal(mode,'ready')")
store.clear()
load("for(let k=0;k<40;k++){w=8;road.last='';crossroad();assert(!road.doors.includes('rest'),'no rest right before the fixed rest')};road=freshRoad();road.used=[0,1,2,3,4,5];w=3;crossroad();assert.equal(road.doors.length,3)")
load("w=5;road=freshRoad();markWave();w=7;road.elite=0;persist();mode='end';wonRun=false;retryWave();assert.equal(w,5);assert.equal(road.elite,-1,'retry starts without the later elite')")
load("road.used=[0,1,2];mode='end';wonRun=true;ascend();assert.deepEqual(road.used,[],'new storm resets events')")
console.log("Crossroads: doors, elite, fixed rest before the Abt, events, saved mid-choice OK")

store.clear()
load("rageMax=4;rage=4;for(let i=0;i<5;i++)adjustRage(1);assert.equal(stake,4);assert.equal(guardLoss(4),3);assert.equal(mult(4),2.8);rage=6;rageMax=6;adjustRage(1);adjustRage(1);assert.equal(stake,5);assert.equal(mult(4),3.25);assert.equal(guardLoss(4),4);assert($('more').disabled);assert.equal(inputs,0);assert.equal(rage,6);guard=cap=6;eh=mx=1000;persist()")
load("assert.equal(stake,5);strike(4);tick(1800);assert.equal(guard,2);assert.equal(rage,1);assert.equal(stake,1);assert.equal(hits,1)")
console.log("Five-stage Wutschlag, cap, damage and reserve OK")

store.clear()
load("plan='smash';risk=21;hud();assert($('intent').innerHTML.includes('UNBLOCKBAR'));assert(!canCounter());plan='attack';hud();assert(!$('intent').innerHTML.includes('dangerSeal'));assert(canCounter());broken=1;hud();assert($('intent').className.startsWith('stun'))")
console.log("Heavy warning, normal attack and stun indicators OK")

store.clear()
load("w=10;lv=4;xp=100;gold=88;phase=2;rageMax=5;gear[0]=roll(0);tal=[0,3,0];learned=(1<<5)|(1<<10);skill=1;marks=2;eh=0;finish(true);ascend();assert.equal(mode,'level');assert.equal(lv,5);assert.equal(cycle,1);assert.equal(stash,2);selectTalent(16)")
load("assert.equal(choice,16);assert.equal(treeTab,1);accept();assert.equal(w,1);assert.equal(phase,1);assert.equal(tal[1],4);assert(hasTalent(16));assert.equal(neededXP(),25);assert(maxhp()===hp&&mx>70&&eh===mx&&gear[0]&&gold===88&&rageMax===5);assert.equal(inputs,0)")
load("assert.equal(w,1);assert.equal(cycle,1);assert.equal(stash,2);assert.equal(marks,2);assert.equal(tal[1],4);finish(false);assert.equal(stash,2)")
store.clear()
load("assert.equal(talents.length,21);for(let t=0;t<3;t++){assert(canLearn(t));tal[t]=1;for(let i=0;i<3;i++){const a=branches(t)[i],b=12+t*3+i;assert(canLearn(a)&&!canLearn(b));learned|=1<<a;assert(canLearn(b));assert.equal(treeOf(b),t);learned|=1<<b;assert(!canLearn(b))}}")
store.clear()
load("gold=20;openBag();expandRage();assert.equal(rageMax,3);openBag();expandRage();assert.equal(rageMax,4);assert.equal(inputs,0);assert.equal(gold,0)")
console.log("21 talents, victory bonus, ascension, save and combat-only upgrade OK")

store.clear()
load("hud();assert($('chargeHalo').hidden);warcry();assert(!$('cryDetails').hidden);onkeydown({code:'Escape'});assert($('cryDetails').hidden);rage=3;adjustRage(1);assert(!$('chargeHalo').hidden);assert.equal($('chargeLabel').textContent,'Wutschlag +90 %');strike(4);assert($('chargeHalo').hidden);tick(1700);assert.equal(rage,1);assert(!$('chargeHalo').hidden);assert.equal($('chargeLabel').textContent,'Wutschlag +45 %')")
load("const nodes=slots.map((_,i)=>({dataset:{gear:String(i)},classList:{toggle(k,v){this[k]=v}}}));document.getElementById('panel').querySelectorAll=()=>nodes;for(let i=0;i<8;i++){highlightGear(i);assert(nodes[i].classList.spotlight);assert.equal(nodes.filter(n=>n.classList.mutedSlot).length,7)}highlightGear(-1);assert(!nodes.some(n=>n.classList.spotlight||n.classList.mutedSlot))")
delete els.panel.querySelectorAll
console.log("Hero charge indicator, contextual warcry help and equipment glow OK")

store.clear()
load("gold=110;gear[0]={slot:0,effect:0,tier:0,value:5};openForge();smith(0);assert.equal(gold,90);assert.equal(ring,6);assert.equal(gear[0].rank,1);assert.equal(inputs,0)")
load("assert.equal(gold,90);assert.equal(ring,6);assert.equal(gear[0].rank,1);openForge();smith(0);smith(0);smith(0);assert.equal(ring,8);assert.equal(gold,5);assert.equal(gear[0].rank,3);openBag();assert(unlocked())")
store.clear()
load("gold=19;gear[2]={slot:2,effect:2,tier:0,value:4};openForge(2);smith(2);assert.equal(gold,19);assert.equal(rageBonus(),49)")
console.log("Forge prices, cap, affordability and storage OK")

store.clear()
load("w=5;gold=21;hp=20;gear[0]={slot:0,effect:0,value:4,tier:0};rageMax=4;stats[0]=16;next();assert.equal(w,6);gear[0].value=55;gold=99;rageMax=6;stats[0]=21;next();hp=0;finish(false)")
load("assert.equal(mode,'end');assert($('panel').innerHTML.includes('Ab Welle 6'));retryWave();assert.equal(w,6);assert.equal(gold,21);assert.equal(gear[0].value,4);assert.equal(stats[0],16);assert.equal(hp,maxhp());assert.equal(eh,mx);assert.equal(rageMax,4);assert.equal(stash,0);assert(unlocked())")
load("hp=0;finish(false);retryWave();assert.equal(w,6);assert.equal(stash,0);assert.equal(hp,maxhp());assert.equal(inputs,0)")
store.clear()
load("markWave();w=4;hp=0;finish(false);retryWave();assert.equal(w,1);assert.equal(hp,maxhp());assert(unlocked())")
console.log("Checkpoint rollback, repeated defeat and reload OK")

store.clear()
load("audio=true;assert.equal(outputGain(),.5);$('loudness').oninput({target:{value:'27'}});assert.equal(outputGain(),.27);$('sound').onclick();assert.equal(outputGain(),0);assert.equal(levelPct,27);persist()")
load("assert.equal(levelPct,27);assert.equal(outputGain(),0);$('sound').onclick();assert.equal(outputGain(),.27);setVolume(0);assert.equal(outputGain(),0);$('sound').onclick();assert.equal(outputGain(),.5);assert.equal(inputs,0)")
console.log("Volume, mute, reload and zero recovery OK")

store.clear()
load(`
function press(code){onkeydown({code,repeat:false,preventDefault(){}});onkeyup({code})}
function until(f){let t=0;while(!f()&&t<5000){tick(10);t+=10}assert(t<5000);return t}
guard=cap=2;mx=eh=999;press('Space');assert.equal(inputs,1);tick(60)
press('KeyE');assert.equal(inputs,1,'buffered, not yet struck');assert.equal(queued.i,3)
until(()=>inputs===2);assert.equal(act.id,3,'buffered move fires once the hero is free');assert.equal(queued,null)
press('KeyE');assert.equal(queued,null,'cooling Schulterstoß is not queued')
until(()=>!act&&freeze<=0);assert.equal(inputs,2)
press('Space');tick(60);press('KeyE');press('Space');assert.equal(queued.i,0,'latest press wins')
until(()=>inputs===4);assert.equal(act.id,0)
until(()=>!act&&freeze<=0);press('Space');tick(10);press('KeyE');queued.age=BUFFER_MS+1
until(()=>!act&&freeze<=0);assert.equal(inputs,5,'stale press expires');assert.equal(queued,null)
`)
store.clear()
load(`
function press(code){onkeydown({code,repeat:false,preventDefault(){}});onkeyup({code})}
guard=cap=2;eh=1;press('Space');tick(20);press('KeyE');assert(queued)
for(let i=0;i<120&&queued;i++)tick(10)
assert.equal(queued,null,'enemy death empties the buffer');assert.equal(inputs,1)
for(let i=0;i<300;i++)tick(10);assert.equal(inputs,1,'no stale strike after the fight')
`)
console.log("Input buffer: queue, latest wins, expiry OK")

store.clear()
load(`
function settle(){let n=0;while((act||freeze>0)&&n<600){tick(10);n++}}
function enemyAt(wave){w=wave;mx=eh=5000;hp=9999;stats[2]=999;prepare();turn=1}
// Ziegenkrieger: two attacks, then a Wucht, every time
enemyAt(4);charge=0;plan='attack';const seen=[];for(let i=0;i<12;i++){choose();seen.push(plan)}
for(let i=0;i<seen.length;i++)if(seen[i]==='smash')assert.deepEqual(seen.slice(Math.max(0,i-2),i).filter(x=>x==='attack').length>=1,true)
let atk=0;for(const x of seen){if(x==='attack')atk++;if(x==='smash'){assert.equal(atk,2,'Wucht after exactly two attacks');atk=0}}
assert(seen.includes('smash'))
// Ordensritter: block restores 1 guard
enemyAt(2);guard=2;plan='block';eh=4000;strike(0);settle();assert.equal(guard,2,'punch takes 1, Schildwall gives it back')
// Frostgeist: landed attack drains 1 rage, heals for 12 %
enemyAt(3);rage=2;plan='attack';risk=5;guard=cap=9;strike(3);settle();assert.equal(rage,1,'Kälte drains rage')
// Spiegelgeist answers the last move
enemyAt(7);lastMove=2;choose();assert.equal(plan,'smash');lastMove=3;choose();assert.equal(plan,'block');lastMove=0;choose();assert.equal(plan,'attack');lastMove=4;choose();assert.equal(plan,'block');lastMove=1;choose();assert.equal(plan,'attack')
// Frostgeist heals 12 % (at most 48)
enemyAt(3);mx=300;eh=200;plan='heal';guard=cap=9;strike(0);for(let i=0;i<60&&!act.hit;i++)tick(10);assert.equal(act.restore,36,'Frostgeist heals 12 %');settle();mx=eh=5000;eh=4000;plan='heal';guard=cap=9;strike(0);for(let i=0;i<60&&!act.hit;i++)tick(10);assert.equal(act.restore,48,'capped at 48');settle();
// Ordensritter never exceeds cap
enemyAt(2);guard=cap;plan='block';strike(0);settle();assert(guard<=cap)
// Anlauf counter counts the shown attack
enemyAt(4);charge=2;plan='attack';traitLine();assert($('trait').innerHTML.endsWith('noch 1'))
// Abt phase II: fixed rhythm, every third turn a Wucht
enemyAt(10);phase=2;beat=0;const rhythm=[];for(let i=0;i<6;i++){choose();rhythm.push(plan)}
assert.deepEqual(rhythm,['attack','block','smash','attack','block','smash'])
traitLine()
`)
console.log("Enemy patterns: Anlauf, Schildwall, Kälte, Spiegel, Blutmond OK")

store.clear()
load(`
seenWave=0;w=1;prepare();fresh.clear()
function press(code){onkeydown({code,repeat:false,preventDefault(){}});onkeyup({code})}
plan='attack';risk=5;counterCD=0;const n=inputs;press('KeyQ');assert.equal(inputs,n,'Konter is locked in wave 1')
assert(!opened('parry')&&!opened('boost')&&!opened('cry')&&!opened('forge'))
w=2;prepare();assert(opened('parry')&&fresh.has('parry')&&!opened('boost'),'wave 2 opens Konter with an intro')
assert.equal(seenWave,2);w=1;assert(opened('parry'),'reaching a wave once keeps it open')
w=5;prepare();assert(opened('forge')&&opened('cry')&&opened('boost'))
seenWave=0;w=1;prepare();rage=3;const before=[inputs,stake,marks,mode];for(const c of ['KeyB','KeyR','KeyT','KeyG'])press(c);assert.deepEqual([inputs,stake,marks,mode],before,'B R T G do nothing in wave 1')
for(let k=0;k<300;k++){const g=roll(k%8,-1);assert(g.effect!==2,'no rage gear before the Wutschlag opens')}
w=2;prepare();const seen=new Set();for(let k=0;k<300;k++)seen.add(roll(k%8,-1).effect);assert(seen.has(2)&&seen.has(4),'loot after wave 2 may roll them again')
`)
console.log("Onboarding: one system per wave, intro, kept after reaching OK")
