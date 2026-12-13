from pathlib import Path as P
import sys
d=P(__file__).resolve().parent
s=(d/'index.html').read_text('utf8')
start=s.index("window.addEventListener('load'")
s=s[:start]+"""window.addEventListener('load',()=>{
const screen=c.canvas
screen.width=1440;screen.height=1120
document.body.replaceChildren(screen)
document.body.style.cssText='display:block;background:#352d37;overflow:auto'
screen.style.cssText='position:relative;display:block;width:100%;height:auto'
c.fillStyle='#504555';c.fillRect(0,0,1440,1120)
const hero=location.hash==='#barbar'
for(let i=0;i<24;i++){
 let j=i%6;kind=Math.floor(i/6)
 c.save();c.translate(j*240+120,Math.floor(i/6)*280+245)
 if(hero&&i<16){c.scale(2.84,2.84);c.translate(-156,-162);boxer(i)}
 else if(hero){
 kind=(i-16)>>1;c.scale(2.18,2.18);c.translate(-228,-162)
 if(i===18)pose(1);else interim(i%2?3:2)
 }else{
 c.scale(2.12,2.12);c.translate(-228,-162)
 if(j===0)interim(0);if(j===1)interim(1);if(j===2)pose(0);if(j===3)pose(1);if(j===4)pose(2);if(j===5)pose(3)
 }
 c.restore()
}
})
window.addEventListener('hashchange',()=>location.reload())
</script></html>"""
(d/'review.html').write_text(s,'utf8')
(d/'poses.html').write_text(s.replace("location.hash==='#barbar'","true"),'utf8')


