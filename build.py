from pathlib import Path as P
import base64,re
s=P('index.html').read_text('utf8')
from gate import verify
verify(s,P('.'))
# Stream the battle art in draw order so each image can load while the page arrives.
art=re.search(r"window.introArt:(\[.*?\]\.map\(src=>.*?return i\}\))",s)[1]
names=re.findall(r"'([a-z]+\.png)'",art)
assert len(names)==12
s=s.replace(art,'[]').replace('<!-- preload-art -->','\n'.join(
    f"<script data-art>preloadArt('{name}')</script>" for name in names))
for p in [P('./'+n+'.png') for n in ('art','action','stage','foes','boss','sanctum','icons','moves','signs','brawl','steps','knight','foeguard','guard','gear','crypt','doors')]+list(P('sounds').glob('*.wav')):
 k=p.name if p.suffix=='.png' else 'sounds/'+p.name
 s=s.replace(k,'data:'+('audio/wav' if p.suffix=='.wav' else 'image/png')+';base64,'+base64.b64encode(p.read_bytes()).decode())
P('docs/index.html').write_text(s,'utf8')

# 