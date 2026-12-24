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
    for variant,first,count in [(1,1,40),(2,1,35),(4,11,30),(12,1,40),(11,10,2)]:
        click("go 11")
        panel=p.locator(".answer-list").nth([1,2,4,12,11].index(variant))
        panel.locator("summary").first.click()
        assert panel.locator("article").count()==count
        assert panel.locator("article").first.is_visible()
        panel.locator("article summary").first.click()
        assert panel.locator("article details p").first.is_visible()
        click("photos "+str(variant))
        r=state()["run"]
        assert r["ids"]==[f"p{variant}-{i}" for i in range(first,first+count)]
        q=r["ids"][0]
        click("pick "+str(D["Q"][q]["x"]))
        click("check")
        assert p.locator(".explain").count()
        p.reload()
        click("go 11")
        click("resume")
        assert state()["run"]["checked"][q]
    click("go 11")
    click("photos all mix")
    assert len(set(state()["run"]["ids"])) == 110
    assert not errors, errors
    print("Photo practice OK")

