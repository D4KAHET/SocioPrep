from pathlib import Path
import base64,re,mimetypes
d=Path("dist")
def data(f):
 return 'data:'+(mimetypes.guess_type(f.name)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(f.read_bytes()).decode()
js=next((d/'assets').glob('*.js')).read_text(encoding='utf8')
css=next((d/'assets').glob('*.css')).read_text(encoding='utf8')
for f in d.rglob('*'):
 if f.is_file() and f.suffix in ['.svg','.woff2']:
  css=css.replace('/'+f.relative_to(d).as_posix(),data(f))
js=js.replace('/icon.svg',data(d/'icon.svg')).replace('</script','<\\/script')
payload=(d/'course.json').read_text(encoding='utf8').replace('<','\\u003c')
js=js.replace('fetch(`/course.json`)','Promise.resolve(new Response(document.querySelector("#payload").textContent))').replace('`serviceWorker`in navigator','false')
assert 'fetch(`/course.json`)' not in js
html='''<!doctype html><html lang="ru"><meta charset="utf-8"><title>SocioPrep</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>'''+css+'''</style><body><div id="app"></div><script id="payload" type="application/json">'''+payload+'''</script><script type="module">'''+js+'''</script></body></html>'''
Path("SocioPrep.html").write_text(html,encoding='utf8')

