import { execSync } from "node:child_process";

const DEFAULT_URL = "https://holy-script.github.io/";
const ROUTES = [
  "/",
  "/work/",
  "/work/enterprise-pharma-ai/",
  "/work/qagent/",
  "/work/fabric/",
  "/lab/",
  "/creative/",
  "/links/",
  "/experience/",
  "/about/",
  "/resume/",
  "/contact/",
];
const ARTIFACTS = [
  "Palash_Johri_Resume.pdf",
  "resume.json",
  "llms.txt",
  "icon.svg",
  "favicon.ico",
  "apple-touch-icon.png",
  "og-image.png",
  "site.webmanifest",
  "robots.txt",
  "sitemap.xml",
  "assets/demos/enterprise-pharma-ai.mp4",
  "assets/demos/enterprise-pharma-ai.webp",
  "assets/demos/qagent.mp4",
  "assets/demos/qagent.webp",
  "assets/demos/smarturlink.mp4",
  "assets/demos/smarturlink.webp",
  "assets/demos/fabric.mp4",
  "assets/demos/fabric.webp",
  "assets/infographics/enterprise-pharma-ai-infographic.svg",
  "assets/infographics/enterprise-pharma-ai-infographic.webp",
  "assets/infographics/qagent-infographic.svg",
  "assets/infographics/qagent-infographic.webp",
  "assets/infographics/smarturlink-infographic.svg",
  "assets/infographics/smarturlink-infographic.webp",
  "assets/infographics/fabric-infographic.svg",
  "assets/infographics/fabric-infographic.webp",
  "assets/infographics/portfolio-overview-infographic.svg",
  "assets/infographics/portfolio-overview-infographic.webp",
  "assets/coastal/sea-glass-stack.webp",
  "assets/coastal/eucalyptus-oats.webp",
  "assets/coastal/nautilus-porcelain.webp",
  "assets/coastal/palm-frond.webp",
  "assets/coastal/driftwood-arc.webp",
  "assets/coastal/palash-coastal-bouquet.webp",
  "assets/coastal/scallop-pearl.webp",
  "assets/coastal/tide-mist-wash.webp",
  "assets/coastal/caustic-ribbon.webp",
];

function parseArgs(argv) {
  let url = DEFAULT_URL;
  let expectedSha = "";
  let timeoutSec = 95;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--url" && argv[i + 1]) {
      url = argv[++i];
    } else if (arg === "--expected-sha" && argv[i + 1]) {
      expectedSha = argv[++i];
    } else if (arg === "--timeout" && argv[i + 1]) {
      timeoutSec = Number(argv[++i]) || 95;
    }
  }
  if (!expectedSha) {
    try {
      expectedSha = execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
    } catch {
      expectedSha = "";
    }
  }
  if (!url.endsWith("/")) url += "/";
  return { url, expectedSha: expectedSha.trim().toLowerCase(), timeoutSec };
}

function shaMatches(actual, expected) {
  if (!expected) return Boolean(actual);
  const a = String(actual || "").trim().toLowerCase();
  return a === expected || a.startsWith(expected.slice(0, 7)) || expected.startsWith(a.slice(0, 7));
}

function joinUrl(base, route) {
  const cleanBase = base.replace(/\/+$/, "");
  const cleanRoute = route.replace(/^\/+/, "");
  return `${cleanBase}/${cleanRoute}`;
}

async function waitForBuildSha(baseUrl, expectedSha, timeoutSec) {
  const deadline = Date.now() + timeoutSec * 1000;
  let attempt = 0;
  let lastMeta = null;
  let lastError = null;

  while (Date.now() < deadline) {
    attempt += 1;
    const target = `${joinUrl(baseUrl, "build-meta.json")}?v=${Date.now()}-${attempt}`;
    try {
      const res = await fetch(target, {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      if (res.ok) {
        const meta = await res.json();
        lastMeta = meta;
        if (shaMatches(meta.sha || meta.fullSha, expectedSha)) {
          console.log(`[verify-live] CDN SHA matched on attempt ${attempt}: ${meta.sha} (${meta.builtAt})`);
          return meta;
        }
        console.log(`[verify-live] attempt ${attempt}: live sha=${meta.sha}, waiting for ${expectedSha}...`);
      } else {
        lastError = `HTTP ${res.status} on ${target}`;
        console.log(`[verify-live] attempt ${attempt}: ${lastError}`);
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      console.log(`[verify-live] attempt ${attempt}: fetch error ${lastError}`);
    }
    await new Promise((r) => setTimeout(r, Math.min(8000, 2500 + attempt * 500)));
  }

  throw new Error(
    `Timed out waiting for build-sha ${expectedSha} on ${baseUrl}. Last meta=${JSON.stringify(lastMeta)} Last err=${lastError}`
  );
}

async function checkStaticArtifacts(baseUrl) {
  for (const name of ARTIFACTS) {
    const target = `${joinUrl(baseUrl, name)}?v=${Date.now()}`;
    const res = await fetch(target, { method: "GET", cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Artifact check failed: ${target} returned HTTP ${res.status}`);
    }
    console.log(`[verify-live] artifact OK (${res.status}): ${name}`);
  }
}

async function decodeQrElement(qrLocator, expectedUrl) {
  const { PNG } = await import("pngjs");
  const { default: jsQR } = await import("jsqr");

  const svgMarkup = await qrLocator.evaluate((el) => el.outerHTML);
  if (svgMarkup.includes("var(")) {
    throw new Error("QR <svg> still contains unresolved CSS var(...) references!");
  }
  if (!svgMarkup.includes('xmlns="http://www.w3.org/2000/svg"')) {
    throw new Error("QR <svg> is missing standalone xmlns attribute!");
  }

  const pngBuf = await qrLocator.screenshot({ scale: "device" });
  const png = PNG.sync.read(pngBuf);
  const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
  if (!decoded || !decoded.data) {
    throw new Error("Failed to decode rendered QR code pixels with jsQR!");
  }
  if (decoded.data !== expectedUrl) {
    throw new Error(`QR decoded URL mismatch: got "${decoded.data}", expected "${expectedUrl}"`);
  }
  console.log(`[verify-live] QR pixel-decode VERIFIED: ${decoded.data}`);
}

async function runPlaywrightChecks(baseUrl, expectedSha) {
  let chromium;
  try {
    const pw = await import("playwright");
    chromium = pw.chromium;
  } catch {
    throw new Error(
      "Node 'playwright' package is required for browser checks. Install playwright first."
    );
  }

  const origin = new URL(baseUrl).origin;
  const expectedLinksUrl = joinUrl(baseUrl, "links/");
  const browser = await chromium.launch({ headless: true });
  const errors = [];

  try {
    // --- WIDE DESKTOP (1512x900) ---
    const dCtx = await browser.newContext({ viewport: { width: 1512, height: 900 } });
    const page = await dCtx.newPage();
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`[Desktop console] ${m.text()}`);
    });
    page.on("pageerror", (e) => errors.push(`[Desktop pageerror] ${e.message}`));
    page.on("response", (r) => {
      // Ignore optional Fabric live relay calls if offline in sandbox
      if (r.status() >= 400 && r.url().startsWith(origin)) {
        errors.push(`[Desktop HTTP ${r.status()}] ${r.url()}`);
      }
    });

    for (const route of ROUTES) {
      const target = `${joinUrl(baseUrl, route)}?v=${Date.now()}`;
      const res = await page.goto(target, { waitUntil: "networkidle" });
      if (!res || res.status() !== 200) {
        errors.push(`[Desktop] ${route} returned ${res ? res.status() : "no response"}`);
        continue;
      }
      await page.waitForTimeout(200);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      if (overflow) errors.push(`[Desktop] horizontal overflow on ${route}`);

      if (route === "/") {
        // Wait for SignaturePreloader curtain (if shown on first session visit) to unmount cleanly
        const preloader = page.locator("[data-signature-preloader='true']");
        if ((await preloader.count()) > 0) {
          await preloader.waitFor({ state: "detached", timeout: 3000 }).catch(() => undefined);
        }

        const metaSha = await page.locator('meta[name="build-sha"]').getAttribute("content");
        if (!shaMatches(metaSha, expectedSha)) {
          errors.push(`[Desktop] meta build-sha mismatch: got "${metaSha}", expected "${expectedSha}"`);
        } else {
          console.log(`[verify-live] desktop meta build-sha confirmed: ${metaSha}`);
        }
        const gridBtnCount = await page.locator("header button:has-text('Grid'), header button:has-text('X-Ray')").count();
        if (gridBtnCount !== 0) {
          errors.push(`[Desktop] Blueprint/X-Ray button should be removed from SiteHeader`);
        }
        const spotlight = page.locator("[data-core-spotlight='true']");
        const spotlightOk = await spotlight.count();
        if (spotlightOk !== 1) {
          errors.push(`[Desktop] missing CoreWorkSpotlight on /`);
        }
        const homeVideoOk = await page.locator("[data-core-spotlight='true'] video").count();
        if (homeVideoOk < 1) {
          errors.push(`[Desktop] expected looping <video> inside CoreWorkSpotlight on /`);
        } else {
          console.log(`[verify-live] desktop / CoreWorkSpotlight <video> present (count=${homeVideoOk})`);
          const homeVideoRatio = await page.evaluate(() => {
            const v = document.querySelector("[data-core-spotlight='true'] video");
            if (!v) return { ok: false, reason: "missing video" };
            const cs = getComputedStyle(v);
            const r = v.getBoundingClientRect();
            const ratio = r.height > 0 ? r.width / r.height : 0;
            const target = 16 / 9;
            const diffPct = Math.abs(ratio - target) / target;
            return {
              ok: cs.objectFit === "contain" && diffPct <= 0.08,
              objectFit: cs.objectFit,
              ratio: Number(ratio.toFixed(3)),
              diffPct: Number((diffPct * 100).toFixed(2)),
              width: Math.round(r.width),
              height: Math.round(r.height),
            };
          });
          if (!homeVideoRatio.ok) {
            errors.push(`[Desktop /] video 16:9 contain guardrail failed: ${JSON.stringify(homeVideoRatio)}`);
          } else {
            console.log(`[verify-live] desktop / video 16:9 contain PASSED: ratio=${homeVideoRatio.ratio} (${homeVideoRatio.width}x${homeVideoRatio.height}, diff=${homeVideoRatio.diffPct}%)`);
          }
        }

        // Footer BloomAccent containment check (zero peeking petals above footer top border)
        const footerContain = await page.evaluate(() => {
          const footer = document.querySelector("footer");
          if (!footer) return { ok: false, reason: "missing footer" };
          const cs = getComputedStyle(footer);
          const fRect = footer.getBoundingClientRect();
          const bloomImg = footer.querySelector("[aria-hidden='true'] img");
          if (!bloomImg) return { ok: cs.overflow === "hidden" || cs.overflowY === "hidden", overflow: cs.overflow, hasBloom: false };
          const bRect = bloomImg.getBoundingClientRect();
          const clippedByOverflow = cs.overflow === "hidden" || cs.overflowY === "hidden";
          const insideVertically = bRect.top >= fRect.top - 1;
          return {
            ok: clippedByOverflow && insideVertically,
            overflow: cs.overflow,
            insideVertically,
            footerTop: Math.round(fRect.top),
            bloomTop: Math.round(bRect.top),
          };
        });
        if (!footerContain.ok) {
          errors.push(`[Desktop /] footer BloomAccent containment failed: ${JSON.stringify(footerContain)}`);
        } else {
          console.log(`[verify-live] desktop / footer BloomAccent containment PASSED: ${JSON.stringify(footerContain)}`);
        }

        // Anti-Hover-Hijack & ScrollTrigger Pinned Showcase Verification
        if (spotlightOk === 1) {
          const initialSlug = await spotlight.getAttribute("data-active-slug");
          const chapterRows = page.locator("[data-core-spotlight='true'] [data-spotlight-slug]");
          const rowCount = await chapterRows.count();
          if (rowCount >= 4) {
            await spotlight.scrollIntoViewIfNeeded();
            await page.waitForTimeout(250);
            const beforeHoverSlug = await spotlight.getAttribute("data-active-slug");
            for (let i = 0; i < rowCount; i++) {
              await chapterRows.nth(i).hover();
              await page.waitForTimeout(90);
              const afterHoverSlug = await spotlight.getAttribute("data-active-slug");
              if (afterHoverSlug !== beforeHoverSlug) {
                errors.push(
                  `[Desktop] hover hijack detected on chapter ${i + 1}: slug changed from "${beforeHoverSlug}" to "${afterHoverSlug}"`
                );
                break;
              }
            }
            console.log(`[verify-live] desktop anti-hover-hijack PASSED (initial=${initialSlug}, rows=${rowCount})`);

            // Verify clicking chapter 03 activates it cleanly without remounting videos
            const videosBefore = await page.locator("[data-core-spotlight='true'] video").count();
            const targetSlug = await chapterRows.nth(2).getAttribute("data-spotlight-slug");
            await chapterRows.nth(2).click();
            await page.waitForTimeout(1050);
            const afterClickSlug = await spotlight.getAttribute("data-active-slug");
            const videosAfter = await page.locator("[data-core-spotlight='true'] video").count();
            if (afterClickSlug !== targetSlug) {
              errors.push(
                `[Desktop] chapter 03 click did not activate "${targetSlug}" (got "${afterClickSlug}")`
              );
            } else {
              console.log(`[verify-live] desktop chapter 03 click PASSED (${afterClickSlug})`);
            }
            if (videosAfter !== videosBefore) {
              errors.push(`[Desktop] video count changed after chapter switch: ${videosBefore} -> ${videosAfter}`);
            }

            // Return to top for consistent hero width measurement
            await page.evaluate(() => window.scrollTo(0, 0));
            await page.waitForTimeout(200);
          } else {
            errors.push(`[Desktop] expected 4 CoreWorkSpotlight chapters, got ${rowCount}`);
          }
        }

        const heroWidth = await page.evaluate(() => {
          const el = document.querySelector("main section");
          return el ? el.getBoundingClientRect().width : 0;
        });
        if (heroWidth <= 1320) {
          errors.push(`[Desktop] expected wide fluid container > 1320px at 1512px viewport, got ${heroWidth.toFixed(0)}px`);
        } else {
          console.log(`[verify-live] wide desktop hero container confirmed: ${heroWidth.toFixed(0)}px`);
        }
        const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
        if (!ogImage || !ogImage.includes("og-image.png")) {
          errors.push(`[Desktop] missing/invalid og:image meta: ${ogImage}`);
        }
      }

      if (route === "/work/qagent/" || route === "/work/fabric/") {
        const infoCheck = await page.evaluate(() => {
          const el = document.querySelector("[data-project-infographic='true']");
          if (!el) return { ok: false, reason: "missing [data-project-infographic]" };
          const svg = el.querySelector("svg[viewBox='0 0 1120 176']");
          if (!svg) return { ok: false, reason: "missing svg inside infographic" };
          const r = svg.getBoundingClientRect();
          const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
          return {
            ok: r.width > 100 && r.height > 60 && !overflow,
            width: Math.round(r.width),
            height: Math.round(r.height),
            overflow,
          };
        });
        if (!infoCheck.ok) {
          errors.push(`[Desktop ${route}] ProjectInfographic check failed: ${JSON.stringify(infoCheck)}`);
        } else {
          console.log(`[verify-live] desktop ${route} ProjectInfographic PASSED (${infoCheck.width}x${infoCheck.height})`);
        }
      }

      if (route === "/work/fabric/") {
        const videoCount = await page.locator("video").count();
        if (videoCount < 1) {
          errors.push(`[Desktop] expected demo <video> on /work/fabric/`);
        } else {
          console.log(`[verify-live] desktop /work/fabric/ demo <video> present`);
          const fabricVideoRatio = await page.evaluate(() => {
            const v = document.querySelector("video");
            if (!v) return { ok: false, reason: "missing video" };
            const cs = getComputedStyle(v);
            const r = v.getBoundingClientRect();
            const ratio = r.height > 0 ? r.width / r.height : 0;
            const target = 16 / 9;
            const diffPct = Math.abs(ratio - target) / target;
            return {
              ok: cs.objectFit === "contain" && diffPct <= 0.08,
              objectFit: cs.objectFit,
              ratio: Number(ratio.toFixed(3)),
              diffPct: Number((diffPct * 100).toFixed(2)),
              width: Math.round(r.width),
              height: Math.round(r.height),
            };
          });
          if (!fabricVideoRatio.ok) {
            errors.push(`[Desktop /work/fabric/] video 16:9 contain guardrail failed: ${JSON.stringify(fabricVideoRatio)}`);
          } else {
            console.log(`[verify-live] desktop /work/fabric/ video 16:9 contain PASSED: ratio=${fabricVideoRatio.ratio} (${fabricVideoRatio.width}x${fabricVideoRatio.height})`);
          }
        }
      }

      if (route === "/resume/") {
        const text = (await page.evaluate(() => document.body.innerText)).toLowerCase();
        if (text.includes("print / save pdf")) {
          errors.push(`[Desktop] /resume still shows removed Print / Save PDF button`);
        }
        if (!text.includes("download resume") || !text.includes("copy markdown")) {
          errors.push(`[Desktop] /resume missing Download Resume or Copy Markdown button`);
        } else {
          console.log(`[verify-live] /resume buttons verified (Print removed)`);
        }
      }

      if (route === "/contact/") {
        const mailHref = await page.locator('a[href^="mailto:"]').first().getAttribute("href");
        if (mailHref !== "mailto:palashjohricool@gmail.com") {
          errors.push(`[Desktop] invalid mailto href: ${mailHref}`);
        }
        const badgeOk = await page.locator("[data-availability-badge='true']").count();
        if (badgeOk !== 1) errors.push(`[Desktop] missing AvailabilityBadge on /contact`);
        const formOk = await page.locator("[data-live-contact-form='true']").count();
        if (formOk !== 1) errors.push(`[Desktop] missing live contact form on /contact`);
        const honeypotOk = await page.locator("input[name='website']").count();
        if (honeypotOk !== 1) errors.push(`[Desktop] missing honeypot input on /contact`);

        // Real QR Pixel-Decode Test
        try {
          await decodeQrElement(page.locator("[data-qr-svg='true']"), expectedLinksUrl);
        } catch (qrErr) {
          errors.push(`[Desktop QR] ${qrErr instanceof Error ? qrErr.message : String(qrErr)}`);
        }
      }

      if (route === "/work/") {
        const lensToggle = page.locator("[data-reader-lens-toggle='true']");
        if ((await lensToggle.count()) !== 1) {
          errors.push(`[Desktop] missing ReaderLensToggle on /work/`);
        } else {
          await lensToggle.locator("button:has-text('Technical')").click();
          await page.waitForTimeout(220);
          await lensToggle.locator("button:has-text('Overview')").click();
          await page.waitForTimeout(220);
          console.log(`[verify-live] /work/ ReaderLensToggle Overview <-> Technical PASSED`);
        }
      }

      if (route === "/lab/") {
        const bodyText = await page.evaluate(() => document.body.innerText);
        for (const marker of ["The Fabric", "QAgent", "Jev FSM Boss State Gate"]) {
          if (!bodyText.includes(marker)) {
            errors.push(`[Desktop] /lab missing expected marker: ${marker}`);
          }
        }
        const idleIframes = await page.locator("iframe").count();
        if (idleIframes !== 0) {
          errors.push(`[Desktop] /lab expected 0 idle iframes on mount, got ${idleIframes}`);
        }
      }

      if (route === "/creative/") {
        const text = await page.evaluate(() => document.body.innerText);
        for (const marker of ["Raycast", "OpenFOCI", "Git Koi", "SpriteStack"]) {
          if (!text.includes(marker)) {
            errors.push(`[Desktop] /creative missing expected marker: ${marker}`);
          }
        }
        const idleIframes = await page.locator("iframe").count();
        if (idleIframes !== 0) {
          errors.push(`[Desktop] /creative expected 0 idle iframes on mount, got ${idleIframes}`);
        }
        await page.locator("button:has-text('Launch Interactive Build')").first().click();
        await page.waitForTimeout(250);
        if ((await page.locator("iframe").count()) !== 1) {
          errors.push(`[Desktop] /creative expected 1 iframe after Launch`);
        }
        await page.locator("button:has-text('Unload')").first().click();
        await page.waitForTimeout(150);
        if ((await page.locator("iframe").count()) !== 0) {
          errors.push(`[Desktop] /creative expected 0 iframes after Unload`);
        }
      }
    }
    await dCtx.close();

    // --- TALL DESKTOP CENTERING CHECK (1512x960) ---
    const tallCtx = await browser.newContext({ viewport: { width: 1512, height: 960 } });
    const tallPage = await tallCtx.newPage();
    tallPage.on("pageerror", (e) => errors.push(`[TallDesktop pageerror] ${e.message}`));
    await tallPage.goto(`${joinUrl(baseUrl, "/")}?no-intro=1&v=${Date.now()}`, { waitUntil: "networkidle" });
    await tallPage.waitForTimeout(300);

    const tallCenter = await tallPage.evaluate(async () => {
      const pin = document.querySelector("[data-spotlight-pin='true']");
      if (!pin) return { ok: false, reason: "missing [data-spotlight-pin]" };
      const pinSpacer = pin.closest(".pin-spacer") || pin;
      const spacerRect = pinSpacer.getBoundingClientRect();
      const targetCenterY = (64 + window.innerHeight) / 2;
      const startScroll = spacerRect.top + window.scrollY + pin.getBoundingClientRect().height / 2 - targetCenterY;
      window.scrollTo(0, startScroll + 180);
      await new Promise((r) => setTimeout(r, 450));

      const rect = pin.getBoundingClientRect();
      const actualCenterY = (rect.top + rect.bottom) / 2;
      const delta = Math.abs(actualCenterY - targetCenterY);
      const chapterCards = Array.from(document.querySelectorAll("[data-core-spotlight='true'] [data-spotlight-slug]"));
      const overflowCards = chapterCards
        .filter((el) => el.scrollWidth > el.clientWidth + 2)
        .map((el) => el.getAttribute("data-spotlight-slug"));
      return {
        ok:
          delta <= 48 &&
          rect.height >= 520 &&
          rect.top >= 60 &&
          rect.bottom <= window.innerHeight &&
          overflowCards.length === 0,
        top: rect.top,
        bottom: rect.bottom,
        height: rect.height,
        actualCenterY,
        targetCenterY,
        delta,
        overflowCards,
      };
    });
    if (!tallCenter.ok) {
      errors.push(
        `[Desktop 1512x960] pinned CoreWorkSpotlight centering failed: ${JSON.stringify(tallCenter)}`
      );
    } else {
      console.log(
        `[verify-live] desktop 1512x960 centering PASSED: height=${tallCenter.height.toFixed(0)}px, center=${tallCenter.actualCenterY.toFixed(1)}px (target=${tallCenter.targetCenterY.toFixed(1)}px, delta=${tallCenter.delta.toFixed(1)}px), overflowCards=0`
      );
    }

    // Styleguide workbench check (HTTP 200 + meta robots noindex, nofollow)
    const sgRes = await tallPage.goto(`${joinUrl(baseUrl, "styleguide/")}?v=${Date.now()}`, { waitUntil: "networkidle" });
    if (!sgRes || sgRes.status() !== 200) {
      errors.push(`[Styleguide] /styleguide/ returned ${sgRes ? sgRes.status() : "no response"}`);
    } else {
      const robotsMeta = (await tallPage.locator('meta[name="robots"]').getAttribute("content")) || "";
      if (!robotsMeta.includes("noindex") || !robotsMeta.includes("nofollow")) {
        errors.push(`[Styleguide] expected robots="noindex, nofollow", got "${robotsMeta}"`);
      } else {
        console.log(`[verify-live] /styleguide/ HTTP 200 + robots="${robotsMeta}" PASSED`);
      }
    }

    // Explore 5-Vibe studio check (HTTP 200 + robots noindex + coastal assets naturalWidth > 0 + zero overflow)
    const exRes = await tallPage.goto(`${joinUrl(baseUrl, "explore/")}?v=${Date.now()}`, { waitUntil: "networkidle" });
    if (!exRes || exRes.status() !== 200) {
      errors.push(`[Explore] /explore/ returned ${exRes ? exRes.status() : "no response"}`);
    } else {
      const exCheck = await tallPage.evaluate(async () => {
        const robots = document.querySelector('meta[name="robots"]')?.getAttribute("content") || "";
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const coastalImgs = Array.from(document.querySelectorAll('img[src*="/assets/coastal/"]'));
        await Promise.all(
          coastalImgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((res) => {
                  img.addEventListener("load", res, { once: true });
                  img.addEventListener("error", res, { once: true });
                })
          )
        );
        const broken = coastalImgs.filter((img) => img.naturalWidth === 0).map((img) => img.getAttribute("src"));
        return { robots, overflow, count: coastalImgs.length, broken };
      });
      if (!exCheck.robots.includes("noindex")) {
        errors.push(`[Explore] expected robots noindex, got "${exCheck.robots}"`);
      }
      if (exCheck.overflow) {
        errors.push(`[Explore] horizontal overflow detected on /explore/`);
      }
      if (exCheck.count < 9 || exCheck.broken.length > 0) {
        errors.push(`[Explore] coastal images check failed: count=${exCheck.count}, broken=${JSON.stringify(exCheck.broken)}`);
      } else {
        console.log(`[verify-live] /explore/ HTTP 200 + robots="${exCheck.robots}" + ${exCheck.count} coastal WebPs PASSED`);
      }
    }

    // Verify all 5 ?vibe=... URL parameters set document.documentElement.dataset.vibe cleanly
    const VIBE_IDS = ["deep-tide", "sea-mist", "twilight-cove", "driftwood-linen", "ember-wood"];
    for (const vid of VIBE_IDS) {
      await tallPage.goto(`${joinUrl(baseUrl, "/")}?vibe=${vid}&no-intro=1&v=${Date.now()}`, { waitUntil: "networkidle" });
      await tallPage.waitForTimeout(150);
      const actualVibe = await tallPage.evaluate(() => document.documentElement.dataset.vibe);
      if (actualVibe !== vid) {
        errors.push(`[Vibe] ?vibe=${vid} resulted in dataset.vibe="${actualVibe}"`);
      } else {
        console.log(`[verify-live] ?vibe=${vid} dataset.vibe PASSED`);
      }
    }
    await tallCtx.close();

    // --- DESKTOP VIEWPORT FIT & NON-HALFWAY CHECK (1440x820 realistic MacBook viewport) ---
    const macCtx = await browser.newContext({ viewport: { width: 1440, height: 820 } });
    const macPage = await macCtx.newPage();
    macPage.on("pageerror", (e) => errors.push(`[MacBook pageerror] ${e.message}`));
    await macPage.goto(`${joinUrl(baseUrl, "/")}?no-intro=1&v=${Date.now()}`, { waitUntil: "networkidle" });
    await macPage.waitForTimeout(300);

    const pinFit = await macPage.evaluate(async () => {
      const pin = document.querySelector("[data-spotlight-pin='true']");
      if (!pin) return { ok: false, reason: "missing [data-spotlight-pin]" };

      const pinSpacer = pin.closest(".pin-spacer") || pin;
      const spacerRect = pinSpacer.getBoundingClientRect();
      const targetCenterY = (64 + window.innerHeight) / 2;
      const startScroll = spacerRect.top + window.scrollY + pin.getBoundingClientRect().height / 2 - targetCenterY;
      window.scrollTo(0, startScroll + 180);
      await new Promise((r) => setTimeout(r, 450));

      const rect = pin.getBoundingClientRect();
      const chapterCards = Array.from(document.querySelectorAll("[data-core-spotlight='true'] [data-spotlight-slug]"));
      const overflowCards = chapterCards
        .filter((el) => el.scrollWidth > el.clientWidth + 2)
        .map((el) => el.getAttribute("data-spotlight-slug"));
      return {
        ok:
          rect.top >= 60 &&
          rect.bottom <= window.innerHeight &&
          document.documentElement.scrollWidth <= window.innerWidth + 1 &&
          overflowCards.length === 0,
        top: rect.top,
        bottom: rect.bottom,
        vh: window.innerHeight,
        overflowCards,
      };
    });
    if (!pinFit.ok) {
      errors.push(
        `[Desktop 1440x820] pinned CoreWorkSpotlight clipped: top=${pinFit.top?.toFixed(1)}, bottom=${pinFit.bottom?.toFixed(1)}, vh=${pinFit.vh}, overflowCards=${JSON.stringify(pinFit.overflowCards)}`
      );
    } else {
      console.log(
        `[verify-live] desktop 1440x820 viewport fit PASSED: top=${pinFit.top.toFixed(1)}px, bottom=${pinFit.bottom.toFixed(1)}px <= ${pinFit.vh}px, overflowCards=0`
      );
    }

    // Check 35% and 62% progress marks for strictly 1 visible stage and zero clip-path inset wipes
    for (const frac of [0.35, 0.62]) {
      const stageCheck = await macPage.evaluate(async (p) => {
        const pin = document.querySelector("[data-spotlight-pin='true']");
        const stages = Array.from(document.querySelectorAll("[data-core-spotlight='true'] [data-stage-slug]"));
        if (!pin || stages.length < 4) return { ok: false, reason: "missing stages" };
        const pinSpacer = pin.closest(".pin-spacer") || pin;
        const targetCenterY = (64 + window.innerHeight) / 2;
        const startY = pinSpacer.getBoundingClientRect().top + window.scrollY + pin.getBoundingClientRect().height / 2 - targetCenterY;
        const runway = Math.round(window.innerHeight * 0.68 * (stages.length - 1));
        window.scrollTo(0, startY + runway * p);
        await new Promise((r) => setTimeout(r, 520));

        const states = stages.map((el) => {
          const cs = getComputedStyle(el);
          return {
            slug: el.getAttribute("data-stage-slug"),
            opacity: parseFloat(cs.opacity),
            clipPath: cs.clipPath,
          };
        });
        const fullVisible = states.filter((s) => s.opacity > 0.95);
        const hidden = states.filter((s) => s.opacity < 0.05);
        const clipped = states.filter((s) => s.clipPath && s.clipPath.includes("inset("));
        return {
          ok: fullVisible.length === 1 && hidden.length === stages.length - 1 && clipped.length === 0,
          active: fullVisible.map((s) => s.slug),
          states,
          clippedCount: clipped.length,
        };
      }, frac);

      if (!stageCheck.ok) {
        errors.push(
          `[Desktop 1440x820] mid-scroll (${Math.round(frac * 100)}%) state check failed: ${JSON.stringify(stageCheck)}`
        );
      } else {
        console.log(
          `[verify-live] desktop 1440x820 non-halfway (${Math.round(frac * 100)}%) PASSED: active=${stageCheck.active[0]}, clipped=0`
        );
      }
    }
    await macCtx.close();

    // --- MOBILE (390x844, touch) ---
    const mCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const mp = await mCtx.newPage();
    mp.on("console", (m) => {
      if (m.type() === "error") errors.push(`[Mobile console] ${m.text()}`);
    });
    mp.on("pageerror", (e) => errors.push(`[Mobile pageerror] ${e.message}`));
    mp.on("response", (r) => {
      if (r.status() >= 400 && r.url().startsWith(origin)) {
        errors.push(`[Mobile HTTP ${r.status()}] ${r.url()}`);
      }
    });

    for (const route of ROUTES) {
      const target = `${joinUrl(baseUrl, route)}?v=${Date.now()}`;
      const res = await mp.goto(target, { waitUntil: "networkidle" });
      if (!res || res.status() !== 200) {
        errors.push(`[Mobile] ${route} returned ${res ? res.status() : "no response"}`);
        continue;
      }
      await mp.waitForTimeout(200);
      const overflow = await mp.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      if (overflow) errors.push(`[Mobile] horizontal overflow on ${route}`);

      if (route === "/contact/") {
        const taBox = await mp.evaluate(() => {
          const ta = document.querySelector("[data-live-contact-form='true'] textarea");
          if (!ta) return null;
          const r = ta.getBoundingClientRect();
          return { w: r.width, h: r.height, right: r.right };
        });
        if (!taBox || taBox.w < 260 || taBox.h < 96 || taBox.right > 390) {
          errors.push(`[Mobile /contact/] quick note textarea fit failed: ${JSON.stringify(taBox)}`);
        } else {
          console.log(`[verify-live] mobile /contact/ textarea fit PASSED (${Math.round(taBox.w)}x${Math.round(taBox.h)}, right=${Math.round(taBox.right)}px)`);
        }
      }

      if (route === "/" || route === "/contact/" || route === "/links/") {
        const copyCheck = await mp.evaluate(() => {
          const txt = document.body.innerText.toLowerCase();
          return {
            hasTelegram: txt.includes("telegram"),
            hasPlainEnglish: txt.includes("plain english") || txt.includes("plain-english"),
            hasEmDash: document.body.innerText.includes("\u2014") || document.title.includes("\u2014"),
          };
        });
        if (copyCheck.hasTelegram) errors.push(`[Mobile ${route}] found forbidden "telegram" copy`);
        if (copyCheck.hasPlainEnglish) errors.push(`[Mobile ${route}] found forbidden "plain english" copy`);
        if (copyCheck.hasEmDash) errors.push(`[Mobile ${route}] found forbidden em dash`);
      }

      if (route === "/work/qagent/" || route === "/work/fabric/") {
        const mobileInfoOk = await mp.evaluate(() => {
          const el = document.querySelector("[data-project-infographic='true']");
          const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
          return Boolean(el) && !overflow;
        });
        if (!mobileInfoOk) {
          errors.push(`[Mobile ${route}] ProjectInfographic missing or overflowed`);
        } else {
          console.log(`[verify-live] mobile ${route} ProjectInfographic PASSED`);
        }
      }

      if (route === "/") {
        const metaSha = await mp.locator('meta[name="build-sha"]').getAttribute("content");
        if (!shaMatches(metaSha, expectedSha)) {
          errors.push(`[Mobile] meta build-sha mismatch: got "${metaSha}", expected "${expectedSha}"`);
        } else {
          console.log(`[verify-live] mobile meta build-sha confirmed: ${metaSha}`);
        }
        const badgeOverlapsBloom = await mp.evaluate(() => {
          const bloom = document.querySelector("[data-palash-flower='true']")?.getBoundingClientRect();
          const h1 = document.querySelector("h1")?.getBoundingClientRect();
          if (!bloom || !h1) return { overlaps: false, flowerW: bloom ? Math.round(bloom.width) : 0 };
          const ox = Math.min(bloom.right, h1.right) - Math.max(bloom.left, h1.left);
          const oy = Math.min(bloom.bottom, h1.bottom) - Math.max(bloom.top, h1.top);
          return { overlaps: ox > 4 && oy > 4, flowerW: Math.round(bloom.width), glowCount: document.querySelectorAll("[data-palash-glow='true']").length };
        });
        if (badgeOverlapsBloom.overlaps) {
          errors.push(`[Mobile] hero Palash flower overlaps <h1> at 390px`);
        } else {
          console.log(`[verify-live] mobile hero bloom/h1 clearance confirmed (width=${badgeOverlapsBloom.flowerW}px, glows=${badgeOverlapsBloom.glowCount})`);
        }
        if (badgeOverlapsBloom.flowerW < 72) {
          errors.push(`[Mobile] hero Palash flower too small at 390px: ${badgeOverlapsBloom.flowerW}px (< 72px)`);
        }
        if (!badgeOverlapsBloom.glowCount || badgeOverlapsBloom.glowCount < 1) {
          errors.push(`[Mobile] missing visible Palash glow layer on /`);
        }

        // Check floating Contact Live sheet & roomy mobile textarea
        const trigger = mp.locator("[data-floating-contact-trigger='true']");
        if ((await trigger.count()) !== 1) {
          errors.push(`[Mobile] missing floating Contact Live button on /`);
        } else {
          await trigger.click();
          await mp.waitForTimeout(320);
          const taBox = await mp.evaluate(() => {
            const ta = document.querySelector("[data-floating-contact-sheet='true'] textarea");
            if (!ta) return null;
            const r = ta.getBoundingClientRect();
            return { w: r.width, h: r.height, right: r.right };
          });
          if (!taBox || taBox.w < 260 || taBox.h < 96 || taBox.right > 390) {
            errors.push(`[Mobile] floating Contact Live textarea fit failed: ${JSON.stringify(taBox)}`);
          } else {
            console.log(`[verify-live] mobile floating Contact Live textarea fit PASSED (${Math.round(taBox.w)}x${Math.round(taBox.h)}, right=${Math.round(taBox.right)}px)`);
          }
          await mp.locator("[data-floating-contact-sheet='true'] button[aria-label='Close Contact Live']").click();
          await mp.waitForTimeout(260);
        }

        const deltas = await mp.evaluate(async () => {
          const times = [];
          let last = performance.now();
          let active = true;
          const step = (now) => {
            if (!active) return;
            times.push(now - last);
            last = now;
            requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          for (let y = 0; y <= 1400; y += 200) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
          await new Promise((r) => setTimeout(r, 220));
          active = false;
          return times.slice(1);
        });
        const avg = deltas.length ? deltas.reduce((a, b) => a + b, 0) / deltas.length : 0;
        const max = deltas.length ? Math.max(...deltas) : 0;
        console.log(`[verify-live] mobile scroll rAF: count=${deltas.length}, avg=${avg.toFixed(1)}ms, max=${max.toFixed(1)}ms`);
        if (avg > 40) {
          errors.push(`[Mobile] scroll rAF average too slow: ${avg.toFixed(1)}ms`);
        }
      }
    }
    await mCtx.close();
  } finally {
    await browser.close();
  }

  if (errors.length > 0) {
    console.error("[verify-live] FAILED with errors:");
    for (const err of errors) console.error("  -", err);
    throw new Error(`${errors.length} live verification check(s) failed.`);
  }
  console.log("[verify-live] ALL desktop & mobile live checks PASSED.");
}

async function main() {
  const { url, expectedSha, timeoutSec } = parseArgs(process.argv.slice(2));
  console.log(`[verify-live] url=${url} expectedSha=${expectedSha || "(any)"} timeout=${timeoutSec}s`);
  await waitForBuildSha(url, expectedSha, timeoutSec);
  await checkStaticArtifacts(url);
  await runPlaywrightChecks(url, expectedSha);
}

main().catch((err) => {
  console.error("[verify-live] ERROR:", err.message || err);
  process.exit(1);
});
