"""Recette des parcours annuaire, suivis et préférences par commerce."""
import os
import re

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("BUUURT_URL", "http://127.0.0.1:8766/revue")

with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"), args=["--no-sandbox"]
    )
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page.set_default_timeout(6500)
    js_errors = []
    page.on("pageerror", lambda e: js_errors.append(str(e)))
    page.goto(f"{BASE}/hab-suivi-002.html?lang=en&qr-context=hardware", wait_until="domcontentloaded")
    expect(page.locator("html")).to_have_attribute("lang", "en")
    rows = page.locator("#shops .shop")
    expect(rows).to_have_count(8)
    for index in range(rows.count()):
        row = rows.nth(index)
        text = row.locator(".info a").inner_text()
        expect(row.locator(".shop-link")).to_have_attribute("href", re.compile(r"shop=.+&lang=en&qr-context=hardware"))
        row.locator(".shop-link").tap()
        expect(page.locator(".identity h1")).to_have_text(text)
        expect(page.locator("html")).to_have_attribute("lang", "en")
        assert page.evaluate("document.documentElement.scrollWidth") == 390
        if text == "Bloemenhuis":
            expect(page.locator(".cover,#shop-gallery,#shop-posts")).to_have_count(3)
            for section in page.locator(".cover,#shop-gallery,#shop-posts").all():
                expect(section).to_be_hidden()
        page.go_back(wait_until="domcontentloaded")
        expect(rows).to_have_count(8)
    page.locator("#language").select_option("nl")
    page.get_by_role("link", name="Bakery De Pijp", exact=True).tap()
    expect(page.locator("html")).to_have_attribute("lang", "nl")
    expect(page.locator(".identity h1")).to_have_text("Bakery De Pijp")
    print("Annuaire : les huit liens de fiche ont ouvert la bonne identité. NL/EN, contexte de scan et largeur vérifiés.")

    page.goto(f"{BASE}/hab-vit-001.html?lang=en&qr-context=hardware", wait_until="domcontentloaded")
    card = page.locator('#feed [data-post-id="0"]')
    card.locator("[data-expand-post]").tap()
    card.locator(".follow-shop").tap()
    expect(page.locator(".buuurt-account-dialog")).to_be_visible()
    page.locator(".buuurt-account-dialog button[value=login]").tap()
    hardware = page.locator('#shops [data-follow="hardware"]')
    expect(hardware).to_contain_text("Following")
    page.locator('#shops .shop:has([data-follow="hardware"]) .info a').tap()
    expect(page.locator(".identity h1")).to_have_text("Doe-het-zelf")
    page.locator('.profile-actions [data-bell="hardware"]').tap()
    page.locator("#alert-enabled").check()
    page.locator('[name=alert-frequency][value=weekly]').check()
    page.locator("#alert-day").select_option("2")
    page.locator("#alert-save").tap()
    expect(page.locator('.profile-actions [data-bell="hardware"]')).to_have_attribute("aria-pressed", "true")
    page.reload(wait_until="domcontentloaded")
    page.locator('.profile-actions [data-bell="hardware"]').tap()
    expect(page.locator('[name=alert-frequency][value=weekly]')).to_be_checked()
    expect(page.locator("#alert-day")).to_have_value("2")
    page.locator("#alert-cancel").tap()
    page.locator("#back").tap()
    expect(page.locator("#scanned-shop")).to_contain_text("Doe-het-zelf")
    page.goto(f"{BASE}/hab-suivi-003.html?lang=en", wait_until="domcontentloaded")
    followed = page.locator('#shops [data-follow="hardware"]')
    expect(followed).to_be_visible()
    expect(page.locator('#shops [data-bell="hardware"]')).to_have_class(re.compile(r"\bon\b"))
    followed.tap()
    expect(followed).to_have_count(0)
    page.reload(wait_until="domcontentloaded")
    expect(followed).to_have_count(0)
    page.goto(f"{BASE}/hab-suivi-002.html?lang=en", wait_until="domcontentloaded")
    page.locator('#shops [data-follow="bakery"]').tap()
    page.goto(f"{BASE}/hab-suivi-003.html?lang=en", wait_until="domcontentloaded")
    page.get_by_role("link", name="Bakery De Pijp", exact=True).tap()
    expect(page.locator(".identity h1")).to_have_text("Bakery De Pijp")
    assert not js_errors, js_errors
    print("Suivi explicite après connexion de démonstration, fréquence hebdomadaire et désabonnement persistants. Aucune erreur JavaScript.")
    browser.close()
