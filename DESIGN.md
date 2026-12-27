# DESIGN.md — HolyScript Multi-Page Design System

> Multi-page engineering portfolio and single-source-of-truth resume system for **Palash Johri (`holy-script.github.io`)**, grounded in `docs/WEB_DESIGN_KB_RESEARCH.md`.

---

## 1. Finalized Two-Mode Coastal Glass System (Wave 10: Twilight Cove + Sea Mist)

Color follows a **60-30-10** hierarchy across two WCAG 2.1 AA calibrated modes toggled directly via `SiteHeader` and `⌘K`, using **Soft Coastal Glass (`data-surface="glass"`)** as the locked surface style (with `?vibe=` overrides and `/explore/` preserved quietly for comparison):

| Token | `twilight-cove` (Blue-Hour Dark — Default) | `sea-mist` (Salt-Air Linen Light) |
|---|---|---|
| `--bg` | `#0c1322` (deep blue-hour indigo) | `#ebf3f5` (airy salt-air mist) |
| `--surface` | `#141e33` | `#f5fafb` (soft mist — zero `#FFFFFF` glare) |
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

Every semantic foreground/background pair (including composited `--glass-bg` layers) clears **>= 4.5:1** contrast (verified automatically via `scripts/verify-a11y.mjs` across all 13 routes × 2 modes × 2 viewports using `axe-core` WCAG 2.1 A/AA + composited luminance auditing).

### Signature Palash Per Page (1 Focal Accent Rule)
Every public route renders **exactly 1** crisp burnt-orange Palash cutout (`[data-palash-flower="true"]`) anchored in its top-right header/masthead corner with `pr-16 sm:pr-24` clearance (never overlapping `<h1>` or sitting behind `/assets/portrait.webp`), while the global footer uses subtle cool coastal cutouts (`nautilus-porcelain` / `sea-glass-stack`):
- `/` → `palash-coastal-bouquet`
- `/work` → `palash-04`
- `/work/[slug]` → `palash-05`
- `/experience` → `palash-06`
- `/lab` → `palash-09`
- `/creative` → `palash-02`
- `/about` → `palash-07`
- `/resume` → `palash-10` (`no-print`)
- `/contact` → `palash-03`
- `/links` → `palash-05`

---

## 2. Locked Typography & Wave 7 Design System Primitives

- **Display (`--font-display`)**: `Space Grotesk` (`600, 700`, `letter-spacing: -0.035em`)
- **Body (`--font-body`)**: `Inter` (`400–600`)
- **Telemetry & Metrics (`--font-mono`)**: `JetBrains Mono` (`font-variant-numeric: tabular-nums`)

### 5-Step Typography Scale (minimum `12px` for readable UI labels)
- `Display`: `text-4xl sm:text-5xl xl:text-[64px]` (`leading-[1.02]`, `tracking-[-0.035em]`)
- `Section H2`: `text-2xl sm:text-3xl xl:text-[36px]` (`leading-[1.12]`)
- `Card H3`: `text-lg sm:text-xl xl:text-2xl` (`leading-[1.2]`)
- `Body`: `text-[15px] sm:text-base` (`leading-[1.6]`, `max-w-[60ch]`)
- `Meta / Pill`: `text-xs` (`12px`, `JetBrains Mono`, `tabular-nums`)

### Canonical Primitives (`components/ui/`) & Specimen Workbench (`/styleguide`)
- `Container.tsx`: `w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14`
- `MediaFrame.tsx`: Enforces `aspect-video` (`16:9`) + `object-contain` on `#140f0d` so `1280×720` demo videos and diagrams are never cropped.

---

## 3. Wave 11 Additions (Micro-Animations, Glowing Mobile Flowers, Bento CTA, Reader Lens & Contact Live)

- **Smooth Micro-Interactions:** `AnimatePresence` + `motion.div` transitions across mobile navigation drawer (`SiteHeader.tsx`), `ThinkingNotes.tsx`, `CommandPalette.tsx`, `QAgentPipelineCard.tsx`, `JevFsmExplorer.tsx`, `ProjectInfographic.tsx`, `WorkGallery.tsx`, and `FloatingContactWidget.tsx` (all respecting `prefers-reduced-motion`).
- **Larger Glowing Mobile Flowers:** `BloomAccent.tsx` scales cutouts to `w-24` (hero) and `w-20` (inner pages & footer) on mobile with `pr-24 sm:pr-32` masthead clearance and a two-layer breathing warm glow (`--palash-glow-core`, `--palash-glow-halo`, `@keyframes bloom-breathe`).
- **Infinite Continuous Marquee:** `KineticKeywordBand.tsx` runs pure GPU `translate3d` dual-row loops with edge fade masks and hover pause.
- **Scroll-Triggered Principles:** `ThinkingNotes.tsx` uses GSAP `ScrollTrigger` (`top 64%` to `bottom 36%`) with a `900ms` manual-click override cooldown.
- **Zero Em Dashes & Reader Lens (`Overview | Technical`):** Eliminated all `\u2014` / `&mdash;` and `"plain English"` copy across code, resume, and infographics. `ReaderLensToggle.tsx` persists `"hs-reader-lens"` in `localStorage` and crossfades dual-lens copy on `/`, `/work`, `/work/[slug]`, and `/lab`.
- **Bento Contact & Floating Contact Live:** `ClosingCta.tsx` uses a full-width 12-column Bento layout (`lg:col-span-7` main tile + `lg:col-span-5` 2x2 utility grid). `FloatingContactWidget.tsx` replaces the bottom-right Vibe Studio pill (Vibe Studio stays reachable via `⌘K`) with a single platform-agnostic `Contact Live` trigger and roomy mobile textarea.
- `SectionHeader.tsx`: Standardized `12px` eyebrow + `SplitHeadline` H2 + optional subtitle & action link.
- `Pill.tsx`: Standardized `12px` mono pill (`default`, `flame`, `teal`, `amber`).
- `SurfaceCard.tsx`: Consistent border, padding (`p-5 sm:p-6`), and optional spotlight rim.
- `/styleguide` (`app/styleguide/page.tsx`): Isolated specimen workbench (`robots: { index: false, follow: false }`, excluded from `SiteHeader` and `sitemap.xml`, reachable via direct URL or `⌘K`).

### Approachable Copy Strategy
- Plain-English problem and outcome first (founders, VPs, recruiters, curious visitors), with deep technical proof cleanly layered right underneath in case studies and interactive lab inspectors.
- Home replaces the redundant `DIRECTORY` grid with `ThinkingNotes` (*"How I Think"* — 3 expandable 30-second notes) and `ClosingCta` (portrait, live `AvailabilityBadge`, warm invitation, and CTAs).

---

## 3. Multi-Page Static App Router Architecture

- `/` — Clean **Full-Stack & Agentic AI Engineer** positioning, 3-pillar `DeliveryPillarsCard` (Client-Facing AI Delivery, End-to-End Full-Stack & Agents, Team & Technical Leadership), clean 3-column verified proof bar, `GithubActivityStrip`, `KineticKeywordBand`, viewport-constrained GSAP `ScrollTrigger` pinned `CoreWorkSpotlight` (state-driven discrete one-shot stage transitions, zero bottom cutoff, zero mid-wipe half-states), `CountUpMetric` numbers strip, and quick route portals. Zero WebGL orb on home.
- `/work` — Two clear tracks: **Core Work** (`enterprise-pharma-ai`, `qagent`, `smarturlink`, `fabric`) followed by **Side Quests & Hardware R&D** (`openfoci`, `secondbeat`), with category filters and frame-offset stagger reveals.
- `/work/[slug]` — Static case studies with Executive Readout bar (`Context / Client`, `My Role`, `Core Constraint`, `Verified Outcome`), Problem → Architecture → Verified Impact, clickable SVG `ArchitectureDiagram` (Flat vs. Exploded Stack toggle + animated fly-lines), `JuicyMeter` benchmarks, Engineering Tradeoffs, and Next/Prev pagination.
- `/experience` — Vertical chronological timeline driven by `data/resume.ts` (all 5 verified roles) + sticky Education (`IIT Madras`, `ZJU / UIUC`) & Honors (`AZ-204`, `FOSSEE`, `JLPT N5`).
- `/lab` — Two-track Engineering Lab (`All` · `AI & Engineering` · `Games & Creative`):
  - **Track 1 (AI, Agents & Engineering Systems):** Real live Fabric dashboard embed (`fabric-cockpit.webp`), interactive 7-stage `QAgentPipelineCard`, real-code `JevFsmExplorer` (`jev-fsm-demo/game/boss/defs.ts`), and production SaaS/automation summary card.
  - **Track 2 (Games & Creative Side Quests):** Click-to-launch `Raycast` embed, `OpenFOCI`, `Git Koi` (click-to-animate poster), and `SpriteStack Bullet Hell`.
- `/about` — Clean engineering profile centered on client-facing AI consulting, team leadership & independent builds, **flower-free** studio portrait frame (`/assets/portrait.webp`), Engineering Principles, `/now` focus, and minimal `OFF_SCREEN_NOTES`.
- `/resume` — Single-source-of-truth dossier compiled from `resume/resume.yaml` (`npm run resume:build`), 1-page ATS PDF, print CSS, Markdown copy, `/resume.json`, `/llms.txt`.
- `/contact` — Direct transmission, copy email, AI-agent endpoints, upgraded scannable `HolyScriptBarcode` QR + SVG export.

---

## 4. Botanical Aura & Glance Pulse

- All 10 transparent WebP cutouts (`public/assets/flowers/01.webp`–`10.webp`) are retained and managed via `BloomProvider` + `BloomCurator` (`Blooms` floating button & `⌘K`).
- Four independent slots (`hero: #01`, `work: #04`, `about: #07`, `footer: #03`) render via `<BloomAccent />` with layered radial Botanical Aura glow (`Soft` / `Rich` / `Off`), persisted in `localStorage` (`hs-bloom-slots`, `hs-bloom-aura`).
- **Glance-Style Top-Edge Light Bursts:** `SiteProviders.triggerPulse("flame" | "teal" | "amber")` drives a zero-layout-shift GPU-composited radial halo strip in `SiteHeader` on theme toggles, Bloom cycling, email copy, and `⌘K` actions.
- **Portrait Rule:** `/assets/portrait.webp` on `/about` and `/links` is framed in a clean, flower-free architectural studio box.

---

## 5. Deployment & Live-Link Verification Contract

- **Canonical Live URL:** `https://holy-script.github.io/` (root GitHub Pages via `holy-script/holy-script.github.io`).
- **Build Stamp:** Every `npm run build` runs `prebuild` (`scripts/stamp-build.mjs && scripts/fetch-github-activity.mjs`), writing `public/build-meta.json`, refreshing `data/github-activity.json` with graceful offline fallback, and injecting `<meta name="build-sha" content="..." />`.
- **Automated Post-Deploy Gate:** Every push to `main` runs `build → deploy → verify-live`. The `verify-live` job runs `npm run test:live` (`scripts/verify-live.mjs`) against the live deployed Pages URL on **both Wide Desktop (`1512×900`) and Mobile (`390×844` touch)** verifying matching `build-sha`, HTTP 200 across all 11 routes (`/`, `/work/`, `/work/enterprise-pharma-ai/`, `/work/fabric/`, `/lab/`, `/creative/`, `/links/`, `/experience/`, `/about/`, `/resume/`, `/contact/`) + 18 static/media artifacts (10 SEO/resume/icon files + 8 demo `.mp4`/`.webp` files), **real `jsQR` pixel-decode** of the rendered `/contact/` QR code matching the live `/links/` URL, Telegram ping form + honeypot + availability badge, **CoreWorkSpotlight anti-hover-hijack + chapter click + persistent `<video>` mount**, removal of Blueprint/X-Ray & Print buttons, mobile bloom/badge clearance, and smooth mobile scroll `rAF` pacing.
- **Wave 5A Additions:** Tagged `v4.0-stable` & `backup/v4-stable` before editing. Added desktop Sticky Split-Screen `CoreWorkSpotlight`, `ProjectDemoMedia` video fallback slot, `GithubActivityStrip`, dedicated `/links/` Bento hub, dedicated `/creative/` space (separating games/hardware from `/lab/`), live Fabric availability + Telegram Ping UI on `/contact/`, and standalone literal-hex high-contrast QR export.
- **Wave 6 Motion & Craft Architecture (`v5.0-stable` checkpoint):**
  - **Desktop-Only Single-Ticker Lenis (`SmoothScrollProvider.tsx`):** Strictly guarded by `(min-width: 1024px) and (pointer: fine)` and `prefers-reduced-motion: no-preference`, driven by `gsap.ticker` (`autoRaf: false`, `lagSmoothing(0)`), paused cleanly when `CommandPalette` or `BloomCurator` open. Mobile/touch runs zero Lenis overhead.
  - **GSAP `ScrollTrigger` Pinned Core Work Showcase (`CoreWorkSpotlight.tsx`):** Vertically centered inside the usable viewport below the 64px header (`start: "center center+=32"`, `lg:h-[min(calc(100svh-112px),760px)]`, responsive media `h-[205px] xl:h-[275px] 2xl:h-[330px]`) so tall monitors fill cleanly and `1440×820` laptops never clip. Pure state-driven left stage (discrete one-shot GSAP fade/lift transitions, **no** scrubbed `clipPath` wipes), sliding `layoutId="spotlight-chapter-pill"` tab highlight, single-video playback control (`ProjectDemoMedia` `active` prop), vertical `01 / 04` progress rail, and click-to-scroll chapter tabs/rows (`onMouseEnter` switching completely removed).
  - **Wave 6.2 Tactile Craft Polish:** First-visit `SignaturePreloader` curtain (`sessionStorage`, skipped via `?no-intro=1` or reduced motion), sculptural dual-row counter-scrolling `KineticKeywordBand` (solid + 1px outlined hollow display words), `CountUpMetric` KPI readouts, crisp `MagneticButton` CTAs (`9px` desktop pull with elastic settle + ember hover halo), cursor-tracking illuminated specular border rim on `.spotlight-card`, sliding `layoutId` pills on `/work` filters (`WorkGallery`), vermilion top-wipe `PageTransition`, dual-layer ambient vignette + matte SVG noise grain (`0.055` soft-light dark / `0.045` multiply light), and true masked progressive backdrop-blur veil beneath `SiteHeader`.
- **Wave 8 Automated Infographic & Motion-Graphic Pipeline:**
  - **Structured Visual Specs (`data/infographics.ts`):** Scannable Before → After framing, 4-stage architecture flow, and 3 verified outcome tiles for all 4 Core Work systems (`enterprise-pharma-ai` strictly anonymized, `qagent`, `smarturlink`, `fabric`) plus `portfolio-overview`.
  - **Deterministic Generator (`npm run infographics:build` / `scripts/generate-infographics.mjs` + `scripts/render_infographics.py`):** Outputs 5 standalone `1600×900` Ember Wood animated SVGs (literal hex palette, zero `<script>` tags, pure CSS `<style>@keyframes</style>` travelling data-packet dashes & status pulses under `prefers-reduced-motion: no-preference` so they animate natively in GitHub READMEs) plus matching crisp `.png` and lightweight `.webp` (`< 120 KB`) banners under `public/assets/infographics/`.
  - **Interactive Theme-Aware UI (`components/work/ProjectInfographic.tsx`):** Rendered on all 4 Core Work `/work/[slug]` pages and `/styleguide`. Adapts cleanly to Ember Wood (Dark) and Warm Sand (Light), enforces `>= 12px` type scale, provides interactive node selection + mobile vertical stacking, and links directly to downloadable `.svg` and `.png` exports.
- **Reporting Rule:** Never declare a push "deployed" until `gh run watch --exit-status` finishes green for BOTH `deploy` and `verify-live` and the live `build-sha` is confirmed.
