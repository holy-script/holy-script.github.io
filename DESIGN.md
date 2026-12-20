# DESIGN.md — HolyScript Multi-Page Design System

> Multi-page engineering portfolio and single-source-of-truth resume system for **Palash Johri (`holyscript.tech`)**, grounded in `docs/WEB_DESIGN_KB_RESEARCH.md`.

---

## 1. Two-Mode Color System (Ember Wood + Warm Sand Paperman Matte)

Color follows a **60-30-10** hierarchy across two cohesive themes toggled via `SiteHeader` and `⌘K`:

| Token | `dark` (Ember Wood Instrument — Default) | `light` (Warm Sand / Paperman Matte) |
|---|---|---|
| `--bg` | `#140f0d` (charred espresso) | `#ebe2d4` (warm sandstone / oatmeal) |
| `--surface` | `#1d1512` (warm timber) | `#f4ece0` (unbleached linen — zero `#FFFFFF` glare) |
| `--inset` | `#261c17` (recessed terminal well) | `#e0d4c2` (recessed clay well) |
| `--elevated` | `#31241e` | `#d6c7b1` |
| `--grid` | `#3a2a22` | `#cbbba4` |
| `--border` | `rgba(255, 196, 152, 0.12)` | `rgba(58, 42, 34, 0.14)` |
| `--border-strong` | `rgba(255, 179, 120, 0.26)` | `rgba(58, 42, 34, 0.28)` |
| `--ink` | `#f8f2ec` | `#241b16` |
| `--muted` | `#b8a498` | `#645448` |
| `--flame` | `#ff531a` (Palash Vermilion) | `#cc3d10` (burnt vermilion) |
| `--amber` | `#ffb347` | `#a3540d` |
| `--teal` | `#2dd4bf` | `#0e6b62` |
| `--aura-glow` | `rgba(255, 83, 26, 0.22)` | `rgba(204, 61, 16, 0.15)` |
| `--spotlight` | `rgba(255, 140, 82, 0.14)` | `rgba(204, 61, 16, 0.09)` |

Light mode applies `.paper-matte` fiber grain across surfaces to eliminate harsh pure-white glare.

---

## 2. Locked Typography

- **Display (`--font-display`)**: `Space Grotesk` (`600, 700`, `letter-spacing: -0.035em`)
- **Body (`--font-body`)**: `Inter` (`400–600`)
- **Telemetry & Metrics (`--font-mono`)**: `JetBrains Mono` (`font-variant-numeric: tabular-nums`)

---

## 3. Multi-Page Static App Router Architecture

- `/` — 3-second hook, WebGL2/GLSL OpenFOCI Mind Orb (`MindOrbCanvas`), interactive Game-Juice CLI/KPI strip (`HeroTelemetryPanel`), curated 4-card flagship Bento (`SpotlightCard`), quick route portals.
- `/work` — Filterable Bento/Tatami showcase (`All`, `AI Systems`, `Hardware & DSP`, `Full-Stack SaaS`).
- `/work/[slug]` — Static case studies (`fabric`, `openfoci`, `qagent`, `smarturlink`, `secondbeat`) with Problem → Clickable SVG `ArchitectureDiagram` → `JuicyMeter` telemetry → Engineering Tradeoffs → Next/Prev pagination.
- `/experience` — Washitsu vertical chronological timeline driven by `data/resume.ts` (all 5 verified roles) + sticky Education (`IIT Madras`, `ZJU / UIUC`) & Honors (`AZ-204`, `FOSSEE`, `JLPT N5`).
- `/lab` — Interactive Creative Coding Playground: `MathCurveStudio`, `MarkovGridLab`, `GameJuiceSandbox`.
- `/about` — Clean engineering profile, **flower-free** studio portrait frame (`/assets/portrait.webp`), Engineering Principles Bento, technical `/now` focus, and modular `OFF_SCREEN_NOTES`.
- `/resume` — Single-source-of-truth dossier compiled from `resume/resume.yaml` (`npm run resume:build`), 1-page ATS PDF, print CSS, Markdown copy, `/resume.json`, `/llms.txt`.
- `/contact` — Direct transmission, copy email, AI-agent endpoints, upgraded scannable `HolyScriptBarcode` QR + SVG export.

---

## 4. Botanical Aura & Per-Position Bloom Curator

- All 10 transparent WebP cutouts (`public/assets/flowers/01.webp`–`10.webp`) are retained and managed via `BloomProvider` + `BloomCurator` (`Blooms` floating button & `⌘K`).
- Four independent slots (`hero: #01`, `work: #04`, `about: #07`, `footer: #03`) render via `<BloomAccent />` with layered radial Botanical Aura glow (`Soft` / `Rich` / `Off`), persisted in `localStorage` (`hs-bloom-slots`, `hs-bloom-aura`).
- **Portrait Rule:** `/assets/portrait.webp` on `/about` is framed in a clean, flower-free architectural studio box.
