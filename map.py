import json,re
from pathlib import Path
D=json.loads(Path('sources.json').read_text(encoding='utf8'))
for k,(f,a) in D.items():
 if not a:continue
 terms=[str(i+1)+s.split(':')[0] for i,s in enumerate(a) if re.match(r'^[^:]{2,39}: ',s)]
 print(k,' '.join(terms[-16:]) or a[0][:65])
