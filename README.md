# Palash Johri (`holy-script.github.io`)

Production engineering portfolio and single-source-of-truth resume system for **Palash Johri**, Full-Stack & Agentic AI Engineer.

**Live Site:** [https://holy-script.github.io/](https://holy-script.github.io/)

## Tech Stack

- **Framework:** Next.js App Router (static export to `./out`)
- **Styling:** Tailwind CSS v4 with locked **Twilight Cove** (dark) and **Sea Mist** (light) Soft Coastal Glass tokens
- **Motion & Scroll:** GSAP ScrollTrigger, Lenis (desktop fine-pointer only), Motion (`motion/react`)
- **Language:** TypeScript (strict)
- **Hosting:** Canonical root GitHub Pages deployment on `holy-script/holy-script.github.io`

## Automated Pipelines

| Command | Purpose |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Stamp build metadata, fetch GitHub activity, and export static site to `./out` |
| `npm run resume:build` | Compile `resume/resume.yaml` into `data/resume.ts`, `public/resume.json`, `public/llms.txt`, and `public/Palash_Johri_Resume.pdf` |
| `npm run infographics:build` | Regenerate standalone animated SVG/PNG/WebP infographics from `data/infographics.ts` |
| `npm run test:live` | Run Playwright desktop, mobile, QR pixel-decode, video aspect-ratio, and ScrollTrigger checks against live Pages |
| `npm run test:a11y` | Run 52-pass `axe-core` WCAG 2.1 A/AA, composited glass contrast, and Palash-per-page audits |

## Architecture Notes

- Single canonical root deployment gated to `holy-script/holy-script.github.io` via `.github/workflows/deploy-pages.yml` (`NEXT_PUBLIC_BASE_PATH=""`).
- Every public route carries one focal burnt-orange Palash accent paired with soft coastal cutouts and caustic section dividers.
- `Overview | Technical` reader lens persists in `localStorage` across `/`, `/work`, `/work/[slug]`, and `/lab`.
- Source backup mirror lives on `holy-script/holyscript` with rollback snapshot tag `v11.0-stable`.
