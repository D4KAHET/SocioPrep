import subprocess,json,hashlib,sys
from pathlib import Path
subprocess.run([sys.executable,'-X','utf8','build.py'],check=True)
subprocess.run(['node','node_modules/vite/bin/vite.js','build'],check=True)
d=Path('dist')
files=[p for p in d.rglob('*') if p.is_file()]
ver=hashlib.sha256(b''.join(f.read_bytes() for f in files)).hexdigest()[:14]
(d/'sw.js').write_text("const v='socio-"+ver+"',files="+json.dumps(['/']+['/'+f.relative_to(d).as_posix() for f in files])+"""
self.oninstall=e=>e.waitUntil(caches.open(v).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith('socio-')&&k!==v).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))
""")
import portable
Path("docs").mkdir(exist_ok=True)
Path("docs/index.html").write_bytes(Path("SocioPrep.html").read_bytes())
import pathlib, zipfile

with zipfile.ZipFile('SocioPrep.zip','w',zipfile.ZIP_DEFLATED) as z:
    for p in list(pathlib.Path('dist').rglob('*'))+[pathlib.Path(n) for n in ['SocioPrep.cmd','SocioPrep.html','serve.py','README.md','PROJECT_STATUS.md','CONTENT_PROGRESS.md','AUDIO.md']]:
        if p.is_file():z.write(p)


