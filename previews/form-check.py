#!/usr/bin/env python3
"""Functional checks: form validation, thank-you redirect, tel: links, UTM capture."""
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3100"
ok = True

def check(name, cond):
    global ok
    print(("PASS " if cond else "FAIL ") + name)
    if not cond:
        ok = False

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1440, "height": 900})

    # --- Full form: empty submit shows errors ---
    page.goto(BASE + "/get-a-free-estimate", wait_until="networkidle")
    page.get_by_role("button", name="Request My Free Estimate").click()
    page.wait_for_timeout(400)
    errors = page.locator("[role='alert']").all_text_contents()
    check("empty submit shows validation errors", len(errors) >= 5)
    print("  errors shown:", errors)
    check("no redirect on invalid submit", "/get-a-free-estimate" in page.url)

    # --- Full form: valid submit reaches /thank-you, UTM captured ---
    page.fill("#est-fullName", "Jane Smith")
    page.fill("#est-phone", "(555) 123-4567")
    page.fill("#est-email", "jane@example.com")
    page.fill("#est-zip", "75001")
    page.select_option("#est-propertyType", "Single-Family Home")
    page.select_option("#est-serviceNeeded", "Roof Replacement")
    page.fill("#est-description", "Leak near the chimney after last week's storm.")
    page.check("input[name='contactMethod'][value='Phone']")
    page.goto(BASE + "/get-a-free-estimate?utm_source=google&utm_medium=cpc&utm_campaign=roof-spring", wait_until="networkidle")
    page.fill("#est-fullName", "Jane Smith")
    page.fill("#est-phone", "(555) 123-4567")
    page.fill("#est-email", "jane@example.com")
    page.fill("#est-zip", "75001")
    page.select_option("#est-propertyType", "Single-Family Home")
    page.select_option("#est-serviceNeeded", "Roof Replacement")
    page.check("input[name='contactMethod'][value='Phone']")
    utm_val = page.input_value("input[name='utm_source']")
    check("UTM param captured into hidden field", utm_val == "google")
    page.get_by_role("button", name="Request My Free Estimate").click()
    page.wait_for_url("**/thank-you", timeout=10000)
    check("valid submit redirects to /thank-you", "/thank-you" in page.url)
    check("thank-you heading visible", page.get_by_role("heading", name="Thank you").first.is_visible())

    # --- Compact form on homepage ---
    page.goto(BASE + "/", wait_until="networkidle")
    page.locator("#est-fullName").first.fill("John Doe")
    page.locator("#est-phone").first.fill("5559876543")
    page.locator("#est-zip").first.fill("75001")
    page.locator("#est-serviceNeeded").first.select_option("Roof Inspection")
    page.get_by_role("button", name="Get My Free Estimate").click()
    page.wait_for_url("**/thank-you", timeout=10000)
    check("compact form submit reaches /thank-you", "/thank-you" in page.url)

    # --- tel: links use the config number ---
    page.goto(BASE + "/", wait_until="networkidle")
    tels = page.eval_on_selector_all("a[href^='tel:']", "els => els.map(e => e.getAttribute('href'))")
    check("tel: links present", len(tels) > 0)
    check("all tel: links use +18005550100", all(t == "tel:+18005550100" for t in tels))
    print("  tel links:", sorted(set(tels)))

    # --- Header mobile menu opens ---
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(BASE + "/", wait_until="networkidle")
    page.get_by_role("button", name="Open menu").click()
    page.wait_for_timeout(300)
    check("mobile menu opens with nav links", page.get_by_text("View all services").first.is_visible())
    page.get_by_role("button", name="Close menu").click()

    browser.close()

print("ALL PASS" if ok else "SOME CHECKS FAILED")
raise SystemExit(0 if ok else 1)
