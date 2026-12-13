"""Only publish the visually approved renderer and sprite set."""
from pathlib import Path
import hashlib,json,re
def fingerprint(source,folder):
    files=sorted(set(re.findall(r'[\w-]+\.png',source)))
    return {name:hashlib.sha256((Path(folder)/name).read_bytes()).hexdigest() for name in files}|{'index.html':hashlib.sha256(source.encode()).hexdigest()}
def verify(source,folder):
    expected=json.loads((Path(folder)/'approved.json').read_text('utf8'))
    found=fingerprint(source,folder)
    changed=[key for key in set(expected)|set(found) if expected.get(key)!=found.get(key)]
    if changed: raise SystemExit('Freigabe fehlt: '+', '.join(changed)+'. Erst review.py ausführen, beide Ansichten und den Kontakt im Spiel prüfen.')
    print('Freigegebene Grafiken und Bildausschnitte OK')


