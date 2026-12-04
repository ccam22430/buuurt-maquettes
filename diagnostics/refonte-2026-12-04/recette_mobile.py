"""Recette Chromium en émulation tactile. Lancer avec python et Playwright."""
from pathlib import Path
import os
import re

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("BUUURT_URL", "http://127.0.0.1:8765/buuurt-maquettes/revue")
PROOFS = Path(__file__).parent


def assert_fit(page, width=390):
    assert page.evaluate("document.documentElement.scrollWidth") == width


def mobile(browser):
    context = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, ignore_https_errors=True)
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 and r.url.startswith(BASE) else None)
    return page, errors


def feed(browser):
    page, errors = mobile(browser)
    page.goto(f"{BASE}/hab-vit-001.html?scan=hardware", wait_until="domcontentloaded")
    expect(page.locator("html")).to_have_attribute("lang", "nl")
    page.locator("#close").tap()
    cards = page.locator("#feed .review-post")
    fully_visible = sum(card.bounding_box()["y"] + card.bounding_box()["height"] <= 844 for card in cards.all())
    assert 3 <= fully_visible <= 4, fully_visible
    assert_fit(page)
    page.screenshot(path=PROOFS / "fil-clair-nl-390.png", animations="disabled")
    page.locator("[data-review-theme]").tap()
    expect(page.locator("html")).to_have_attribute("data-refonte-dark", "")
    page.screenshot(path=PROOFS / "fil-sombre-nl-390.png", animations="disabled")
    expect(page.locator("#rf-activity option")).to_have_count(11)
    assert cards.evaluate_all("(cards) => cards.map(c => +c.dataset.postId)")[:3] == [0, 1, 2]
    page.locator("#rf-sort").select_option("recent")
    assert cards.evaluate_all("(cards) => cards.map(c => +c.dataset.postId)")[3:] == [4, 5, 3]
    page.locator("#rf-type").select_option("1")
    expect(cards).to_have_count(2)
    page.locator("#rf-activity").select_option("mobility")
    expect(cards).to_have_count(1)
    card = cards.first
    card.locator("[data-expand-post]").tap()
    expect(card.locator(".review-inline")).to_be_visible()
    page.locator("#lang").select_option("en")
    expect(page.locator("html")).to_have_attribute("lang", "en")
    expect(page.locator("html")).to_have_attribute("data-refonte-dark", "")
    expect(page.locator("#rf-sort")).to_have_value("recent")
    expect(page.locator("#rf-type")).to_have_value("1")
    expect(page.locator("#rf-activity")).to_have_value("mobility")
    expect(card.locator(".review-inline")).to_be_visible()
    card.locator("h3 a").tap()
    expect(page.locator("#post-detail h1")).to_be_visible()
    page.locator("#post-detail .detail-back").tap()
    expect(card.locator(".review-inline")).to_be_visible()
    card.locator("[data-expand-post]").tap()
    expect(card.locator(".review-inline")).to_be_hidden()
    heart = card.locator("[data-heart]")
    heart.tap()
    expect(page.locator(".buuurt-account-dialog")).to_be_visible()
    page.locator(".buuurt-account-dialog button[value=cancel]").tap()
    expect(heart).to_have_attribute("aria-pressed", "false")
    heart.tap()
    page.locator(".buuurt-account-dialog button[value=login]").tap()
    expect(heart).to_have_attribute("aria-pressed", "true")
    page.reload(wait_until="domcontentloaded")
    expect(heart).to_have_attribute("aria-pressed", "true")
    assert_fit(page)
    assert not errors, errors
    print(f"HAB-VIT-001 : {fully_visible} cartes intégrales. NL/EN, thèmes, filtres, tri, détails, compte et favoris OK.")
    page.context.close()


def ordering_and_scan(browser):
    page, errors = mobile(browser)
    page.goto(f"{BASE}/com-ordre-annonces.html?lang=fr", wait_until="domcontentloaded")
    rows = page.locator(".review-order li")
    expect(rows).to_have_count(3)
    page.locator("#unique-qr summary").tap()
    expect(page.locator(".review-qr-image img")).to_be_visible()
    expect(page.locator("#scan-url")).to_have_attribute("href", re.compile(r"hab-vit-001\.html\?scan=hardware$"))
    page.locator("#unique-qr summary").tap()
    start = rows.first.locator("[data-handle]").bounding_box()
    end = rows.last.bounding_box()
    x = int(start["x"] + start["width"] / 2)
    y = int(start["y"] + start["height"] / 2)
    target_y = int(end["y"] + end["height"] - 4)
    cdp = page.context.new_cdp_session(page)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": y}]})
    expect(rows.first).to_have_class("dragging")
    for step in range(1, 10):
        next_y = y + (target_y - y) * step / 9
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": next_y}]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    expect(page.locator("#status")).to_have_text("Ordre enregistré")
    assert rows.evaluate_all("(rows) => rows.map(row => +row.dataset.id)") == [1, 2, 0]
    page.reload(wait_until="domcontentloaded")
    assert rows.evaluate_all("(rows) => rows.map(row => +row.dataset.id)") == [1, 2, 0]
    page.locator("#open-qr").tap()
    qr = page.locator(".review-dialog[open]")
    expect(qr).to_be_visible()
    assert qr.locator(".review-post").evaluate_all("(cards) => cards.map(c => +c.dataset.postId)") == [1, 2, 0]
    expect(qr.locator(".review-ads")).to_have_count(0)
    expect(qr.locator(".review-game")).to_have_count(0)
    qr.locator("#rf-return").tap()
    assert page.locator("#feed .review-post").evaluate_all("(cards) => cards.map(c => +c.dataset.postId)")[:3] == [0, 1, 2]
    page.goto(f"{BASE}/hab-vit-001.html?lang=en&scan=hardware&game=active", wait_until="domcontentloaded")
    expect(qr.locator(".review-game")).to_be_visible()
    qr.locator("[data-game-action]").tap()
    expect(qr.locator(".review-game [role=status]")).to_contain_text("Step completed")
    for scenario in ("non-participating", "ended"):
        page.goto(f"{BASE}/hab-vit-001.html?scan=hardware&game={scenario}&publications=none", wait_until="domcontentloaded")
        expect(qr).to_be_visible()
        expect(qr.locator(".review-game,.review-post,.review-ads")).to_have_count(0)
        expect(qr.locator(".review-popup-actions a")).to_be_visible()
    page.goto(f"{BASE}/admin-inventaires-annonces.html", wait_until="domcontentloaded")
    page.locator("[name=qr]").check()
    page.locator("[name=limit]").fill("3")
    page.locator("form button").tap()
    expect(page.locator("[role=status]")).to_contain_text("enregistrée")
    page.goto(f"{BASE}/hab-vit-001.html?lang=nl&scan=hardware", wait_until="domcontentloaded")
    expect(qr.locator(".review-ads a")).to_have_count(2)
    expect(qr.locator(".review-ads .review-sponsored").first).to_have_text("Gesponsord")
    page.screenshot(path=PROOFS / "qr-sponsor-nl-390.png", animations="disabled")
    qr.locator("#rf-return").tap()
    page.locator('#feed h3 [data-open="0"]').tap()
    expect(page.locator("#post-detail .review-ads")).to_have_count(0)
    page.goto(f"{BASE}/admin-inventaires-annonces.html", wait_until="domcontentloaded")
    page.locator("[name=detail]").check()
    page.locator("form button").tap()
    page.goto(f"{BASE}/hab-vit-001.html?view=feed&lang=nl#annonce-0", wait_until="domcontentloaded")
    expect(page.locator("#post-detail .review-ads")).to_have_count(0)
    page.goto(f"{BASE}/admin-inventaires-annonces.html", wait_until="domcontentloaded")
    page.locator("[name=qr]").uncheck()
    page.locator("[name=limit]").fill("5")
    page.locator("form button").tap()
    page.goto(f"{BASE}/hab-vit-001.html?view=feed&lang=nl#annonce-0", wait_until="domcontentloaded")
    expect(page.locator("#post-detail .review-ads a")).to_have_count(2)
    assert_fit(page)
    assert not errors, errors
    print("Ordre tactile et persistance, QR, 3 états du jeu, inventaires indépendants et plafond partagé OK.")
    page.context.close()


def profile_and_map(browser):
    page, errors = mobile(browser)
    page.goto(f"{BASE}/hab-vit-001.html?scan=hardware&lang=nl", wait_until="domcontentloaded")
    page.locator(".review-popup-actions a").tap()
    expect(page.locator(".identity h1")).to_have_text("Doe-het-zelf")
    expect(page.locator("#shop-posts .review-post")).to_have_count(3)
    page.locator("#shop-hours summary").tap()
    expect(page.locator("#shop-hours-list")).to_be_visible()
    page.locator("#read-more").tap()
    expect(page.locator('[data-t="description"]')).to_be_visible()
    page.locator("#language").select_option("en")
    expect(page.locator("#read-more")).to_have_text("Read more")
    expect(page.locator("#shop-hours-list")).to_be_visible()
    page.locator("[data-gallery]").first.tap()
    lightbox = page.locator(".review-lightbox")
    expect(lightbox.locator("output")).to_have_text("1 / 3")
    lightbox.locator("[data-photo-step='1']").tap()
    expect(lightbox.locator("output")).to_have_text("2 / 3")
    lightbox.locator("form button").tap()
    page.screenshot(path=PROOFS / "fiche-commerce-en-390.png", animations="disabled")
    page.locator("#shop-location a").tap()
    walking = page.locator(".review-walking")
    expect(walking.locator("[data-origin]")).to_contain_text("Doe-het-zelf")
    expect(walking.locator("[data-route-status]")).to_contain_text("No calculated walking distance")
    expect(walking.locator("[data-navigation]")).to_have_attribute("href", re.compile("fossgis_valhalla_foot"))
    walking.locator("header form button").tap()
    page.locator("#shop-posts h3 a").first.tap()
    expect(page.locator("#post-detail .detail-cover img")).to_be_visible()
    page.locator("#post-detail .detail-back").tap()
    expect(page.locator(".identity h1")).to_be_visible()
    page.locator("#back").tap()
    expect(page.locator("#scanned-shop")).to_contain_text("Doe-het-zelf")
    expect(page.locator(".review-dialog[open]")).to_have_count(0)
    page.goto(f"{BASE}/hab-fiche-001.html?gallery=none&publications=none&lang=nl", wait_until="domcontentloaded")
    expect(page.locator("#shop-gallery")).to_be_hidden()
    expect(page.locator("#shop-posts")).to_be_hidden()
    assert_fit(page)
    assert not errors, errors
    print("Fiche commerce, horaires, description, galerie, annonces, navigation et origine de la carte OK.")
    page.context.close()


def walking(browser):
    page, errors = mobile(browser)
    page.context.set_geolocation({"latitude": 52.368, "longitude": 4.853})
    page.context.grant_permissions(["geolocation"])
    page.add_init_script("""
        window.gpsRequests = 0;
        const geo = navigator.geolocation;
        const position = geo.getCurrentPosition.bind(geo);
        geo.getCurrentPosition = (...args) => { window.gpsRequests++; position(...args); };
    """)
    page.goto(f"{BASE}/hab-vit-001.html?view=feed&lang=en", wait_until="domcontentloaded")
    page.locator("#feed [data-walk]").first.tap()
    route = page.locator(".review-walking")
    expect(route.locator("[data-origin]")).to_have_text("Choose a starting point")
    expect(route.locator(".leaflet-tile-loaded").first).to_be_visible(timeout=12000)
    assert page.evaluate("window.gpsRequests") == 0
    route.locator("[data-manual] input").fill("Kinkerstraat")
    route.locator("[data-manual] button").tap()
    expect(route.locator("[data-address-results] button").first).to_contain_text("Kinkerstraat", timeout=12000)
    route.locator("[data-address-results] button").first.tap()
    expect(route.locator("[data-origin]")).to_contain_text("Kinkerstraat")
    status = route.locator("[data-route-status]")
    expect(status).not_to_have_text("Loading route…", timeout=10000)
    print("Service piéton réel :", status.inner_text())
    page.screenshot(path=PROOFS / "carte-pietonne-en-390.png", animations="disabled")
    route.locator("[data-gps]").tap()
    expect(route.locator("[data-origin]")).to_have_text("My location")
    assert page.evaluate("window.gpsRequests") == 1
    route.locator("header form button").tap()
    expect(page.locator("#feed")).to_be_visible()
    page.route("https://routing.openstreetmap.de/routed-foot/**", lambda request: request.fulfill(json={
        "routes": [{"distance": 713, "geometry": {"type": "LineString", "coordinates": [[4.8934, 52.3560], [4.8926, 52.3562]]}}],
    }))
    page.goto(f"{BASE}/hab-vit-001.html?qr-context=hardware&lang=en", wait_until="domcontentloaded")
    page.locator('#feed [data-post-id="5"] [data-walk]').first.tap()
    expect(status).to_contain_text("Walking distance 713 m")
    assert route.locator(".leaflet-overlay-pane path").count() >= 3
    assert_fit(page)
    assert not errors, errors
    print("Fond OSM et PDOK réels, GPS avec consentement émulé et tracé testé avec réponse simulée.")
    page.context.close()


def responsive_and_return(browser):
    for width, height in ((320, 740), (768, 1024), (1440, 900)):
        page=browser.new_page(viewport={"width": width, "height": height})
        page.goto(f"{BASE}/hab-vit-001.html?view=feed&lang=en", wait_until="domcontentloaded")
        assert_fit(page, width)
        page.goto(f"{BASE}/hab-fiche-001.html?lang=en", wait_until="domcontentloaded")
        assert_fit(page, width)
        page.close()
    page, errors=mobile(browser)
    page.goto(f"{BASE}/hab-vit-001.html?qr-context=hardware&lang=en", wait_until="domcontentloaded")
    page.locator('#feed [data-post-id="4"] [data-expand-post]').tap()
    page.evaluate("window.scrollTo(0, 400)")
    y=page.evaluate("window.scrollY")
    page.locator('#feed [data-post-id="4"] h3 a').tap()
    page.locator("#post-detail .detail-back").tap()
    expect(page.locator('#feed [data-post-id="4"] [data-expand-post]')).to_have_attribute("aria-expanded", "true")
    assert abs(page.evaluate("window.scrollY") - y) < 3
    page.locator("#feed-favorites").tap()
    expect(page.locator("#favorites-page h1")).to_be_visible()
    page.locator("#favorites-page .detail-back").tap()
    expect(page.locator("#feed")).to_be_visible()
    assert not errors, errors
    print("320 px, tablette 768 px, ordinateur 1440 px, retour au scroll et accès aux favoris OK.")
    page.context.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
            args=["--no-sandbox"],
        )
        feed(browser)
        ordering_and_scan(browser)
        profile_and_map(browser)
        walking(browser)
        responsive_and_return(browser)
        browser.close()
