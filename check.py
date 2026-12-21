from playwright.sync_api import sync_playwright
import json
D=json.load(open('dist/course.json',encoding='utf8'))
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
import threading
server=ThreadingHTTPServer(('127.0.0.1',8766),partial(SimpleHTTPRequestHandler,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as api:
 b=api.chromium.launch(channel='chrome',headless=True)
 page=b.new_page(viewport={'width':1366,'height':930})
 page.set_default_timeout(9000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 page.on('dialog',lambda d:d.accept())
 page.goto('http://127.0.0.1:8766/')
 def click(s):page.locator('[data-do="'+s+'"]').first.evaluate('e=>e.click()')
 def data():return page.evaluate('JSON.parse(localStorage[Object.keys(localStorage)[0]])')
 try:
  page.wait_for_selector('nav');page.screenshot(path='desktop.png')
  for i in range(11):
   click('go '+str(i));assert page.locator('.content').inner_text()
  click('go 2');click('week 2');click('learn 2.1');click('level Deep');click('toggle read 2.1-0');click('drill 2.1')
  for j in range(6):
   r=data()['run'];q=r['ids'][j];click('pick '+str(r['orders'][q].index(D['Q'][q]['x'])));click('check');click('next')
  assert data()['exams'][-1]['score']==6
  click('go 5');click('start Official_Simulation');click('pick 1');page.reload();page.wait_for_selector('nav');click('resume')
  assert page.locator('.option.active').count()==1
  page.wait_for_timeout(1150);assert page.locator('#timer').inner_text().startswith('89:')
  for j in range(40):
   r=data()['run'];q=r['ids'][j];click('pick '+str(r['orders'][q].index(D['Q'][q]['x'])))
   if j!=39:click('jump '+str(j+1))
  click('finish');assert data()['exams'][-1]['score']==40
  click('go 6');click('start Original_Exam');click('jump 38');assert page.locator('.option b').all_inner_texts()==list('EFGH')
  page.evaluate("let k=Object.keys(localStorage)[0],x=JSON.parse(localStorage[k]);x.run.end=Date.now()-1;localStorage[k]=JSON.stringify(x)")
  page.reload();page.wait_for_selector('strong');assert not data()['run']
  click('go 3');click('allcards');click('flip');click('grade 1')
  click('go 4');click('start Matching');assert page.locator('.option').count()==10
  click('go 0');page.set_viewport_size({'width':390,'height':844});page.screenshot(path='mobile.png')
  for i in range(11):
   click('menu');click('go '+str(i));assert page.evaluate('document.body.scrollWidth')==390,i
  page.evaluate('navigator.serviceWorker.ready.then(()=>true)')
  page.context.set_offline(True);page.reload();page.wait_for_selector('header');print('offline ok')
 finally:print('errors',errors[:5])
 assert not errors



