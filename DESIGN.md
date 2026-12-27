# DESIGN.md: HolyScript Multi-Page Design System

> Production engineering portfolio and single-source-of-truth resume system for **Palash Johri (`holy-script.github.io`)**, grounded in `docs/WEB_DESIGN_KB_RESEARCH.md`.

---

## 1. Locked Two-Mode Coastal Glass System (Twilight Cove + Sea Mist)

Color follows a **60-30-10** hierarchy across two WCAG 2.1 AA calibrated modes toggled directly via `SiteHeader` and `⌘K`, using **Soft Coastal Glass (`data-surface="glass"`)** as the locked production surface style with zero sandbox theme or curator UIs:

| Token | `twilight-cove` (Blue-Hour Dark, Default) | `sea-mist` (Salt-Air Linen Light) |
|---|---|---|
| `--bg` | `#0c1322` (deep blue-hour indigo) | `#ebf3f5` (airy salt-air mist) |
| `--surface` | `#141e33` | `#f5fafb` (soft mist, zero `#FFFFFF` glare) |
| `--inset` | `#1b2842` | `#dfecee` |
| `--elevated` | `#233354` | `#d1e3e6` |
| `--grid` | `#2a3c61` | `#b8cfd4` |
| `--glass-bg` | `rgba(20, 30, 51, 0.76)` | `rgba(245, 250, 251, 0.80)` |
| `--glass-border` | `rgba(148, 197, 248, 0.18)` | `rgba(15, 36, 48, 0.14)` |
| `--ink` | `#eef3fb` | `#0f2430` |
| `--muted` | `#a6b7d4` | `#3d5767` |
| `--flame` | `#ff7a4f` (Palash coral flame) | `#ad310a` (deep Palash vermilion) |
| `--on-flame` | `#0b1120` | `#ffffff` |
| `--amber` | `#ffc078` | `#8f4408` |
| `--teal` | `#5eead4` | `#0a6660` |
| `--ocean` | `#7dd3fc` | `#0369a1` |

Every semantic foreground/background pair (including composited `--glass-bg` layers) clears **>= 4.5:1** contrast, verified automatically via `scripts/verify-a11y.mjs` across all 13 public routes, 2 modes, and 2 viewports using `axe-core` WCAG 2.1 A/AA plus composited luminance auditing.

Direct URL overrides `?theme=dark|light` and `?vibe=twilight-cove|sea-mist` remain supported for sharing and automated testing.

### Signature Palash Per Page (1 Focal Accent Rule)

Every public route renders **exactly 1** crisp burnt-orange Palash cutout (`[data-palash-flower="true"]`) anchored in its top-right header/masthead corner over a warm breathing two-layer radial glow (`--palash-glow-core`, `--palash-glow-halo`, `@keyframes bloom-breathe`), never overlapping `<h1>` or sitting behind `/assets/portrait.webp`. The global footer uses subtle cool coastal cutouts (`nautilus-porcelain` in Twilight Cove, `sea-glass-stack` in Sea Mist) and sections are separated by the feathered `caustic-ribbon.webp` `TideDivider`:

- `/` -> `palash-coastal-bouquet`
- `/work` -> `palash-04`
- `/work/[slug]` -> `palash-05`
- `/experience` -> `palash-06`
- `/lab` -> `palash-09`
- `/creative` -> `palash-02`
- `/about` -> `palash-07`
- `/resume` -> `palash-10` (`no-print`)
- `/contact` -> `palash-03`
- `/links` -> `palash-05`

---

## 2. Locked Typography & Primitives

- **Display (`--font-display`)**: `Space Grotesk` (`600, 700`, `letter-spacing: -0.035em`)
- **Body (`--font-body`)**: `Inter` (`400-600`)
- **Telemetry & Metrics (`--font-mono`)**: `JetBrains Mono` (`font-variant-numeric: tabular-nums`)

### 5-Step Typography Scale (minimum `12px` for readable UI labels)

- `Display`: `text-4xl sm:text-5xl xl:text-[64px]` (`leading-[1.02]`, `tracking-[-0.035em]`)
- `Section H2`: `text-2xl sm:text-3xl xl:text-[36px]` (`leading-[1.12]`)
- `Card H3`: `text-lg sm:text-xl xl:text-2xl` (`leading-[1.2]`)
- `Body`: `text-[15px] sm:text-base` (`leading-[1.6]`, `max-w-[60ch]`)
- `Meta / Pill`: `text-xs` (`12px`, `JetBrains Mono`, `tabular-nums`)

### Canonical Primitives (`components/ui/`)

- `Container.tsx`: `w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14`
- `MediaFrame.tsx`: Enforces `aspect-video` (`16:9`) + `object-contain` so `1280x720` demo videos and diagrams are never cropped.
- `SectionHeader.tsx`: Standardized `12px` eyebrow + `SplitHeadline` H2 + optional subtitle and action link.
- `Pill.tsx`: Standardized `12px` mono pill (`default`, `flame`, `teal`, `amber`).
- `SurfaceCard.tsx`: Consistent border, padding (`p-5 sm:p-6`), and optional spotlight rim.

---

## 3. Interaction, Copy & Motion System

- **Smooth Micro-Interactions:** `AnimatePresence` + `motion.div` transitions across mobile navigation drawer (`SiteHeader.tsx`), `ThinkingNotes.tsx`, `CommandPalette.tsx`, `QAgentPipelineCard.tsx`, `JevFsmExplorer.tsx`, `ProjectInfographic.tsx`, `WorkGallery.tsx`, and `FloatingContactWidget.tsx` (all respecting `prefers-reduced-motion`).
- **Infinite Continuous Marquee:** `KineticKeywordBand.tsx` runs pure GPU `translate3d` dual-row loops with edge fade masks and hover pause.
- **Scroll-Triggered Principles:** `ThinkingNotes.tsx` uses GSAP `ScrollTrigger` (`top 64%` to `bottom 36%`) with a `900ms` manual-click override cooldown.
- **Zero Em Dashes & Reader Lens (`Overview | Technical`):** `ReaderLensToggle.tsx` persists `hs-reader-lens` in `localStorage` and crossfades dual-lens copy on `/`, `/work`, `/work/[slug]`, and `/lab`.
- **Desktop-Only Single-Ticker Lenis (`SmoothScrollProvider.tsx`):** Guarded by `(min-width: 1024px) and (pointer: fine)` and `prefers-reduced-motion: no-preference`, driven by `gsap.ticker`, paused cleanly when `CommandPalette` or `FloatingContactWidget` open.
- **Bento Contact & Floating Contact Live:** `ClosingCta.tsx` uses a full-width 12-column Bento layout (`lg:col-span-7` main tile + `lg:col-span-5` 2x2 utility grid). `FloatingContactWidget.tsx` provides a single platform-agnostic `Contact Live` trigger with a roomy mobile textarea.

---

## 4. Multi-Page Static App Router Architecture

- `/` : **Full-Stack & Agentic AI Engineer** positioning, `DeliveryPillarsCard`, verified proof bar, `GithubActivityStrip`, `KineticKeywordBand`, viewport-constrained GSAP `ScrollTrigger` pinned `CoreWorkSpotlight`, `ThinkingNotes`, `ClosingCta`, and `CountUpMetric` strip.
- `/work` : Two clear tracks (**Core Work** and **Side Quests & Hardware R&D**), category filters, and reader lens toggle.
- `/work/[slug]` : Static case studies with Executive Readout bar, Problem -> Architecture -> Verified Impact, clickable SVG `ArchitectureDiagram`, `ProjectInfographic`, `JuicyMeter` benchmarks, Engineering Tradeoffs, and Next/Prev pagination.
- `/experience` : Vertical chronological timeline driven by `data/resume.ts` plus Education and Honors.
- `/lab` : Two-track Engineering Lab (AI/Agents/Engineering Systems and click-to-launch experiments).
- `/creative` : Dedicated games and hardware studio (`Raycast`, `OpenFOCI`, `Git Koi`, `SpriteStack`).
- `/links` : Dedicated bio and QR hub.
- `/about` : Engineering profile, flower-free portrait frame (`/assets/portrait.webp`), principles, and `/now` focus.
- `/resume` : Single-source-of-truth dossier compiled from `resume/resume.yaml` (`npm run resume:build`), ATS PDF, Markdown copy, `/resume.json`, `/llms.txt`.
- `/contact` : Direct message form, copy email, AI-agent endpoints, scannable `HolyScriptBarcode` QR + SVG export.

---

## 5. Deployment & Live-Link Verification Contract

- **Canonical Live URL:** `https://holy-script.github.io/` (root GitHub Pages via `holy-script/holy-script.github.io` only; `holy-script/holyscript` serves as a source backup mirror with Pages disabled and workflow jobs gated).
- **Rollback Snapshot:** Tag `v11.0-stable` and branch `backup/v11-stable` on `origin` preserve the pre-cleanup explorer, styleguide, Vibe Studio, 5 vibes, and all sandbox cutouts.
- **Automated Post-Deploy Gate:** Every push to `main` on `holy-script/holy-script.github.io` runs `build -> deploy -> verify-live`.
  - `scripts/verify-live.mjs` verifies matching `build-sha`, HTTP 200 across all 12 checked routes and all active static/media/infographic/coastal artifacts, both `?vibe=twilight-cove` and `?vibe=sea-mist`, `16:9` uncropped demo videos, `1440x820` and `1512x960` pinned spotlight fit and centering, anti-hover-hijack, chapter click, `jsQR` pixel decode to `/links/`, mobile glowing flower clearance, roomy mobile textareas, ~60fps scroll `rAF`, `Overview | Technical` toggle, and zero forbidden copy.
  - `scripts/verify-a11y.mjs` runs the 52-pass `axe-core` WCAG 2.1 A/AA, composited glass contrast, and Palash-per-page audits.
