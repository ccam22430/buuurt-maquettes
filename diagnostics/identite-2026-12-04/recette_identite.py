"""Recette Chromium de la signature graphique et captures de référence."""
from pathlib import Path
import json
import os

from PIL import Image
from playwright.sync_api import expect, sync_playwright

OUT = Path(os.environ.get("BUUURT_PROOFS", Path(__file__).parent))
BASE = os.environ.get("BUUURT_URL", "http://127.0.0.1:8769/buuurt-maquettes")
AXE = os.environ.get("AXE_SCRIPT")
BEFORE = [json.loads(line) for line in Path(__file__).with_name("avant-fil.jsonl").read_text().splitlines()]


def read_feed(page):
    return page.evaluate("""() => ({
      width: document.documentElement.scrollWidth,
      headers: [...document.querySelectorAll('main>header,.area')].map(e=>e.getBoundingClientRect().height),
      heights: [...document.querySelectorAll('#feed .review-post')].map(e=>e.getBoundingClientRect().height),
      photos: [...document.querySelectorAll('#feed .review-photo')].map(e=>[e.offsetWidth,e.offsetHeight]),
      visible: [...document.querySelectorAll('#feed .review-post')].filter(e=>e.getBoundingClientRect().bottom<=innerHeight).length
    })""")


def palette_contrast(page, theme):
    ratios = page.evaluate("""() => {
      const probe = document.createElement('span');
      document.body.append(probe);
      const canvas = document.createElement('canvas').getContext('2d');
      function infer(token) {
        probe.style.color = 'var(' + token + ')';
        canvas.fillStyle = getComputedStyle(probe).color;
        canvas.fillRect(0,0,1,1);
        const channels = [...canvas.getImageData(0,0,1,1).data].slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
        return channels[0]*.2126 + channels[1]*.7152 + channels[2]*.0722;
      }
      const bg = infer('--review-bg');
      const tokens=['--review-text','--review-muted','--review-accent','--review-event','--review-discovery','--review-game','--review-control-line'];
      const results=Object.fromEntries(tokens.map(token=>{
        const fg=infer(token); return [token, (Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05)];
      }));
      probe.remove();
      return results;
    }""")
    assert all(value >= (3 if key == "--review-control-line" else 4.5) for key,value in ratios.items()), ratios
    print(json.dumps({"theme":theme,"contrast":{key:round(value,2) for key,value in ratios.items()}}))


def axe(page, screen, theme):
    if not AXE:
        return
    page.add_script_tag(path=AXE)
    issues = page.evaluate("""async () => {
      const result=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
      return result.violations.map(issue=>({rule:issue.id, nodes:issue.nodes.map(node=>({target:node.target,summary:node.failureSummary}))}));
    }""")
    print(json.dumps({"axe":screen,"theme":theme,"violations":issues},ensure_ascii=False))


def attach_errors(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 and r.url.startswith(BASE) else None)
    return errors


def width_tests(browser):
    for expected in BEFORE:
        width, height = expected["viewport"]
        context = browser.new_context(viewport={"width":width,"height":height})
        page = context.new_page()
        errors = attach_errors(page)
        page.goto(f"{BASE}/revue/hab-vit-001.html?lang=nl&qr-context=hardware",wait_until="domcontentloaded")
        light=read_feed(page)
        assert light == {key:value for key,value in expected.items() if key!="viewport"}, (light,expected)
        assert page.locator(".area.buuurt-signature").evaluate("(area)=>getComputedStyle(area).backgroundSize") == "100% 2px"
        for kind in ("offer","event","discovery"):
            expect(page.locator(f"#feed .buuurt-kind-{kind}").first).to_be_visible()
        assert all(box["height"]>=44 and box["width"]>=24 for box in (
            target.bounding_box() for target in page.locator("#feed [data-heart],#feed [data-expand-post],.review-filters select").all()
        ))
        page.locator("#rf-sort").select_option("recent")
        page.locator("#rf-type").select_option("1")
        page.locator("#feed [data-expand-post]").first.click()
        page.locator("[data-review-theme]").click()
        expect(page.locator("html")).to_have_attribute("data-refonte-dark","")
        expect(page.locator("#rf-sort")).to_have_value("recent")
        expect(page.locator("#rf-type")).to_have_value("1")
        expect(page.locator("#feed [data-expand-post]").first).to_have_attribute("aria-expanded","true")
        assert page.evaluate("document.documentElement.scrollWidth")==width
        page.reload(wait_until="domcontentloaded")
        expect(page.locator("html")).to_have_attribute("data-refonte-dark","")
        expect(page.locator("#feed [data-expand-post]").first).to_have_attribute("aria-expanded","true")
        assert not errors, errors
        print(json.dumps({"viewport":[width,height],"density_unchanged":True,"dark_state_persisted":True}))
        context.close()


def capture(browser, screen, query):
    context=browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,ignore_https_errors=True)
    page=context.new_page()
    errors=attach_errors(page)
    page.goto(f"{BASE}/{query}",wait_until="domcontentloaded")
    page.evaluate("document.fonts.ready")
    if screen.startswith("qr-"):
        expect(page.locator(".review-dialog[open] [data-post-id]")).to_have_count(3)
    if screen == "qr-jeu":
        expect(page.locator(".review-game [data-game-action]")).to_be_visible()
    if screen == "fiche-commerce":
        expect(page.locator(".identity h1")).to_have_text("Doe-het-zelf")
    if screen == "tableau-de-bord":
        expect(page.frame_locator("#preview").locator(".section h2").first).to_be_visible()
    for theme in ("light","dark"):
        if theme=="dark":
            if screen=="tableau-de-bord":
                page.locator("#preview").evaluate("(frame)=>frame.removeAttribute('style')")
            if screen.startswith("qr-"):
                page.locator("#close").tap()
                page.locator("[data-review-theme]").tap()
                page.locator("#all-store").tap()
            else:
                page.locator("[data-review-theme]:visible").first.tap()
            expect(page.locator("html")).to_have_attribute("data-refonte-dark","")
        if screen=="tableau-de-bord":
            frame=page.locator("#preview")
            if theme=="dark":
                expect(page.frame_locator("#preview").locator("html")).to_have_attribute("data-refonte-dark","")
            frame.evaluate("""frame=>Object.assign(frame.style,{
                position:'fixed',inset:'0',width:'100vw',height:'100dvh',
                margin:'0',border:'0',borderRadius:'0',zIndex:'10000'
            })""")
        if screen=="fil":
            palette_contrast(page,theme)
        page.screenshot(path=OUT/f"{screen}-{theme}.png",animations="disabled")
        if screen!="tableau-de-bord":
            axe(page,screen,theme)
    if screen=="tableau-de-bord":
        page.frame_locator("#preview").locator('a[data-screen-link="MER-004"]').tap()
        expect(page.locator("#screenCodes")).to_contain_text("MER-004")
        print(json.dumps({"dashboardLink":"MER-004","verified":True}))
    assert not errors,errors
    context.close()


def compare(stem):
    with Image.open(OUT/f"{stem}-light.png") as light, Image.open(OUT/f"{stem}-dark.png") as dark:
        assert light.size == dark.size == (390,844)
        composite=Image.new("RGB",(792,844),"#807581")
        composite.paste(light,(0,0))
        composite.paste(dark,(402,0))
        composite.save(OUT/f"comparatif-{stem}.png")


OUT.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),args=["--no-sandbox"])
    width_tests(browser)
    for screen, query in (
        ("fil","revue/hab-vit-001.html?lang=nl&qr-context=hardware"),
        ("qr-normal","revue/hab-vit-001.html?lang=nl&scan=hardware"),
        ("qr-jeu","revue/hab-vit-001.html?lang=nl&scan=hardware&game=active"),
        ("fiche-commerce","revue/hab-fiche-001.html?lang=nl&shop=hardware&qr-context=hardware"),
        ("tableau-de-bord","BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html?lang=nl#MER-003"),
    ):
        capture(browser,screen,query)
    browser.close()

for name in ("fil","qr-normal"):
    compare(name)
print(json.dumps({"capturedBrowserPngs":10,"sideBySidePngs":2}))
