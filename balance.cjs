const fs=require('fs')
const src=fs.readFileSync(process.argv[2]||__dirname+'/index.html','utf8').split('<script>')[1].split('window.addEventListener')[0]
const N=+(process.argv[3]||300)
const run=new Function('strategy','seed','legacy','window','document','Image','Math',src+`
loaded=true;audio=false;hud=showLoot=panel=level=persist=pulse=()=>{}
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
stats[0]+=legacy;prepare()
let wounds=0,clean=0,boss=0,rounds=0,uses=0
for(let step=0;step<600&&mode!=='end';step++){
 if(mode==='loot'){equip(strategy==='sell'?-1:0);continue}
 if(mode==='road'){takeDoor(road.doors.includes('rest')&&hp<maxhp()*.6?'rest':road.doors.includes('elite')&&hp>maxhp()*.85?'elite':road.doors.includes('shop')&&gold>=40?'shop':road.doors.includes('event')?'event':road.doors[0]);continue}
 if(mode==='shop'||mode==='forge'){showShop();if(opened('boost')&&rageMax<6&&gold>=capacityPrice())expandRage();const i=gear.findIndex(g=>g&&forgeCost(g)&&forgeCost(g)<=gold);if(i>=0){openForge(i);smith(i);showShop()}leaveShop();continue}
 if(mode==='rest'){restHeal();continue}
 if(mode==='event'){eventPick(events[road.event][2][0][1]()?0:1);continue}
 if(mode==='level'){const path=strategy==='blood'?2:strategy==='execute'||strategy==='str'?0:1;choice=(strategy==='str'?[0,1,2]:[path,3+2*path,4+2*path]).find(canLearn);accept();continue}
 if(!unlocked())throw Error(mode)
 if(hp<=maxhp()-30&&gold>=15)$('heal').onclick()
 const E=typeof shoulderCD==='undefined'||!shoulderCD
 const B=rage&&guard<=(typeof rageBreak==='function'?rageBreak():rage+1)
 const tech=skill>=0&&rage>=3
 let i=0
 if(strategy==='rush')i=E&&!broken?3:0
 else if(strategy==='spam')i=E?3:0
 else if(strategy==='rage')i=rage>=3?4:0
 else if(strategy!=='jab'){
 i=broken?(tech&&skill!==1?1:rage>=3?4:0):guard===1?0:
 E&&guard===2?3:risk&&B?4:canCounter()?2:tech&&(risk||skill!==1)?1:
 plan==='block'&&E?3:0
 }
 const prev=hp
 if(w===10)boss++
 if(i===3)uses++
 rounds++;strike(i);if(!act)throw Error('locked '+i);tick(2500)
 if(hp<prev)wounds++
 if(!eh&&combo===turn)clean++
}
return [wonRun?1:0,w,rounds,wounds,clean,boss,uses]`)
for(const st of ['jab','spam','rush','rage','execute','blood','mixed','str','sell','legacy']){
 const a=[0,0,0,0,0,0,0],waves=Array(11).fill(0)
 for(let i=1;i<=N;i++){
 const el={style:{},classList:{toggle(){}},blur(){}},els={}
 const row=run(st,i*7919,st==='legacy'?6:0,{}, {getElementById:id=>els[id]??={...el},querySelector:()=>({getContext:()=>({scale(){}})})},class{},Object.create(Math))
 row.forEach((v,j)=>a[j]+=v);waves[row[1]]++
 }
 console.log(st,'win%',(100*a[0]/N).toFixed(1),'wave',(a[1]/N).toFixed(1),'hurt%',Math.round(100*a[3]/a[2]),'perfect%',Math.round(100*a[4]/a[1]),'boss',waves[10],(a[5]/(waves[10]||1)).toFixed(1),'turns',Math.round(a[2]/N))
}
