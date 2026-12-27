#!/usr/bin/env python3
"""Render standalone 1600x900 SVGs to crisp PNGs via Playwright Chromium."""

import sys
from pathlib import Path
from playwright.sync_api import sync_playwright


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: render_infographics.py <svg_path_1> [svg_path_2 ...]", file=sys.stderr)
        sys.exit(2)

    svg_paths = [Path(p).resolve() for p in sys.argv[1:]]
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1600, "height": 900},
            device_scale_factor=1,
            reduced_motion="reduce",
        )
        page = context.new_page()

        for svg_path in svg_paths:
            if not svg_path.exists():
                raise FileNotFoundError(f"Missing SVG: {svg_path}")
            png_path = svg_path.with_suffix(".png")
            svg_markup = svg_path.read_text(encoding="utf-8")
            html = f"""<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {{
        margin: 0;
        padding: 0;
        width: 1600px;
        height: 900px;
        overflow: hidden;
        background: #140f0d;
      }}
      svg {{
        display: block;
        width: 1600px;
        height: 900px;
      }}
    </style>
  </head>
  <body>{svg_markup}</body>
</html>"""
            page.set_content(html, wait_until="load")
            page.wait_for_timeout(120)
            page.screenshot(path=str(png_path), full_page=False)
            print(f"[render_infographics] PNG OK: {png_path.name} ({png_path.stat().st_size} bytes)")

        browser.close()


if __name__ == "__main__":
    main()
