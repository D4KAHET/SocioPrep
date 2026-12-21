from pathlib import Path
from playwright.sync_api import sync_playwright
import json
D=json.loads(Path("dist/course.json").read_text(encoding="utf8"))
with sync_playwright() as api:
    browser=api.chromium.launch(channel="chrome",headless=True)
    p=browser.new_page(viewport={"width":1366,"height":950})
    p.set_default_timeout(3500)
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.on("dialog",lambda d:d.accept())
    p.goto(Path("SocioPrep.html").resolve().as_uri())
    def click(cmd):p.locator('[data-do="'+cmd+'"]').first.evaluate("el=>el.click()")
    def state():return p.evaluate("JSON.parse(localStorage[Object.keys(localStorage)[0]])")
    def reload():
        p.reload()
        p.wait_for_selector("header")
    def answer(wrong=False):
        r=state()["run"]
        q=r["ids"][r["i"]]
        idx=r["orders"][q].index(D["Q"][q]["x"])
        click("pick "+str((idx+int(wrong))%len(r["orders"][q])))
        if not r["exam"]:
            click("check")
            click("next")
        elif r["i"]+1<len(r["ids"]):click("jump "+str(r["i"]+1))
        else:click("finish")
    p.wait_for_selector("header")
    click("go 1")
    p.locator("#hours").fill("5.5")
    p.locator("#hours").press("Tab")
    schedule=state()["schedule"]
    assert schedule["hours"]==5.5
    click("step 4.2 0")
    click("go 0")
    assert "4.2" in p.locator(".hero").inner_text()
    click("step 4.2 0")
    click("theory 4.2")
    click("flip");click("grade 1")
    click("flip");click("grade 2")
    before=state()["decks"]["4.2"]
    assert len(before)==5
    reload()
    assert "Карточки" in p.locator(".hero").inner_text()
    click("step 4.2 1")
    assert state()["decks"]["4.2"]==before
    for i in range(5):click("flip");click("grade 3")
    click("step 4.2 2")
    answer(True)
    reload()
    assert "4.2" in p.locator(".hero").inner_text()
    p.locator(".hero button").click()
    assert state()["run"]["i"]==1
    for i in range(5):answer()
    assert len(state()["corrections"]["4.2"])==1
    click("step 4.2 3")
    answer()
    click("step 4.2 4")
    for i in range(6):answer()
    assert all("4.2"+str(i) in state()["todo"] for i in range(5))
    reload()
    assert "2.1" in p.locator(".hero").inner_text()
    click("go 1")
    assert state()["schedule"]==schedule
    p.screenshot(path=".work/plan.png")
    click("step 2.1 0");click("theory 2.1")
    for i in range(6):click("flip");click("grade 2")
    click("step 2.1 2")
    for i in range(6):answer()
    assert "2.13" in state()["todo"]
    click("go 0")
    assert "Контроль" in p.locator(".hero").inner_text()
    p.set_viewport_size({"width":390,"height":844})
    for i in [0,1]:
        click("go "+str(i))
        assert p.evaluate("document.body.scrollWidth")==390
    assert not errors,errors
    print("Plan stable, lesson 4.2 completed, lesson 2.1 no errors, mobile OK")
    p.evaluate("""() => {
      let k=Object.keys(localStorage)[0], x=JSON.parse(localStorage[k])
      delete x.schedule;delete x.activeLesson;delete x.decks;
      x.last='2.1';x.todo=['2.10'];x.exams=[];x.grades=[{c:'2.1-0',b:'3'}]
      localStorage.setItem(k,JSON.stringify(x))
    }""")
    reload()
    assert state()['hours']==5.5 and len(state()['decks']['2.1'])==5
    assert "Карточки" in p.locator('.hero').inner_text()
    print("old storage migrated")
