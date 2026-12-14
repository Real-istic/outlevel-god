from pathlib import Path as P
import base64
s=P('index.html').read_text('utf8')
from gate import verify
verify(s,P('.'))
for p in [P('./'+n+'.png') for n in ('art','action','stage','foes','boss','sanctum','icons','moves','signs','brawl','steps','knight','foeguard','guard','gear')]+list(P('sounds').glob('*.wav')):
 k=p.name if p.suffix=='.png' else 'sounds/'+p.name
 s=s.replace(k,'data:'+('audio/wav' if p.suffix=='.wav' else 'image/png')+';base64,'+base64.b64encode(p.read_bytes()).decode())
P('docs/index.html').write_text(s,'utf8')

# 