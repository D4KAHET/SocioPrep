import json,re,random,difflib,collections
from pathlib import Path
def read(f):return Path(f).read_text(encoding='utf8')
S=json.loads(read('sources.json'))
L={};C={};Q={};Z=[]
for line in read('bank.txt').splitlines():
 if line.startswith('#'):
  l,k,t=line[1:].split(' ',2);L[l]=dict(k=k,t=t,c=[]);continue
 head,a,b,r=line.split('|');p,n=head.split(' ',1);i=len(L[l]['c']);c=l+'-'+str(i)
 L[l]['c'].append(c)
 C[c]=dict(l=l,k=k,p=int(p),n=n,a=a,b=b,r=r)
hints = Path("hints.txt").read_text(encoding="utf-8-sig").splitlines()
assert len(hints)==len(C)
for m,line in zip(C.values(), hints):
 name,m["simple"],m["memory"]=line.split("|")
 assert name==m["n"] and m["simple"] and m["memory"]
random.seed(25)
def add(q,c,s,opts,ans,d,k,p,**kw):
 assert q not in Q and 0<=ans<len(opts) and len({x[0].lower() for x in opts})==len(opts) and all(x[1] for x in opts)
 assert S[k][1][p-1].strip()
 Q[q]=dict(c=c,s=s,o=opts,x=ans,d=d,k=k,p=p,**kw)
for l,v in L.items():
 for i,c in enumerate(v['c']):
  m=C[c];g=v['c'][i//3*3:i//3*3+3]
  m['g']=g
  for j,s in enumerate([m['a'],m['b']]):
   h=g.copy();random.shuffle(h)
   add(c+str(j),c,s,[[C[u]['n'],C[u]['r']] for u in h],h.index(c),('Easy' if i%2==0 else 'Exam') if not j else ('Hard' if i%2 else 'Medium'),m['k'],m['p'])
zero="""D 2.3-0 43 65 Измеримая переменная позволяет наблюдать абстрактное свойство.
D? 2.3-0 18 19 Вероятно Occupation. Слайд раскрывает рыночную и рабочую ситуации, но прямо не называет единственную переменную.
C 2.1-2 41 55 В развитых обществах крупнейший слой образовали специалисты, менеджеры и другие представители среднего класса.
D 5.2-2 24 12 Закон распространяется на всех одинаково.
B 5.2-0 24 10 Власть распределена между тремя ветвями.
B 5.1-5 24 8 Обратное утверждение ложно. Одних выборов недостаточно для либеральных гарантий.
D 9.1-4 26 4 Цель Transparency International — борьба с коррупцией.
A 4.3-3 22 18 Телеология предполагает направленность истории к конечной цели.
B 6.1-1 34 114 Бизнес принадлежит рыночному сектору.
A? 4.3-0 22 32 V-Dem показывает спад по двум мерам. Согласие абсолютно всех индексов не установлено.
A 12.3-0 14 44 Примордиализм считает нации естественными общностями.
B? 4.2-1 22 9 Вариант B ближе по числу категорий, но у Линца именно authoritarian, а в PDF написано autocracy.
B 12.3-4 14 47 Воображаемые сообщества — концепция Андерсона.
B 12.2-1 13 65 Гражданская модель не ставит этничность условием членства.
D 9.1-4 26 5 Частная выгода от злоупотребления доверенной властью — общее определение коррупции.
C? 12.3-1 14 46 Позиция Suny в материалах прямо не найдена. Вариант C предполагает древность наций.
A? 13.1-2 6 134 Вероятно, имеется в виду признание другими государствами. Разделение на внутренний и внешний суверенитет прямо не подтверждено.
C? 13.1-2 6 134 Предположительно подразумевается признание легитимности внутри страны. Формулировка требует уточнения.
B 2.4-3 44 51 Таунсенд изучал относительные лишения.
D 6.1-3 34 121 Говард исследовал низкое участие в посткоммунистических странах.
A 6.3-4 25 17 Низовые движения создаются обычными гражданами.
C 9.1-4 26 2 Интерес вырос в 1990-е на фоне переходных реформ и проблем международной помощи.
D 9.5-0 60 66 Сравнение стран — одна из функций индексов при всех ограничениях.
C 4.3-3 51 79 Конец истории у Фукуямы относится к форме правления.
A 9.4-5 26 38 Британский депутат заявил расходы на домик для уток.
C 2.3-2 43 72 Джини измеряет неравенство распределения доходов.
D 3.3-1 20 26 Газлайтинг заставляет сомневаться в собственном восприятии.
D 6.1-1 25 4 Assembly относится к мирным собраниям, association — к объединениям.
B 4.3-0 22 35 По слайду V-Dem 2024 рост наблюдался в Латинской Америке и Карибском регионе.
B 3.4-3 48 52 Claims-makers добиваются признания проблемы.
B 12.3-4 14 47 Андерсон объясняет формирование наций.
B 11.4-0 10 50 Sociolismo — кубинская практика обмена услугами через связи.
A? 9.4-5 2 3 Привязка Tangentopoli к стране не найдена в конспектах. Рабочая гипотеза не входит в подтверждённый балл.
B 6.3-4 25 17 Отличительный признак — инициатива снизу.
A 3.3-3 47 87 Бандура показал усвоение поведения через наблюдение.
C 5.1-0 24 5 Эти критерии описывают выборы.
C 5.1-5 24 9 Военное положение не входит в перечень либеральных институтов.
A 9.4-0 59 52 Родственная связь указывает на непотизм.
F 4.3-0 22 35 Повтор №29. В оригинале Латинская Америка обозначена F.
B 9.4-4 59 59 За деньги продают доступ к политику через посредника.""".splitlines()
pdf='\n'.join(S['2'][1])
parts=re.split(r'(?m)^\s*\d+\.\s+',pdf)[1:]
assert len(parts)==len(zero)==40
notes=read('zero_notes.txt').splitlines()
for i,(s,key) in enumerate(zip(parts,zero),1):
 a,c,k,p,r=key.split(' ',4);labels=re.findall(r'(?m)^([A-H])\. ',s)
 s,*o=[' '.join(x.split()).replace('multi- party','multi-party').replace('post- communist','post-communist') for x in re.split(r'(?m)^[A-H]\. ',s)]
 assert 3<=len(o)<=4
 q='z'+str(i);Z.append(q)
 reasons=notes[i-1].split('|')
 assert len(reasons)==len(o) and reasons.index('+')==labels.index(a[0])
 add(q,c,s,[[x,r if y=='+' else y] for x,y in zip(o,reasons)],labels.index(a[0]),'Original',k,int(p),labels=labels,uncertain='?' in a)
if Path('extra.txt').exists():
 for i,line in enumerate(read('extra.txt').splitlines()):
  h,s,*o=line.split('|');c,k,p=h.split();opts=[x.split('~') for x in o];x=opts[0];random.shuffle(opts)
  add('e'+str(i),c,s,opts,opts.index(x),'Exam',k,int(p))
for line in read("lessons.txt").splitlines():
 head,brief,detail=line.split('|')
 l,refs=head.split()
 L[l].update(brief=brief,detail=detail,refs=[[x.split(':')[0],int(x.split(':')[1])] for x in refs.split(',')])
 assert all(S[k][1][p-1] for k,p in L[l]['refs'])
assert all('brief' in v for v in L.values())
translations=[s for line in read('ru.txt').splitlines() for s in line.split('|')]+read('ru_zero.txt').splitlines()+read('ru_extra.txt').splitlines()
assert len(translations)==len(Q)
Path('translations.json').write_text(json.dumps(dict(zip(Q,translations)),ensure_ascii=False),encoding='utf8')
if Path('translations.json').exists():
 for q,t in json.loads(read('translations.json')).items():
  if q in Q:Q[q]['ru']=t.replace('?..','?')
for q,m in Q.items():
 assert m['ru'].strip() and m['c'] in C and 2<=len(m['o'])<=4
 if m['c']=='2.3-2' and q.startswith('2.3'):m['p']=37
 if m['c']=='2.3-1' and q.startswith('2.3'):m['p']=36
B=[q for q in Q if q not in Z]
assert len(set(Q[q]['s'].lower() for q in B))==len(B)
assert all(sum(Q[q]['c']==c for q in B)>=2 for c in C)
pairs=[]
for i,q in enumerate(B):
 a=Q[q]['s'].lower().split()
 for u in B[:i]:
  b=Q[u]['s'].lower().split()
  if len(set(a)&set(b))>.6*max(len(a),len(b)) and difflib.SequenceMatcher(None,a,b).ratio()>.72:pairs.append([q,u])
print('similar',pairs,'keys',collections.Counter(Q[q]['x'] for q in B))
for f in Path('extracted').glob('*.audio.txt'):
 S[f.name.split('.audio')[0]]=[f.name,read(f).splitlines()]
import collections
def grams(t):
 w=re.findall('[a-z]+',t.lower());return [tuple(w[j:j+4]) for j in range(len(w)-3)]
report=['# Аудио · локальная ASR Whisper tiny.en','','Доля четырёхсловных фрагментов распознанной речи, найденных в соответствующем письменном конспекте. Метрика чувствительна к погрешностям ASR. Совпадение не доказывает идентичность.','','Лекция | Совпадение | Слов ASR','---|---:|---:']
for l,v in L.items():
 if l not in S:continue
 a=' '.join(S[l][1]);b=' '.join(S[v['k']][1]);g=grams(a);t=set(grams(b))
 report.append(f"{l} | "+(str(round(100*sum(x in t for x in g)/max(1,len(g))))+'%' if l!='5.1' else 'DOCX пуст')+f' | {len(a.split())}')
Path('AUDIO.md').write_text('\n'.join(report),encoding='utf8')
from alternatives import refine
refine(C,Q)
from photo_bank import add_photos
add_photos(Q,C)
from lecture_keys import review
review(Q,S)
Path('public').mkdir(exist_ok=True)
Path('public/course.json').write_text(json.dumps(dict(L=L,C=C,Q=Q,Z=Z,S=S,meta=json.loads(read('subject.json')),subject=json.loads(read('subject.json'))['name'],date=json.loads(read('subject.json'))['date']),ensure_ascii=False),encoding='utf8')
Path('CONTENT_PROGRESS.md').write_text('# SocioPrep\n\nЛекция | Вопросы | Карточки | Проверка\n---|---:|---:|---\n'+''.join(f"{l} {v['t']} | {sum(Q[q]['c'] in v['c'] for q in B)} | {len(v['c'])} | структура и ссылки"+(' · слайды + ASR' if l=='5.1' else ' · частично' if l=='15.1' else '')+'\n' for l,v in L.items())+f'\nВсего {len(L)} раздела, {len(B)} вопросов, {len(C)} карточек. Отдельно 40 из PDF. Ключ неофициальный. Без прямого подтверждения '+', '.join(q[1:] for q in Z if Q[q]['uncertain'])+'.\nАудио ASR: '+', '.join(k for k in S if '.' in k)+'.\n',encoding='utf8')
