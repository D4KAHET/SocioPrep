from pathlib import Path
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as api:
 b=api.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport={'width':390,'height':844})
 errors=[];dialogs=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 def accept(d):
  dialogs.append(d.message);d.accept()
 p.on('dialog',accept)
 p.set_default_timeout(3000)
 p.context.set_offline(True)
 p.goto(Path('SocioPrep.html').resolve().as_uri())
 def c(a):
  p.locator('[data-do="'+a+'"]').first.evaluate('e=>e.click()')
 def data():return p.evaluate('JSON.parse(localStorage[Object.keys(localStorage)[0]])')
 try:
  p.wait_for_selector('header')
  c('go 2');c('week 2');c('learn 2.3');p.locator('#lorenz').fill('0');assert '1.00' in p.locator('#lab').inner_text()
  c('level Quick');c('level Deep');c('toggle marks 2.3-0');c('toggle read 2.3-0')
  c('go 1');c('toggle todo 2.10');c('start Diagnostic');c('unknown');c('next');c('finish')
  c('go 7');c('redo');c('pick 0');c('guess');c('check');c('next')
  c('go 3');p.locator('#reverse').check();c('allcards');c('flip');c('grade 0')
  for s in ['Survival','Blitz','Matching','Who_Am_I','Battle_of_Terms','Mastery','Daily_Challenge','Confidence','Practice']:
   c('go 4');c('start '+s)
   if s=='Matching':
    item=p.locator('[data-do^="left "]').first.get_attribute('data-do');c(item);c(item.replace('left','right'));assert p.locator('.option').count()==8;continue
   if s=='Confidence':c('conf Высокая')
   c('unknown')
   if data()['run']:c('finish')
  for s in ['Random_Exam','Hard_Exam','Weakness_Exam','Official_Simulation']:
   c('go 5');c('start '+s)
   assert len(set(data()['run']['ids']))==40
   assert not p.locator('details').count()
   c('flag');c('pick 1');c('jump 3');c('clear');c('finish')
  c('go 6');c('start Zero_Practice');c('pick 3');c('check');assert 'Верно' in p.locator('.explain').inner_text();c('next');c('unknown');c('finish')
  c('go 8');p.locator('#search').fill('caste');p.locator('#kind').select_option('Сравнения');c('minutes 15');c('flip');c('grade 2')
  c('go 9');c('range');p.locator('#series').select_option('Освоено');c('theme')
  c('go 10')
  with p.expect_download() as download:c('export')
  path=download.value.path()
  assert json.loads(path.read_text(encoding='utf8'))['h']
  p.locator('#import').set_input_files({'name':'progress.json','mimeType':'application/json','buffer':path.read_bytes()})
  p.wait_for_timeout(300)
  assert 'Заменить текущий прогресс' in dialogs[-1]
  print('portable + modes + import/export ok')
 finally:print('errors',errors[:6],dialogs[-2:])
 assert not errors

