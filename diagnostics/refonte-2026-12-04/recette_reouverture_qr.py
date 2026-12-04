"""Recette de la réouverture depuis le fil, en Chromium mobile émulé."""
import json
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("BUUURT_URL", "http://127.0.0.1:8767/revue")
PROOFS = Path(__file__).resolve().parent
LABELS = {
    "nl": ("Bekijk winkel", "Stap voltooid"),
    "en": ("View shop", "Step completed"),
    "fr": ("Voir le commerce", "Étape accomplie"),
}


def scans(page):
    return page.evaluate("JSON.parse(sessionStorage.getItem('buuurt-review-scans')||'{\"count\":0}').count")


def ads(page):
    return page.evaluate("Number(sessionStorage.getItem('buuurt-review-ad-views')||'0')")


def order(dialog):
    return dialog.locator(".review-post").evaluate_all("(cards)=>cards.map(card=>Number(card.dataset.postId))")


def mobile(browser):
    context = browser.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page = context.new_page()
    page.set_default_timeout(6500)
    return page


def test_reopen(browser, locale):
    page=mobile(browser)
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.add_init_script("""
        localStorage.setItem("buuurt-review-inventories", JSON.stringify({limit:3,qr:true}));
        localStorage.setItem("buuurt-refonte-order", JSON.stringify({hardware:[2,0,1]}));
    """)
    label, completed=LABELS[locale]
    page.goto(f"{BASE}/hab-vit-001.html?lang={locale}&scan=hardware&game=active",wait_until="domcontentloaded")
    dialog=page.locator(".review-dialog[open]")
    expect(dialog.locator("#dialog-title")).to_have_text("Doe-het-zelf")
    assert order(dialog)==[2,0,1]
    assert scans(page)==1
    assert "scan=" not in page.url and "qr-context=hardware" in page.url
    expect(dialog.locator(".review-ads a")).to_have_count(2)
    authorized=dialog.locator(".review-ads a").evaluate_all("(links)=>links.map(link=>link.href)")
    pressure=ads(page)
    dialog.locator("[data-game-action]").tap()
    expect(dialog.locator(".review-game [role=status]")).to_contain_text(completed)
    dialog.locator("#rf-return").tap()

    button=page.get_by_role("button",name=label,exact=True)
    expect(button).to_be_visible()
    page.locator("#rf-activity").select_option("home")
    page.locator("#rf-sort").select_option("recent")
    for details in page.locator("#feed [data-expand-post]").all():
        details.tap()
    page.evaluate("window.scrollTo(0,200)")
    scroll_y=page.evaluate("window.scrollY")
    assert scroll_y>0
    button.evaluate("(button)=>button.focus({preventScroll:true})")
    page.keyboard.press("Enter")
    expect(dialog.locator("#dialog-title")).to_have_text("Doe-het-zelf")
    expect(dialog.locator(".review-game [role=status]")).to_contain_text(completed)
    assert order(dialog)==[2,0,1]
    assert dialog.locator(".review-ads a").evaluate_all("(links)=>links.map(link=>link.href)")==authorized
    assert scans(page)==1 and ads(page)==pressure
    dialog.locator("#rf-return").tap()
    assert abs(page.evaluate("window.scrollY")-scroll_y)<2
    expect(page.locator("#rf-sort")).to_have_value("recent")
    expect(page.locator("#rf-activity")).to_have_value("home")
    expect(page.locator("#feed [aria-expanded=true]")).to_have_count(3)

    page.reload(wait_until="domcontentloaded")
    expect(dialog).to_have_count(0)
    assert scans(page)==1
    button.tap()
    expect(dialog.locator(".review-ads a")).to_have_count(2)
    expect(dialog.locator(".review-game [role=status]")).to_contain_text(completed)
    if locale=="nl":
        page.screenshot(path=PROOFS/"qr-rouvert-nl-390.png",animations="disabled")
    dialog.locator(".review-popup-actions a").tap()
    expect(page.locator(".identity h1")).to_have_text("Doe-het-zelf")
    page.locator("#back").tap()
    expect(button).to_be_visible()
    expect(page.locator("#rf-activity")).to_have_value("home")
    button.tap()
    expect(dialog.locator(".review-game [role=status]")).to_contain_text(completed)
    expect(dialog.locator(".review-ads a")).to_have_count(2)
    assert scans(page)==1 and ads(page)==pressure
    assert page.evaluate("document.documentElement.scrollWidth")==390
    dialog.locator("#rf-return").tap()
    page.evaluate("localStorage.setItem('buuurt-review-inventories','{\"limit\":3,\"qr\":false}')")
    button.tap()
    expect(dialog.locator(".review-ads")).to_have_count(0)
    assert scans(page)==1 and ads(page)==pressure
    assert not errors,errors
    print(json.dumps({"locale":locale,"explicitScans":1,"order":order(dialog),"ads":2,"game":"completed","restoredScroll":scroll_y,"pausedAdsHidden":True}))
    page.context.close()


def test_without_context(browser):
    page=mobile(browser)
    for query in ("", "?view=feed", "?view=nearby", "?scan=unknown", "?exemple=publication-gratuite"):
        page.goto(f"{BASE}/hab-vit-001.html{query}",wait_until="domcontentloaded")
        expect(page.locator("#all-store")).to_be_hidden()
        expect(page.locator(".review-dialog[open]")).to_have_count(0)
        assert scans(page)==0
    page.goto(f"{BASE}/hab-vit-001.html?scan=bakery",wait_until="domcontentloaded")
    expect(page.locator("#dialog-title")).to_have_text("Bakery De Pijp")
    assert scans(page)==1
    page.locator("#rf-return").tap()
    page.goto(f"{BASE}/hab-vit-001.html?scan=hardware&publications=none",wait_until="domcontentloaded")
    expect(page.locator("#dialog-title")).to_have_text("Doe-het-zelf")
    assert scans(page)==2
    expect(page.locator(".review-dialog[open] .review-post")).to_have_count(0)
    expect(page.locator(".review-dialog[open] .review-ads")).to_have_count(0)
    print(json.dumps({"entryWithoutScan":5,"newScanAfterPrevious":2,"shopWithoutPosts":True}))
    page.context.close()


if __name__=="__main__":
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM","/usr/bin/chromium"),args=["--no-sandbox"])
        for locale in LABELS:
            test_reopen(browser,locale)
        test_without_context(browser)
        browser.close()
