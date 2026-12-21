from pathlib import Path
import sys,json,re,zipfile,xml.etree.ElementTree as E
sys.path.insert(0,'.libs')
from pypdf import PdfReader
root=Path(sys.argv[1])
out=Path('extracted');out.mkdir(exist_ok=True)
db={}
for f in sorted(root.rglob('*'),key=lambda p:('Exam' not in p.parts,p.name)):
 if not f.is_file():continue
 if f.suffix=='.mp3':continue
 if f.suffix=='.pdf':a=[p.extract_text() for p in PdfReader(f).pages]
 else:
  z=zipfile.ZipFile(f)
  def paras(n):
   return [''.join(t.text or '' for t in p.findall('.//{*}t')).strip() for p in E.fromstring(z.read(n)).findall('.//{*}p')]
  if f.suffix=='.docx':a=list(filter(None,paras('word/document.xml')))
  else:
   a=[]
   for n in sorted([n for n in z.namelist() if re.fullmatch(r'ppt/slides/slide\d+.xml',n)],key=lambda n:int(re.search(r'\d+',n)[0])):
    note=n.replace('slides/slide','notesSlides/notesSlide')
    a.append(' '.join(paras(n)+(paras(note) if note in z.namelist() else [])))
 k=len(db);db[k]=[str(f.relative_to(root)),a]
 (out/f'{k}.txt').write_text('\n'.join(f'[{i+1}] {s}' for i,s in enumerate(a)),encoding='utf8')
 print(k,f.name[:26],len(a),sum(map(len,a)))
Path('sources.json').write_text(json.dumps(db,ensure_ascii=False),encoding='utf8')
