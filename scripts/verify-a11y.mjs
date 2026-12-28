import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);

const ROUTES = [
  "/",
  "/work/",
  "/work/enterprise-pharma-ai/",
  "/work/qagent/",
  "/work/smarturlink/",
  "/work/fabric/",
  "/experience/",
  "/lab/",
  "/creative/",
  "/about/",
  "/resume/",
  "/contact/",
  "/links/",
  "/privacy/",
];

const MODES = ["twilight-cove", "sea-mist"];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900, mobile: false },
  { name: "mobile", width: 390, height: 844, mobile: true },
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

function parseArgs(argv) {
  let url = "";
  let serveDir = "";
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--url" && argv[i + 1]) url = argv[++i];
    if (argv[i] === "--dir" && argv[i + 1]) serveDir = argv[++i];
  }
  return { url, serveDir };
}

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || "/").split("?")[0];
      let filePath = path.join(rootDir, decodeURIComponent(urlPath));
      if (urlPath.endsWith("/")) {
        filePath = path.join(filePath, "index.html");
      } else if (!path.extname(filePath)) {
        const indexPath = path.join(filePath, "index.html");
        if (fs.existsSync(indexPath)) filePath = indexPath;
      }
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.statusCode = 404;
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}/` });
    });
  });
}

function joinUrl(base, route) {
  return `${base.replace(/\/+$/, "")}/${route.replace(/^\/+/, "")}`;
}

async function runAudit() {
  const args = parseArgs(process.argv.slice(2));
  let serverObj = null;
  let baseUrl = args.url;

  if (!baseUrl) {
    const dir = args.serveDir || path.join(process.cwd(), "out");
    if (!fs.existsSync(dir)) {
      throw new Error(`No --url provided and static dir "${dir}" does not exist. Run npm run build first.`);
    }
    serverObj = await startStaticServer(dir);
    baseUrl = serverObj.url;
    console.log(`[verify-a11y] Serving ${dir} at ${baseUrl}`);
  }
  if (!baseUrl.endsWith("/")) baseUrl += "/";

  const { chromium } = await import("playwright");
  const axePath = require.resolve("axe-core/axe.min.js");
  const browser = await chromium.launch({ headless: true });

  const failures = [];
  let totalChecks = 0;

  try {
    for (const vp of VIEWPORTS) {
      for (const mode of MODES) {
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          isMobile: vp.mobile,
          hasTouch: vp.mobile,
        });
        const page = await ctx.newPage();

        for (const route of ROUTES) {
          totalChecks += 1;
          const target = `${joinUrl(baseUrl, route)}?vibe=${mode}&no-intro=1&no-track=1`;
          await page.goto(target, { waitUntil: "networkidle" });
          await page.waitForTimeout(250);

          // 1. axe-core WCAG 2.1 A + AA audit
          await page.addScriptTag({ path: axePath });
          const wave11Copy = await page.evaluate(() => {
            const text = document.body.innerText || "";
            const title = document.title || "";
            const lower = text.toLowerCase();
            return {
              hasEmDash: text.includes("\u2014") || title.includes("\u2014"),
              hasPlainEnglish: lower.includes("plain english") || lower.includes("plain-english"),
            };
          });
          if (wave11Copy.hasEmDash) {
            failures.push(`[COPY ${vp.name} ${mode} ${route}] found em dash in rendered text or title`);
          }
          if (wave11Copy.hasPlainEnglish) {
            failures.push(`[COPY ${vp.name} ${mode} ${route}] found "plain english" in rendered text`);
          }

          const axeResults = await page.evaluate(async () => {
            return await window.axe.run(
              { exclude: [["[data-kinetic-band='true']"]] },
              {
                runOnly: {
                  type: "tag",
                  values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
                },
                rules: {
                  "color-contrast": { enabled: true },
                },
              }
            );
          });

          if (axeResults.violations.length > 0) {
            for (const v of axeResults.violations) {
              const sample = v.nodes
                .slice(0, 3)
                .map((n) => `${n.target.join(" ")} (${n.failureSummary?.split("\n")[1]?.trim() || ""})`)
                .join("; ");
              failures.push(`[AXE ${vp.name} ${mode} ${route}] ${v.id} (${v.impact}): ${sample}`);
            }
          }

          // 2. Custom composited glass contrast audit
          const glassIssues = await page.evaluate(() => {
            function parseRgba(str) {
              const m = str && str.match(/rgba?\(([^)]+)\)/);
              if (!m) return null;
              const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
              if (parts.length < 3) return null;
              return { r: parts[0], g: parts[1], b: parts[2], a: parts.length >= 4 ? parts[3] : 1 };
            }
            function blend(fg, bg) {
              const a = fg.a + bg.a * (1 - fg.a);
              if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
              return {
                r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
                g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
                b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
                a,
              };
            }
            function relLum(c) {
              const toLin = (v) => {
                const s = v / 255;
                return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
              };
              return 0.2126 * toLin(c.r) + 0.7152 * toLin(c.g) + 0.0722 * toLin(c.b);
            }
            function ratio(c1, c2) {
              const l1 = relLum(c1);
              const l2 = relLum(c2);
              return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
            }
            function effectiveBg(el) {
              const layers = [];
              let cur = el;
              while (cur && cur.nodeType === 1) {
                const c = parseRgba(getComputedStyle(cur).backgroundColor);
                if (c && c.a > 0) {
                  layers.push(c);
                  if (c.a >= 0.999) break;
                }
                cur = cur.parentElement;
              }
              let acc = parseRgba(getComputedStyle(document.body).backgroundColor) || { r: 12, g: 19, b: 34, a: 1 };
              for (let i = layers.length - 1; i >= 0; i--) {
                acc = blend(layers[i], acc);
              }
              return acc;
            }
            function isHidden(el) {
              if (!el || el.nodeType !== 1) return true;
              if (el.closest("[aria-hidden='true']")) return true;
              if (el.classList.contains("sr-only")) return true;
              const cs = getComputedStyle(el);
              if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.05) return true;
              const r = el.getBoundingClientRect();
              return r.width < 1 || r.height < 1;
            }

            const issues = [];
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) {
              const text = (node.nodeValue || "").trim();
              if (!text) continue;
              const el = node.parentElement;
              if (!el || isHidden(el)) continue;
              const cs = getComputedStyle(el);
              if (cs.color === "transparent" || cs.color === "rgba(0, 0, 0, 0)") continue;
              const fgRaw = parseRgba(cs.color);
              if (!fgRaw || fgRaw.a < 0.05) continue;
              const bg = effectiveBg(el);
              const fg = fgRaw.a < 1 ? blend(fgRaw, bg) : fgRaw;
              const fontSize = parseFloat(cs.fontSize) || 16;
              const weight = parseInt(cs.fontWeight, 10) || 400;
              const isLarge = fontSize >= 24 || (fontSize >= 18.66 && weight >= 700);
              const minRatio = isLarge ? 3.0 : 4.5;
              const r = ratio(fg, bg);
              if (r < minRatio - 0.02) {
                issues.push({
                  text: text.slice(0, 40),
                  tag: el.tagName.toLowerCase(),
                  ratio: Number(r.toFixed(2)),
                  minRatio,
                  fg: cs.color,
                  bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
                });
                if (issues.length >= 8) break;
              }
            }
            return issues;
          });

          if (glassIssues.length > 0) {
            for (const iss of glassIssues) {
              failures.push(
                `[GLASS ${vp.name} ${mode} ${route}] <${iss.tag}> "${iss.text}" ratio=${iss.ratio}:1 < ${iss.minRatio}:1 (fg=${iss.fg}, bg=${iss.bg})`
              );
            }
          }

          // 3. Exactly 1 visible Palash flower per page + zero H1 overlap
          const palashCheck = await page.evaluate(async () => {
            const nodes = Array.from(document.querySelectorAll("[data-palash-flower='true'] img"));
            await Promise.all(
              nodes.map((img) =>
                img.complete
                  ? Promise.resolve()
                  : new Promise((res) => {
                      img.addEventListener("load", res, { once: true });
                      img.addEventListener("error", res, { once: true });
                    })
              )
            );
            const visible = nodes.filter((img) => {
              const r = img.getBoundingClientRect();
              const cs = getComputedStyle(img);
              return r.width > 10 && r.height > 10 && cs.display !== "none" && cs.visibility !== "hidden" && img.naturalWidth > 0;
            });
            let overlapsH1 = false;
            const h1 = document.querySelector("h1");
            if (h1 && visible.length === 1) {
              const hr = h1.getBoundingClientRect();
              const pr = visible[0].getBoundingClientRect();
              const ox = Math.min(hr.right, pr.right) - Math.max(hr.left, pr.left);
              const oy = Math.min(hr.bottom, pr.bottom) - Math.max(hr.top, pr.top);
              if (ox > 8 && oy > 8) overlapsH1 = true;
            }
            return { total: nodes.length, visible: visible.length, overlapsH1 };
          });

          if (palashCheck.visible !== 1 || palashCheck.overlapsH1) {
            failures.push(
              `[PALASH ${vp.name} ${mode} ${route}] expected exactly 1 visible non-overlapping Palash flower, got ${JSON.stringify(palashCheck)}`
            );
          }

          // 4. Card corner & image alignment check on /work/
          if (route === "/work/") {
            const workCardCheck = await page.evaluate(() => {
              const cards = Array.from(document.querySelectorAll(".spotlight-card"));
              const problems = [];
              if (cards.length < 4) {
                problems.push(`Expected >= 4 .spotlight-card elements, got ${cards.length}`);
              }
              for (const card of cards) {
                const cs = getComputedStyle(card);
                const tl = parseFloat(cs.borderTopLeftRadius) || 0;
                const tr = parseFloat(cs.borderTopRightRadius) || 0;
                if (cs.overflow !== "hidden") {
                  problems.push(`Card overflow is "${cs.overflow}", expected "hidden"`);
                }
                if (tl < 12 || tr < 12) {
                  problems.push(`Card top border radius too small: tl=${tl}px tr=${tr}px`);
                }
                const cr = card.getBoundingClientRect();
                const media = card.querySelector("img, svg");
                if (media) {
                  const mr = media.getBoundingClientRect();
                  if (mr.left < cr.left - 1.5 || mr.right > cr.right + 1.5 || mr.top < cr.top - 1.5) {
                    problems.push(`Card child media protrudes outside card bounds`);
                  }
                }
                const parent = card.parentElement?.parentElement;
                if (parent) {
                  const pcs = getComputedStyle(parent);
                  if (pcs.backgroundColor !== "rgba(0, 0, 0, 0)" && pcs.backgroundColor !== "transparent") {
                    problems.push(`WorkGallery grid wrapper has non-transparent bg: ${pcs.backgroundColor}`);
                  }
                }
              }
              return problems;
            });
            for (const p of workCardCheck) {
              failures.push(`[WORK-CARD ${vp.name} ${mode}] ${p}`);
            }
          }

          // 5. Dark Mode hover-state contrast audit on desktop / and /work/
          if (vp.name === "desktop" && mode === "twilight-cove" && (route === "/" || route === "/work/")) {
            const selectors =
              route === "/"
                ? [
                    "header nav a:not([aria-current='page'])",
                    "header button[aria-label*='command palette']",
                    "header button[aria-label*='Switch to Sea Mist']",
                    "main a[href='/work']",
                    "main a[href$='Palash_Johri_Resume.pdf']",
                    "[data-thinking-notes='true'] button",
                    "footer a[href='/work']",
                    "footer a[href$='llms.txt']",
                  ]
                : [
                    "header nav a:not([aria-current='page'])",
                    "div[role='group'][aria-label*='Filter projects'] button[aria-pressed='false']",
                    "div[role='group'][aria-label*='Filter projects'] button[aria-pressed='true']",
                    ".spotlight-card a[href^='/work/']",
                    "footer a[href$='resume.json']",
                  ];

            for (const sel of selectors) {
              const loc = page.locator(sel).first();
              if ((await loc.count()) === 0) continue;
              const visible = await loc.isVisible().catch(() => false);
              if (!visible) continue;
              await loc.scrollIntoViewIfNeeded().catch(() => undefined);
              await loc.hover({ timeout: 2500 }).catch(() => undefined);
              await page.waitForTimeout(160);

              const hoverIssue = await loc.evaluate((el) => {
                function parseRgba(str) {
                  const m = str && str.match(/rgba?\(([^)]+)\)/);
                  if (!m) return null;
                  const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
                  if (parts.length < 3) return null;
                  return { r: parts[0], g: parts[1], b: parts[2], a: parts.length >= 4 ? parts[3] : 1 };
                }
                function blend(fg, bg) {
                  const a = fg.a + bg.a * (1 - fg.a);
                  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
                  return {
                    r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
                    g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
                    b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
                    a,
                  };
                }
                function relLum(c) {
                  const toLin = (v) => {
                    const s = v / 255;
                    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
                  };
                  return 0.2126 * toLin(c.r) + 0.7152 * toLin(c.g) + 0.0722 * toLin(c.b);
                }
                function ratio(c1, c2) {
                  const l1 = relLum(c1);
                  const l2 = relLum(c2);
                  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
                }
                const layers = [];
                let cur = el;
                while (cur && cur.nodeType === 1) {
                  const c = parseRgba(getComputedStyle(cur).backgroundColor);
                  if (c && c.a > 0) {
                    layers.push(c);
                    if (c.a >= 0.999) break;
                  }
                  cur = cur.parentElement;
                }
                let bg = parseRgba(getComputedStyle(document.body).backgroundColor) || { r: 12, g: 19, b: 34, a: 1 };
                for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);

                const cs = getComputedStyle(el);
                const fgRaw = parseRgba(cs.color);
                if (!fgRaw || fgRaw.a < 0.05) return null;
                const fg = fgRaw.a < 1 ? blend(fgRaw, bg) : fgRaw;
                const fontSize = parseFloat(cs.fontSize) || 14;
                const weight = parseInt(cs.fontWeight, 10) || 400;
                const isLarge = fontSize >= 24 || (fontSize >= 18.66 && weight >= 700);
                const minRatio = isLarge ? 3.0 : 4.5;
                const r = ratio(fg, bg);
                if (r < minRatio - 0.02) {
                  return {
                    text: (el.innerText || "").trim().slice(0, 36),
                    ratio: Number(r.toFixed(2)),
                    minRatio,
                    fg: cs.color,
                    bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
                  };
                }
                return null;
              });

              if (hoverIssue) {
                failures.push(
                  `[HOVER-CONTRAST ${route} ${sel}] "${hoverIssue.text}" ratio=${hoverIssue.ratio}:1 < ${hoverIssue.minRatio}:1 (fg=${hoverIssue.fg}, bg=${hoverIssue.bg})`
                );
              }
            }
          }
        }
        await ctx.close();
      }
    }
  } finally {
    await browser.close();
    if (serverObj) serverObj.server.close();
  }

  console.log(`[verify-a11y] Checked ${totalChecks} route × mode × viewport combinations.`);
  if (failures.length > 0) {
    console.error(`[verify-a11y] FAILED with ${failures.length} issue(s):`);
    for (const f of failures) console.error("  -", f);
    process.exit(1);
  }
  console.log(`[verify-a11y] ALL ${totalChecks} combinations PASSED with 0 WCAG AA violations, 0 glass contrast failures, 1 Palash/page & clean /work/ cards.`);
}

runAudit().catch((err) => {
  console.error("[verify-a11y] ERROR:", err.message || err);
  process.exit(1);
});
