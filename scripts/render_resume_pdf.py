#!/usr/bin/env python3
"""Render a 1-page ATS-safe resume PDF via Playwright and verify page count + text."""

import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from pypdf import PdfReader


def main() -> None:
    if len(sys.argv) != 4:
        print("Usage: render_resume_pdf.py <html_path> <pdf_path> <resume_json_path>", file=sys.stderr)
        sys.exit(2)

    html_path = Path(sys.argv[1]).resolve()
    pdf_path = Path(sys.argv[2]).resolve()
    resume_json_path = Path(sys.argv[3]).resolve()

    pdf_path.parent.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto(html_path.as_uri(), wait_until="load")
        page.emulate_media(media="print")
        page.pdf(
            path=str(pdf_path),
            format="A4",
            print_background=True,
            prefer_css_page_size=True,
        )
        browser.close()

    reader = PdfReader(str(pdf_path))
    page_count = len(reader.pages)
    if page_count != 1:
        print(
            f"ERROR: Resume PDF must be exactly 1 page, but got {page_count} pages at {pdf_path}",
            file=sys.stderr,
        )
        sys.exit(1)

    extracted_text = reader.pages[0].extract_text() or ""
    resume = json.loads(resume_json_path.read_text(encoding="utf-8"))

    # Verify all roles, companies, and date ranges exist in selectable PDF text
    missing = []
    for item in resume.get("experience", []):
        for token in (item["company"], item["role"], item["dateRange"]):
            if token not in extracted_text:
                missing.append(token)

    if missing:
        print(
            f"ERROR: Missing expected tokens in extracted PDF text: {missing}",
            file=sys.stderr,
        )
        sys.exit(1)

    annotations = reader.pages[0].get("/Annots") or []
    print(
        f"PDF OK: {pdf_path.name} | pages={page_count} | bytes={pdf_path.stat().st_size} "
        f"| links={len(annotations)} | chars={len(extracted_text)}"
    )


if __name__ == "__main__":
    main()
