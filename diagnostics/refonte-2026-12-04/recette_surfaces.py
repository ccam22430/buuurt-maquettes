"""Contrôle d'ouverture, largeur, thème, erreurs et liens de la revue."""
from pathlib import Path
from urllib.parse import urlparse
import json
import os

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("BUUURT_URL", "http://127.0.0.1:8765/buuurt-maquettes/revue")
ROOT = Path(__file__).resolve().parents[2]
SCREENS = (
    "com-001", "com-auth-001", "com-auth-002", "com-auth-003",
    "com-ins-001", "com-ins-002", "com-ins-003", "com-ins-004", "com-ins-005",
    "com-pub-001", "com-pub-002", "com-pub-003", "com-pub-apercu-001",
    "creer-offre-preview", "creer-evenement-preview", "creer-decouverte-preview", "creer-nouveaute-preview",
    "hab-suivi-001", "hab-suivi-002", "hab-suivi-003", "hab-notif-001",
)
results = []
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
        args=["--no-sandbox"],
    )
    context = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    for screen in SCREENS:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 and r.url.startswith(BASE) else None)
        query="?lang=nl" + ("&demo=1" if screen.startswith("com-ins-") else "")
        page.goto(f"{BASE}/{screen}.html{query}", wait_until="domcontentloaded")
        if page.locator(".review-dialog[open] #close").is_visible():
            page.locator("#close").tap()
        controls = page.locator("[data-review-theme]:visible")
        dark = False
        if controls.count():
            before = page.locator("html").get_attribute("data-refonte-dark")
            controls.first.tap(timeout=3000)
            dark = before != page.locator("html").get_attribute("data-refonte-dark")
            controls.first.tap(timeout=3000)
        broken = []
        for url in page.locator("a[href]:visible").evaluate_all("(links) => [...new Set(links.map(a => a.href))]"):
            parsed = urlparse(url)
            if not url.startswith(BASE.rsplit("/revue", 1)[0] + "/") or not parsed.path.endswith(".html"):
                continue
            relative = parsed.path.removeprefix(urlparse(BASE).path.rsplit("/revue", 1)[0]).lstrip("/")
            if not (ROOT / relative).is_file():
                broken.append(relative)
        report = {
            "screen": screen, "destination": urlparse(page.url).path.split("/")[-1],
            "overflow": page.evaluate("document.documentElement.scrollWidth - innerWidth"),
            "documentLanguage": page.locator("html").get_attribute("lang"),
            "themeToggled": dark, "brokenVisibleLinks": broken, "errors": errors,
        }
        results.append(report)
        print(json.dumps(report, ensure_ascii=False))
        page.close()
    library=context.new_page()
    problems=[]
    library.on("pageerror", lambda error: problems.append(str(error)))
    url=BASE.rsplit("/revue",1)[0]+"/BUUURT_Bibliotheque_Visuelle_20_Ecrans_Menu_NL.html"
    library.goto(url+"?lang=nl#HAB-CAI-001",wait_until="domcontentloaded")
    library.locator("#screenTitle").get_by_text("QR unique", exact=False).wait_for()
    library.frame_locator("#preview").locator(".review-dialog[open]").wait_for()
    assert library.locator("#nav button").count()==19
    assert library.locator("#nav").get_by_text("USR-POS-001",exact=False).count()==0
    assert not problems, problems
    print(json.dumps({"libraryQrAlias": True, "activePrototypes": 19}))
    flow=context.new_page()
    flow.set_default_timeout(5000)
    flow_errors=[]
    flow.on("pageerror", lambda error: flow_errors.append(str(error)))
    flow.goto(f"{BASE}/com-ins-001.html?lang=nl", wait_until="domcontentloaded")
    flow.evaluate("""
        sessionStorage.setItem("buuurt-registration-draft", JSON.stringify({
          state:{name:"Winkel Test", category:"diy", location:"shop", street:"Jan Evertsenstraat",
                 number:"10", postcode:"1057 AA", city:"Amsterdam"}
        }));
        sessionStorage.setItem("buuurt-registration-progress:v1", JSON.stringify({1:true, 2:true}));
    """)
    flow.goto(f"{BASE}/com-ins-003.html?lang=nl", wait_until="domcontentloaded")
    mon=flow.locator(".screen:visible .day-toggle[data-index='0']")
    mon.tap()
    editor=flow.locator("#nl-hours-day-0")
    editor.locator("[data-field=status]").select_option("open")
    editor.locator("[data-slot-field='0']").fill("09:00")
    editor.locator("[data-slot-field='1']").fill("17:00")
    editor.locator("[data-copy='1']").check()
    editor.locator("[data-action=save]").tap()
    expect(mon).to_have_attribute("aria-expanded","false")
    flow.reload(wait_until="domcontentloaded")
    flow.locator(".screen:visible .day-toggle[data-index='1']").tap()
    expect(flow.locator("#nl-hours-day-1 [data-slot-field='0']")).to_have_value("09:00")
    expect(flow.locator("#nl-hours-day-1 [data-slot-field='1']")).to_have_value("17:00")
    flow.goto(f"{BASE}/com-pub-003.html?lang=nl", wait_until="domcontentloaded")
    flow.locator(".screen:visible").get_by_role("button", name="Doorgaan", exact=False).tap()
    expect(flow.locator(".preview-step:visible").first).to_be_visible()
    flow.locator(".preview-step:visible").get_by_role("link", name="Doorgaan", exact=False).tap()
    publication=flow.locator(".screen:visible")
    expect(publication).to_have_count(1)
    publication.locator('[name=publication-nl][value=free]').check()
    publication.locator(".language-select").select_option("en")
    expect(publication.locator('[name=publication-en][value=free]')).to_be_checked()
    publication.locator(".choice-step .continue").tap()
    expect(publication.locator(".merchant-email-panel")).to_be_visible()
    flow.evaluate("merchantEmailReview.account('recette@example.test','google',true)")
    publication.locator(".choice-step .continue").tap()
    expect(publication.locator(".free-confirmation")).to_be_visible()
    assert not flow_errors, flow_errors
    print(json.dumps({"groupedHours": True, "photoToPreviewToPublication": True, "publicationLanguagePersistence": True, "publicationVerificationGate": True}))
    browser.close()
