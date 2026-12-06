#!/usr/bin/env python3
"""Screenshot PeakGuard Roofing pages (desktop + mobile) from the local prod server."""
import sys
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3100"
OUT = "/home/hatch/workspace/roofing-website/previews"

SHOTS = [
    ("home-desktop", "/", 1440, 900, False),
    ("home-mobile", "/", 390, 844, False),
    ("home-desktop-full", "/", 1440, 900, True),
    ("service-desktop", "/services/roof-replacement", 1440, 900, False),
    ("service-mobile", "/services/roof-replacement", 390, 844, False),
    ("estimate-desktop", "/get-a-free-estimate", 1440, 900, False),
    ("estimate-mobile", "/get-a-free-estimate", 390, 844, False),
]

with sync_playwright() as p:
    browser = p.chromium.launch()
    for name, path, w, h, full in SHOTS:
        page = browser.new_page(viewport={"width": w, "height": h})
        page.goto(BASE + path, wait_until="networkidle", timeout=30000)
        page.wait_for_timeout(800)
        page.screenshot(path=f"{OUT}/{name}.png", full_page=full)
        print("saved", name)
        page.close()
    browser.close()
print("done")
