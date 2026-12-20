# DESIGN.md — HolyScript Tropical Brutalism Design System

> Architectural, high-contrast engineering portfolio and single-source-of-truth resume system for **Palash Johri (`holyscript.tech`)**. Grounded in the 124-item KB research dossier (`docs/WEB_DESIGN_KB_RESEARCH.md`).

---

## 1. 60-30-10 Color System (Tropical Brutalism & Warm-Coastal)

Color follows a strict **60-30-10** hierarchy across four user-selectable themes:
- **60% Canvas & Primary Surfaces (`--bg`, `--surface`)**: Deep obsidian/charcoal on dark themes; warm unbleached linen/paper on light themes.
- **30% Structural Compartments & Hairlines (`--inset`, `--elevated`, `--grid`, `--grid-strong`)**: Architectural 1px grids, telemetry strips, metadata badges, and terminal wells.
- **≤10% Focal Accent (`--flame` — Palash Vermilion)**: Reserved exclusively for primary CTAs, active terminal/tab indicators, timeline markers, critical KPI emphasis, and QR finder cores.
- **Semantic Telemetry Accents**:
  - `--teal`: Verified state, live telemetry streams, passing test indicators.
  - `--amber`: Academic/venture highlights, dates, secondary metric values.

### Theme Token Matrix

| Token | `night-tide` (Dark) | `ember-wood` (Dark) | `linen-shirt` (Light) | `solar-paper` (Light) |
|---|---|---|---|---|
| `--bg` | `#0b0c10` | `#140f0d` | `#f7f3ec` | `#fcf9f2` |
| `--surface` | `#13151b` | `#1d1512` | `#fffdf9` | `#ffffff` |
| `--inset` | `#1a1d24` | `#261c17` | `#efe9de` | `#f3ede0` |
| `--elevated` | `#222630` | `#31241e` | `#e6dfd1` | `#eae2d1` |
| `--grid` | `#272b35` | `#3a2a22` | `#dfd7c8` | `#d6cec0` |
| `--grid-strong` | `#3e4452` | `#5c4235` | `#bfb39d` | `#a79c89` |
| `--flame` | `#ff4500` | `#ff531a` | `#e53e00` | `#ea3c00` |
| `--flame-hover` | `#e03e00` | `#e5440f` | `#c93700` | `#cc3400` |
| `--on-flame` | `#0b0c10` | `#140f0d` | `#fffdf9` | `#ffffff` |
| `--amber` | `#ffb347` | `#ffb347` | `#b45309` | `#b45309` |
| `--teal` | `#2dd4bf` | `#2dd4bf` | `#0f766e` | `#0f766e` |
| `--ink` | `#f1f5f9` | `#f8f2ec` | `#1a1815` | `#121110` |
| `--muted` | `#94a3b8` | `#b8a498` | `#5c554b` | `#57534e` |

Light themes (`linen-shirt`, `solar-paper`) apply a whisper-subtle warm matte paper grain overlay (*Paperman* inspiration) that preserves ≥7:1 body text contrast and prevents harsh pure-white glare.

---

## 2. Typography Pairing System

- **Body (`--font-body`)**: `Inter` — neutral, legible editorial & technical prose.
- **Technical Telemetry (`--font-mono`)**: `JetBrains Mono` with `font-variant-numeric: tabular-nums` — KPIs, stack pills, timestamps, terminal commands, and hairline section indices.
- **Display (`--font-display`)** — 3 live pairings via `data-font`:
  - `grotesk`: `Space Grotesk` (`weight: 700`, `letter-spacing: -0.03em`) — crisp brutalist systems feel.
  - `serif`: `Instrument Serif` (`weight: 400`, `letter-spacing: -0.02em`, italic accents) — editorial contrast.
  - `bricolage`: `Bricolage Grotesque` (`weight: 700`, `letter-spacing: -0.03em`) — expressive neo-grotesque warmth.

---

## 3. Layout Grammar

- **1px Architectural Hairline Grid**: Containers use `gap-[1px] bg-[var(--grid)] border border-[var(--grid)]` with sharp 0px corners, giving structural clarity without heavy shadows.
- **Bento Grid (`Section 01 // Shipped Systems`)**: 2x2 architectural compartments with expandable `[ + System Spec ]` drawers (`Problem → Architecture → Verified Impact`) so engineers and recruiters can inspect depth on demand without cluttering the initial scan.
- **Washitsu + Bento Hybrid (`Section 02 // Experience & Ventures`)**:
  - **Left (8 cols)**: **Washitsu vertical chronological column stream** driven directly by `data/resume.ts` (`RESUME_DATA.experience`), featuring vermilion timeline markers, verified LinkedIn tenure ranges, role type badges, and concise impact highlights.
  - **Right (4 cols)**: Stacked Bento cards for **Academics** (`IIT Madras B.S.`, `ZJU / UIUC Joint Institute`) and **Ventures & Honors** (`SecondBeat`, `AZ-204`, `FOSSEE Winner`).
- **Botanical Cohesion (`data-flora`)**: 10 real transparent Palash (*Butea monosperma*) cutouts + portrait cutout across `overhang`, `aura` (radial glow + grain), and `restrained` framing modes.
- **Dedicated `/resume` Route**: Inherits active `hs-theme` and `hs-font` seamlessly, rendering the single-source-of-truth resume in a Washitsu editorial layout with 1-click PDF download, print-CSS, Markdown copy, and `/llms.txt` access.

---

## 4. 3-Second Clarity Rule

Above the fold on desktop and mobile must immediately communicate:
1. **Identity & Specialty**: `Palash Johri — Full-Stack & AI Systems Engineer` (autonomous AI agents, reverse-engineered hardware telemetry, web products).
2. **Primary Actions**: `[ Explore Shipped Systems ]`, `[ 1-Page Resume PDF ]`, and `GitHub @holy-script`.
3. **Live Proof**: Interactive multi-tab CLI telemetry (`fabric`, `openfoci`, `qagent`) paired with a 4-cell tabular KPI strip (`419+ Tests`, `3,843+ Nodes`, `10 Hz`, `~300ms`).

---

## 5. Motion & Game Juice Rules

Inspired by **Emil Kowalski**, **Pebbles (Game Juice)**, **The Etherington Brothers (2–3 frame offset)**, and **Paidax01 (`math-curve-loaders`)**:
- **Easing**: `--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1)` for entrances and drawer expansions.
- **Frame Offsetting**: Staggered card reveals use `45ms` increments (`calc(var(--stagger-index, 0) * 45ms)`), translating `10px` on compositor properties (`transform`, `opacity`).
- **Tactile Feedback**: Interactive buttons and links provide subtle hover lift (`-1px`) and crisp active press (`scale(0.985)`).
- **Parametric Math-Curve Signature**: `MathCurveGlyph` renders a lightweight Lissajous/rose SVG curve in `--flame` and `--teal` inside the telemetry header.
- **Reduced Motion Safety**: All spatial animations, continuous pulses, and parametric rotations opt in strictly inside `@media (prefers-reduced-motion: no-preference)`. Content is never left trapped at `opacity: 0`.

---

## 6. AI-Agent Machine Readability & Single Source of Truth

`resume/resume.yaml` is the canonical source of truth. Running `npm run resume:build` compiles and verifies:
1. `public/Palash_Johri_Resume.pdf` — strictly **1-page** A4 ATS-safe PDF with selectable text and clickable links (build fails if page count ≠ 1).
2. `public/resume.json` — standard JSON Resume schema.
3. `public/llms.txt` — structured plain-text dossier per the `llms.txt` spec.
4. `data/resume.ts` — typed TypeScript data consumed by `/resume` and Section 02 on `/`.
5. `app/layout.tsx` — embeds `Person` JSON-LD and `<link rel="alternate" type="text/plain" href=".../llms.txt">`.
