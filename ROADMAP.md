# HolyScript Portfolio — Honest Audit & Redesign Roadmap (`ROADMAP.md`)

> **Purpose:** Clean handoff document for starting a fresh chat with zero stale context.
> **Target Repo:** `/Users/holyscript/Desktop/projects/holyscript` (keep `/Users/holyscript/Desktop/projects/holy-script` untouched)
> **KB Research Dossier:** `docs/WEB_DESIGN_KB_RESEARCH.md` (124 curated web/design/motion inspirations extracted from 3,843 Fabric KB entries)

---

## 1. Honest Audit: What Was Done vs. What Was Missed

### Done & Worth Keeping (Verified Foundation)
- **Single-Source-of-Truth Resume Pipeline (`resume/resume.yaml` → `npm run resume:build`):**
  - Generates strictly **1-page** ATS-safe `public/Palash_Johri_Resume.pdf` (page-count assertion + selectable text check via `pypdf`).
  - Auto-syncs `data/resume.ts`, `public/resume.json`, and `public/llms.txt`.
- **Verified LinkedIn Career Chronology (Locked Ground Truth):**
  1. **Associate — Chryselys** (Full-time · Hyderabad · Hybrid): **Aug 2025 – Present**
  2. **Contractor — FlowSpace** (Freelance · Remote): **Feb 2025 – Jan 2026**
  3. **N8N AI Automation Developer — Jennings Consulting Services** (Freelance · Remote): **May 2025 – Oct 2025**
  4. **Full Stack Developer — URLINK / SmartURLink** (Freelance · Remote): **May 2025 – Aug 2025**
  5. **Jr. MERN Stack Developer — rthetapi** (Full-time · Lucknow · Remote): **Aug 2023 – Jul 2024**
- **Education & Honors:** IIT Madras B.S. Data Science & Applications (`2021 – Present`, B.Sc.-level credits complete), Zhejiang University / UIUC Joint Institute (`2018 – 2020`), Microsoft Azure Developer Associate (`AZ-204`, `2023`), FOSSEE Python Hackathon Winner (`2022`), JLPT N5 (`Dec 2026`).
- **AI-Agent & SEO Plumbing:** `/resume/` route, `Person` JSON-LD in `app/layout.tsx`, `/llms.txt`, `/resume.json`.
- **KB Research Extracted:** Full 124-item dossier saved in `docs/WEB_DESIGN_KB_RESEARCH.md`.

### Missed / Why the Live Site Barely Looks Different (Must Fix Next)
1. **Flowers Are Still Everywhere — Including Behind the Portrait:**
   - `components/PortfolioShell.tsx` still renders `heroFlower`, `portraitFlower`, `wreathFlower` (behind `/assets/portrait.webp` in `aura` mode), and `footerFlower`, plus `VariationStudioBar.tsx` still exposes `Flora` mode and `Cycle Bloom`.
   - **User Requirement:** **No flowers on the portrait background** and strip the unwanted floral cutouts/clutter instead of keeping the old Tropical Brutalism flower overlays.
2. **Still a Single-Page Monolith:**
   - `/` is still a 1,146-line single-page `PortfolioShell.tsx` scrolling wall (only `/resume/` was split out).
   - **User Requirement:** Move to a proper **multi-page portfolio architecture** with focused routes instead of cramming everything onto one page.
3. **Light / Dark Modes Were Not Redesigned:**
   - Still using the exact same 4 legacy themes (`night-tide`, `ember-wood`, `linen-shirt`, `solar-paper`) and the bottom floating `VariationStudioBar` playground, with only a barely noticeable paper-grain class added.
   - **User Requirement:** Build a genuinely updated, intentional **Light & Dark mode system** (distinct craft, contrast, surfaces, and polish — not minor CSS tweaks on the old theme bar).
4. **The 124 KB Design Inspirations Were Barely Implemented:**
   - Previous pass only bolted small incremental widgets (a tiny SVG Lissajous glyph, a text spec accordion, a small QR code) onto the old layout.
   - None of the bold, high-craft visual/interactive concepts from `docs/WEB_DESIGN_KB_RESEARCH.md` actually transformed the look and feel of the site.

---

## 2. Next-Chat Execution Plan (Fresh Redesign)

### Phase 1: Strip Legacy Clutter & Lock Visual Direction (Before Writing Code)
- **Remove Flowers & Legacy Playground Bar:**
  - Remove `portraitFlower`, `wreathFlower` (behind `/assets/portrait.webp`), `heroFlower`, `footerFlower`, `FLORA_MODES`, and `VariationStudioBar.tsx` (replace with a clean, permanent Light/Dark toggle in the header).
  - Re-frame `/assets/portrait.webp` with a clean, flower-free studio/editorial backdrop tailored cleanly to both Light and Dark modes.
- **Redesign Light & Dark Modes (From Scratch, Not Legacy Tokens):**
  - Replace the 4 legacy themes with a curated, unmistakable **Light Mode + Dark Mode** system grounded in KB color science (`docs/WEB_DESIGN_KB_RESEARCH.md` Bucket 3 #8, #9, #18 & Bucket 2 #2, #3):
    - **Dark Mode:** High-contrast obsidian/graphite surfaces, razor-sharp typography, restrained single high-voltage accent + subtle spatial depth/glow.
    - **Light Mode:** Warm tactile editorial paper/stone canvas (Paperman matte feel), deep ink contrast, crisp borders, and deliberately tuned shadows/accents (not an afterthought inversion).
  - Rewrite `DESIGN.md` to reflect the new clean, flower-free, multi-page design system.
- **Agree on 3–5 Signature KB Inspirations Upfront:** Pick concrete visual references from `docs/WEB_DESIGN_KB_RESEARCH.md` and lock layout wireframes before editing code.

### Phase 2: True Multi-Page Architecture (`app/`)
Break up the 1,146-line `PortfolioShell.tsx` monolith into a shared layout (`SiteHeader`, `SiteFooter`, smooth route transitions) and focused static-exportable Next.js App Router pages:
- **`/` (Home — 3-Second Hook):**
  - Clean, bold Hero with instant 3-second clarity (identity, core AI/systems craft, primary CTAs, and **one** unmistakable interactive centerpiece from the KB).
  - Curated teaser grid pointing into `/work`, `/about`, and `/resume` (zero endless vertical dump).
- **`/work` & `/work/[slug]` (Flagship Systems & Case Studies):**
  - Index page with rich Bento/Tatami project cards + interactive hover/preview motion.
  - Dedicated case-study pages for **The Fabric (4F Meta-OS)**, **OpenFOCI**, **QAgent**, **SmartURLink**, and **SecondBeat** covering Problem → Architecture Diagram → Live Telemetry / Interactive Proof → Metrics → Links.
- **`/experience` (or `/about` + Career Timeline):**
  - Clean Washitsu chronological timeline driven directly by `data/resume.ts` (all 5 verified LinkedIn roles), plus Education (`IIT Madras`, `ZJU / UIUC`) and Honors (`AZ-204`, `FOSSEE`, `JLPT N5`).
- **`/about` (Human & Now):**
  - Clean, **flower-free** portrait presentation, human story, live `/now` focus (Fabric OS, SecondBeat, JLPT N3/N2 Japan track, Godot indie game prototyping).
- **`/lab` (Optional Creative-Coding Showcase):**
  - Interactive browser experiments directly inspired by Bucket 4 & Bucket 6 of `docs/WEB_DESIGN_KB_RESEARCH.md` (interactive math curves, Three.js / WebGL Mind Orb or 3D showcase, Game Juice telemetry demo).
- **`/resume` (Interactive Resume):**
  - Keep existing `resume/resume.yaml` pipeline and `/resume/` route; restyle `ResumeView.tsx` to inherit the redesigned Light/Dark system and shared nav.
- **`/contact` (Transmission):**
  - Clean contact page with direct copy-email, links, availability, 1-page PDF download, and the verified scannable `https://holyscript.tech` barcode/QR.

### Phase 3: High-Impact Implementation From `docs/WEB_DESIGN_KB_RESEARCH.md`
Select and actually build visible, memorable craft rather than cosmetic micro-tweaks:
- **Memorable Signature & Loading/Page Choreography** *(Bucket 1 #1, #2, #10 — `@design4me__`, `@andresthedesigner`)*: Bespoke page-entry choreography and smooth cross-page transitions.
- **Tactile Motion & Game Juice** *(Bucket 4 #2, #3, #8, #13, #14, #24 — Pebbles, ReactBits, Orb, Paidax01, Etherington Brothers)*:
  - Interactive **Game Juice** metric/telemetry bars (trailing ghost bar, flash/shift on change, threshold colors) on project specs/KPIs.
  - Production-grade ReactBits/Orb-style interactive cards, magnetic/tactile buttons, and real parametric math-curve animations as an intentional visual centerpiece or preloader.
- **Typography & Editorial Contrast** *(Bucket 3 #13, #17 — Michael Hartono, Wave Index)*: Bold display scale contrast with crisp technical monospace metadata (no generic template typography).
- **Interactive 3D / Shader / Canvas Feature** *(Bucket 4 #6, #12, #20, #25 & Bucket 6 #2, #8)*: One high-craft, GPU-friendly interactive centerpiece (e.g., interactive Three.js / R3F scene, WebGL shader backdrop, or OpenFOCI Mind Orb demo) with graceful `prefers-reduced-motion` and mobile fallbacks.

---

## 3. Rules of Engagement for the Next Chat
1. **No incremental patching of `PortfolioShell.tsx`:** Replace the single-page monolith with clean shared components + real multi-page routes.
2. **Design approval before building:** Present the concrete Light/Dark palette, typography, page map, and selected KB features first; get Palash's sign-off before coding.
3. **Visual verification before pushing:** Always inspect actual desktop (`1440×900`) and mobile (`390×844`) screenshots in **both Light and Dark modes** across every route before committing/pushing to GitHub Pages.
4. **Keep working pipelines intact:** Do not break `npm run resume:build` (`resume/resume.yaml` → `public/Palash_Johri_Resume.pdf`, `public/resume.json`, `public/llms.txt`, `data/resume.ts`) or GitHub Pages static export (`NEXT_PUBLIC_BASE_PATH=/holyscript npm run build`).

---

## 4. Starter Prompt for a Fresh Chat
> "Read `/Users/holyscript/Desktop/projects/holyscript/ROADMAP.md` and `docs/WEB_DESIGN_KB_RESEARCH.md`. Let's do a real multi-page redesign of my portfolio — no flowers (especially not behind my portrait), genuinely redesigned Light and Dark modes, and real high-impact visual/interactive craft pulled from my 124 KB inspirations. Start by proposing the concrete design direction, page map, and top 5 KB features for my approval before writing code."
