"""Recette Chromium en émulation tactile. Lancer avec python et Playwright."""
from pathlib import Path
import os

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("BUUURT_URL", "http://127.0.0.1:8765/buuurt-maquettes/revue")
PROOFS = Path(__file__).parent


def assert_fit(page, width=390):
    assert page.evaluate("document.documentElement.scrollWidth") == width


def mobile(browser):
    context = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 and r.url.startswith(BASE) else None)
    return page, errors


def feed(browser):
    page, errors = mobile(browser)
    page.goto(f"{BASE}/hab-vit-001.html", wait_until="domcontentloaded")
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


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
            args=["--no-sandbox"],
        )
        feed(browser)
        browser.close()
