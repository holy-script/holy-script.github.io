import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "assets", "infographics");
const CWEBP = fs.existsSync("/opt/homebrew/bin/cwebp") ? "/opt/homebrew/bin/cwebp" : "cwebp";

const C = {
  bg: "#140f0d",
  surface: "#1d1512",
  inset: "#261c17",
  elevated: "#31241e",
  grid: "#3a2a22",
  ink: "#f8f2ec",
  muted: "#b8a498",
  flame: "#ff531a",
  amber: "#ffb347",
  teal: "#2dd4bf",
};

const FONT_DISPLAY = `'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
const FONT_MONO = `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`;

const PROJECTS = [
  {
    slug: "enterprise-pharma-ai",
    code: "SYS-01",
    eyebrow: "ENTERPRISE AI WORKSPACE · ANONYMIZED",
    title: "Enterprise Pharma AI",
    subtitle: "Governed multi-agent analytics inside a strict AWS cloud boundary",
    before: "Static slide decks & manual queries",
    after: "Governed AI workspace with cited answers",
    nodes: [
      { step: "01", title: "AWS S3 Vault", subtitle: "Private enterprise docs", accent: "amber" },
      { step: "02", title: "FastAPI + LangGraph", subtitle: "Routed agent workflows", accent: "flame" },
      { step: "03", title: "AWS Bedrock", subtitle: "Zero-leak LLM boundary", accent: "amber" },
      { step: "04", title: "Cited Analytics UI", subtitle: "3 live AI modules", accent: "teal" },
    ],
    outcomes: [
      { value: "3 AI Modules Live", label: "Production workflows shipped", accent: "flame" },
      { value: "Governed AWS Boundary", label: "Strict cloud & VPC isolation", accent: "amber" },
      { value: "Auditable Citations", label: "Source-grounded every answer", accent: "teal" },
    ],
    footerNote: "Client-identifying details intentionally omitted · Architecture pattern verified",
  },
  {
    slug: "qagent",
    code: "SYS-02",
    eyebrow: "AUTONOMOUS QA ENGINE · OPEN SOURCE",
    title: "QAgent",
    subtitle: "Self-healing end-to-end testing with deterministic CI replay",
    before: "Brittle CSS selectors & slow vision loops",
    after: "Self-healing tests with ~300ms fast path",
    nodes: [
      { step: "01", title: "Markdown Plan + Vault", subtitle: "Plain-English specs", accent: "amber" },
      { step: "02", title: "Jev Fast Path (~300ms)", subtitle: "Cached target matching", accent: "teal" },
      { step: "03", title: "Claude Sonnet 4 Heal", subtitle: "Adaptive UI recovery", accent: "flame" },
      { step: "04", title: "CI Tape + Axe Audit", subtitle: "Replay & a11y gates", accent: "teal" },
    ],
    outcomes: [
      { value: "~300ms Step Targeting", label: "Fast path skips vision loops", accent: "teal" },
      { value: "Zero Leaked Secrets", label: "Vault-isolated test credentials", accent: "amber" },
      { value: "Deterministic CI Replay", label: "Repeatable tape + axe reports", accent: "flame" },
    ],
    footerNote: "github.com/holy-script/qagent · MIT Open Source",
  },
  {
    slug: "smarturlink",
    code: "SYS-03",
    eyebrow: "COMMERCIAL MULTI-TENANT SAAS",
    title: "SmartURLink",
    subtitle: "Internationalized link intelligence with database-enforced isolation",
    before: "Manual links & single-region tooling",
    after: "5-language commercial SaaS with billing",
    nodes: [
      { step: "01", title: "Next.js 5-Locale Edge", subtitle: "Localized web routing", accent: "flame" },
      { step: "02", title: "Supabase Postgres RLS", subtitle: "Tenant data isolation", accent: "teal" },
      { step: "03", title: "Stripe Webhooks", subtitle: "Idempotent subscriptions", accent: "amber" },
      { step: "04", title: "Live Analytics SaaS", subtitle: "Campaign telemetry", accent: "teal" },
    ],
    outcomes: [
      { value: "5 Languages Live", label: "Full i18n edge storefront", accent: "flame" },
      { value: "DB-Enforced Isolation", label: "Postgres RLS per tenant", accent: "teal" },
      { value: "Idempotent Billing", label: "Verified Stripe webhook sync", accent: "amber" },
    ],
    footerNote: "Production SaaS architecture · Next.js + Supabase + Stripe",
  },
  {
    slug: "fabric",
    code: "SYS-04",
    eyebrow: "PERSONAL OS & MCP TOOL SERVER",
    title: "The Fabric",
    subtitle: "Unified knowledge, schedule, and live agent tooling in one typed core",
    before: "Notes, calendar & agents in silos",
    after: "One typed AI workspace with 13 live tools",
    nodes: [
      { step: "01", title: "Notion + Cal + Telegram", subtitle: "Live context streams", accent: "amber" },
      { step: "02", title: "Bun + Firestore Core", subtitle: "Typed runtime engine", accent: "flame" },
      { step: "03", title: "13-Tool MCP Server", subtitle: "Agent-native protocol", accent: "teal" },
      { step: "04", title: "Live Cockpit + Agents", subtitle: "Command & automation", accent: "flame" },
    ],
    outcomes: [
      { value: "419+ Automated Tests", label: "Continuous contract coverage", accent: "teal" },
      { value: "13 Live AI Tools", label: "MCP-native agent surface", accent: "flame" },
      { value: "3,843+ Indexed Notes", label: "Searchable memory graph", accent: "amber" },
    ],
    footerNote: "Live MCP + Bun + Firestore operating layer",
  },
];

const OVERVIEW = {
  slug: "portfolio-overview",
  eyebrow: "SYSTEMS ARCHITECTURE PORTFOLIO",
  headline: "Palash Johri — Full-Stack & Agentic AI Engineer",
  subline:
    "Four production systems spanning governed cloud AI, self-healing QA, commercial SaaS, and MCP tooling.",
  pillars: [
    {
      code: "01",
      title: "Enterprise Pharma AI",
      tagline: "Governed AI workspace with cited answers",
      metric: "3 AI Modules · AWS Bedrock",
      stack: "S3 · FastAPI · LangGraph · Bedrock",
      accent: "amber",
    },
    {
      code: "02",
      title: "QAgent",
      tagline: "Self-healing tests with ~300ms fast path",
      metric: "~300ms Target · Zero Leaks",
      stack: "Playwright · Jev · Claude Sonnet 4",
      accent: "flame",
    },
    {
      code: "03",
      title: "SmartURLink",
      tagline: "5-language commercial SaaS with billing",
      metric: "5 Locales · Postgres RLS",
      stack: "Next.js · Supabase · Stripe",
      accent: "teal",
    },
    {
      code: "04",
      title: "The Fabric",
      tagline: "One typed AI workspace with 13 live tools",
      metric: "419+ Tests · 3,843+ Notes",
      stack: "Bun · Firestore · MCP Server",
      accent: "flame",
    },
  ],
  url: "holy-script.github.io",
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function accentColor(accent) {
  if (accent === "amber") return C.amber;
  if (accent === "teal") return C.teal;
  return C.flame;
}

function sharedDefs() {
  return `
  <defs>
    <radialGradient id="glow-flame" cx="15%" cy="8%" r="55%">
      <stop offset="0%" stop-color="${C.flame}" stop-opacity="0.18" />
      <stop offset="55%" stop-color="${C.flame}" stop-opacity="0.04" />
      <stop offset="100%" stop-color="${C.bg}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glow-teal" cx="88%" cy="88%" r="52%">
      <stop offset="0%" stop-color="${C.teal}" stop-opacity="0.14" />
      <stop offset="60%" stop-color="${C.teal}" stop-opacity="0.02" />
      <stop offset="100%" stop-color="${C.bg}" stop-opacity="0" />
    </radialGradient>
    <pattern id="dot-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.2" fill="${C.grid}" opacity="0.55" />
    </pattern>
    <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${C.amber}" />
      <stop offset="50%" stop-color="${C.flame}" />
      <stop offset="100%" stop-color="${C.teal}" />
    </linearGradient>
    <marker id="arrow-flame" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 1 1 L 8 5 L 1 9 z" fill="${C.flame}" />
    </marker>
    <marker id="arrow-teal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 1 1 L 8 5 L 1 9 z" fill="${C.teal}" />
    </marker>
  </defs>
  <style>
    .t-display { font-family: ${FONT_DISPLAY}; }
    .t-mono { font-family: ${FONT_MONO}; }
    .flow-packet { stroke-dasharray: 10 14; }
    .status-pulse { transform-box: fill-box; transform-origin: center; }
    @media (prefers-reduced-motion: no-preference) {
      .flow-packet { animation: dashMove 1.8s linear infinite; }
      .flow-packet-d1 { animation: dashMove 1.8s linear infinite 0.3s; }
      .flow-packet-d2 { animation: dashMove 1.8s linear infinite 0.6s; }
      .status-pulse { animation: pulseGlow 2.4s ease-in-out infinite; }
      .status-pulse-d1 { animation: pulseGlow 2.4s ease-in-out infinite 0.45s; }
      .status-pulse-d2 { animation: pulseGlow 2.4s ease-in-out infinite 0.9s; }
      .status-pulse-d3 { animation: pulseGlow 2.4s ease-in-out infinite 1.35s; }
    }
    @keyframes dashMove {
      from { stroke-dashoffset: 48; }
      to { stroke-dashoffset: 0; }
    }
    @keyframes pulseGlow {
      0%, 100% { opacity: 0.95; transform: scale(1); }
      50% { opacity: 0.35; transform: scale(1.65); }
    }
  </style>`;
}

function chromeFrame(codeLabel, footerLeft) {
  return `
  <rect width="1600" height="900" fill="${C.bg}" />
  <rect width="1600" height="900" fill="url(#dot-grid)" opacity="0.65" />
  <rect width="1600" height="900" fill="url(#glow-flame)" />
  <rect width="1600" height="900" fill="url(#glow-teal)" />
  <rect x="28" y="28" width="1544" height="844" rx="16" fill="none" stroke="${C.grid}" stroke-width="1.5" />
  <!-- Top Accent Rule -->
  <rect x="28" y="28" width="1544" height="4" rx="2" fill="url(#flow-grad)" opacity="0.85" />
  <!-- Corner Registration Marks -->
  <path d="M 48 64 L 48 48 L 64 48" fill="none" stroke="${C.flame}" stroke-width="2" />
  <path d="M 1552 64 L 1552 48 L 1536 48" fill="none" stroke="${C.teal}" stroke-width="2" />
  <path d="M 48 836 L 48 852 L 64 852" fill="none" stroke="${C.amber}" stroke-width="2" />
  <path d="M 1552 836 L 1552 852 L 1536 852" fill="none" stroke="${C.flame}" stroke-width="2" />
  <!-- Footer Bar -->
  <line x1="72" y1="816" x2="1528" y2="816" stroke="${C.grid}" stroke-width="1" />
  <text x="72" y="846" class="t-mono" font-size="14" fill="${C.muted}" letter-spacing="0.4">${esc(footerLeft)}</text>
  <text x="1528" y="846" text-anchor="end" class="t-mono" font-size="14" font-weight="600" fill="${C.ink}" letter-spacing="0.8">holy-script.github.io · ${esc(codeLabel)}</text>`;
}

function renderProjectSvg(spec) {
  const nodeW = 310;
  const nodeH = 186;
  const gap = 72;
  const startX = 72;
  const nodeY = 398;

  const nodesSvg = spec.nodes
    .map((node, i) => {
      const x = startX + i * (nodeW + gap);
      const col = accentColor(node.accent);
      const pulseClass = i === 0 ? "status-pulse" : `status-pulse status-pulse-d${i}`;
      const cx = x + nodeW / 2;
      const connector =
        i < 3
          ? (() => {
              const x1 = x + nodeW + 6;
              const x2 = x + nodeW + gap - 10;
              const cy = nodeY + nodeH / 2;
              const flowCls = i === 0 ? "flow-packet" : `flow-packet flow-packet-d${i}`;
              const arrow = i === 2 ? "url(#arrow-teal)" : "url(#arrow-flame)";
              const strokeCol = i === 2 ? C.teal : C.flame;
              return `
  <line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="${C.grid}" stroke-width="3" />
  <line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="${strokeCol}" stroke-width="3" class="${flowCls}" marker-end="${arrow}" />`;
            })()
          : "";

      return `
  <g>
    <rect x="${x}" y="${nodeY}" width="${nodeW}" height="${nodeH}" rx="12" fill="${C.surface}" stroke="${C.grid}" stroke-width="1.5" />
    <rect x="${x}" y="${nodeY}" width="${nodeW}" height="5" rx="2.5" fill="${col}" />
    <rect x="${x + 22}" y="${nodeY + 26}" width="54" height="28" rx="6" fill="${C.inset}" stroke="${col}" stroke-width="1" stroke-opacity="0.7" />
    <text x="${x + 49}" y="${nodeY + 45}" text-anchor="middle" class="t-mono" font-size="13" font-weight="700" fill="${col}">${esc(node.step)}</text>
    <circle cx="${x + nodeW - 30}" cy="${nodeY + 40}" r="5.5" fill="${col}" opacity="0.28" class="${pulseClass}" />
    <circle cx="${x + nodeW - 30}" cy="${nodeY + 40}" r="5" fill="${col}" />
    <text x="${cx}" y="${nodeY + 104}" text-anchor="middle" class="t-display" font-size="22" font-weight="700" fill="${C.ink}">${esc(node.title)}</text>
    <text x="${cx}" y="${nodeY + 138}" text-anchor="middle" class="t-mono" font-size="15" fill="${C.muted}">${esc(node.subtitle)}</text>
    <line x1="${x + 28}" y1="${nodeY + 158}" x2="${x + nodeW - 28}" y2="${nodeY + 158}" stroke="${C.grid}" stroke-width="1" opacity="0.6" />
  </g>${connector}`;
    })
    .join("");

  const outW = 464;
  const outH = 122;
  const outGap = 32;
  const outY = 646;

  const outcomesSvg = spec.outcomes
    .map((out, i) => {
      const x = 72 + i * (outW + outGap);
      const col = accentColor(out.accent);
      return `
  <g>
    <rect x="${x}" y="${outY}" width="${outW}" height="${outH}" rx="12" fill="${C.inset}" stroke="${C.grid}" stroke-width="1.5" />
    <rect x="${x}" y="${outY + 20}" width="5" height="${outH - 40}" rx="2.5" fill="${col}" />
    <text x="${x + 28}" y="${outY + 54}" class="t-display" font-size="27" font-weight="700" fill="${C.ink}">${esc(out.value)}</text>
    <text x="${x + 28}" y="${outY + 88}" class="t-mono" font-size="15" fill="${C.muted}">${esc(out.label)}</text>
  </g>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" role="img" aria-label="${esc(spec.title)} — ${esc(spec.subtitle)}">
  ${sharedDefs()}
  ${chromeFrame(spec.code, spec.footerNote)}

  <!-- Header -->
  <rect x="72" y="70" width="380" height="32" rx="6" fill="${C.inset}" stroke="${C.grid}" stroke-width="1" />
  <circle cx="92" cy="86" r="4.5" fill="${C.flame}" />
  <text x="108" y="91" class="t-mono" font-size="13" font-weight="700" fill="${C.amber}" letter-spacing="1.2">${esc(spec.eyebrow)}</text>

  <text x="72" y="162" class="t-display" font-size="56" font-weight="700" fill="${C.ink}" letter-spacing="-1.4">${esc(spec.title)}</text>
  <text x="72" y="204" class="t-display" font-size="22" font-weight="500" fill="${C.muted}">${esc(spec.subtitle)}</text>

  <!-- Right System Tag -->
  <rect x="1376" y="74" width="152" height="44" rx="8" fill="${C.surface}" stroke="${C.grid}" stroke-width="1.5" />
  <text x="1452" y="102" text-anchor="middle" class="t-mono" font-size="16" font-weight="700" fill="${C.teal}" letter-spacing="1.4">${esc(spec.code)}</text>

  <!-- Before -> After Strip -->
  <g>
    <rect x="72" y="240" width="668" height="92" rx="12" fill="${C.surface}" stroke="${C.grid}" stroke-width="1.5" />
    <rect x="72" y="240" width="6" height="92" rx="3" fill="${C.amber}" opacity="0.85" />
    <text x="102" y="272" class="t-mono" font-size="13" font-weight="700" fill="${C.amber}" letter-spacing="1.5">BEFORE</text>
    <text x="102" y="308" class="t-display" font-size="23" font-weight="600" fill="${C.muted}">${esc(spec.before)}</text>

    <!-- Connector Arrow -->
    <line x1="752" y1="286" x2="844" y2="286" stroke="${C.grid}" stroke-width="3" />
    <line x1="752" y1="286" x2="844" y2="286" stroke="${C.teal}" stroke-width="3" class="flow-packet" marker-end="url(#arrow-teal)" />

    <rect x="860" y="240" width="668" height="92" rx="12" fill="${C.elevated}" stroke="${C.teal}" stroke-width="1.5" stroke-opacity="0.7" />
    <rect x="860" y="240" width="6" height="92" rx="3" fill="${C.teal}" />
    <text x="890" y="272" class="t-mono" font-size="13" font-weight="700" fill="${C.teal}" letter-spacing="1.5">SHIPPED OUTCOME</text>
    <text x="890" y="308" class="t-display" font-size="23" font-weight="700" fill="${C.ink}">${esc(spec.after)}</text>
  </g>

  <!-- Flow Section Label -->
  <text x="72" y="376" class="t-mono" font-size="13" font-weight="700" fill="${C.muted}" letter-spacing="1.6">SYSTEM ARCHITECTURE FLOW · 4 STAGES</text>
  <text x="1528" y="376" text-anchor="end" class="t-mono" font-size="13" fill="${C.teal}" letter-spacing="1.2">LIVE DATA PATH</text>

  <!-- 4-Node Flow -->
  ${nodesSvg}

  <!-- Outcomes Label -->
  <text x="72" y="626" class="t-mono" font-size="13" font-weight="700" fill="${C.muted}" letter-spacing="1.6">VERIFIED IMPACT</text>

  <!-- 3 Outcome Tiles -->
  ${outcomesSvg}
</svg>
`;
}

function renderOverviewSvg(spec) {
  const cardW = 708;
  const cardH = 228;
  const colGap = 40;
  const rowGap = 32;
  const startX = 72;
  const startY = 266;

  const cardsSvg = spec.pillars
    .map((pillar, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = startX + col * (cardW + colGap);
      const y = startY + row * (cardH + rowGap);
      const ac = accentColor(pillar.accent);
      const pulseClass = i === 0 ? "status-pulse" : `status-pulse status-pulse-d${i}`;
      return `
  <g>
    <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="14" fill="${C.surface}" stroke="${C.grid}" stroke-width="1.5" />
    <rect x="${x}" y="${y}" width="${cardW}" height="5" rx="2.5" fill="${ac}" />
    <rect x="${x + 28}" y="${y + 28}" width="58" height="30" rx="6" fill="${C.inset}" stroke="${ac}" stroke-width="1" stroke-opacity="0.7" />
    <text x="${x + 57}" y="${y + 48}" text-anchor="middle" class="t-mono" font-size="14" font-weight="700" fill="${ac}">${esc(pillar.code)}</text>
    <rect x="${x + cardW - 284}" y="${y + 28}" width="256" height="30" rx="6" fill="${C.inset}" stroke="${C.grid}" stroke-width="1" />
    <circle cx="${x + cardW - 266}" cy="${y + 43}" r="4.5" fill="${ac}" opacity="0.3" class="${pulseClass}" />
    <circle cx="${x + cardW - 266}" cy="${y + 43}" r="4" fill="${ac}" />
    <text x="${x + cardW - 252}" y="${y + 48}" class="t-mono" font-size="13" font-weight="700" fill="${C.ink}">${esc(pillar.metric)}</text>

    <text x="${x + 28}" y="${y + 114}" class="t-display" font-size="34" font-weight="700" fill="${C.ink}">${esc(pillar.title)}</text>
    <text x="${x + 28}" y="${y + 150}" class="t-display" font-size="20" font-weight="500" fill="${C.muted}">${esc(pillar.tagline)}</text>

    <line x1="${x + 28}" y1="${y + 178}" x2="${x + cardW - 28}" y2="${y + 178}" stroke="${C.grid}" stroke-width="1" />
    <text x="${x + 28}" y="${y + 206}" class="t-mono" font-size="14" fill="${ac}">${esc(pillar.stack)}</text>
  </g>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" role="img" aria-label="${esc(spec.headline)}">
  ${sharedDefs()}
  ${chromeFrame("OVERVIEW", "Production AI Systems · Self-Healing QA · Multi-Tenant SaaS · MCP Tooling")}

  <!-- Header -->
  <rect x="72" y="70" width="356" height="32" rx="6" fill="${C.inset}" stroke="${C.grid}" stroke-width="1" />
  <circle cx="92" cy="86" r="4.5" fill="${C.teal}" />
  <text x="108" y="91" class="t-mono" font-size="13" font-weight="700" fill="${C.teal}" letter-spacing="1.2">${esc(spec.eyebrow)}</text>

  <text x="72" y="160" class="t-display" font-size="48" font-weight="700" fill="${C.ink}" letter-spacing="-1.2">${esc(spec.headline)}</text>
  <text x="72" y="206" class="t-display" font-size="21" font-weight="500" fill="${C.muted}">${esc(spec.subline)}</text>

  <!-- Subtle Horizontal Connecting Flow Spine behind Bento -->
  <line x1="780" y1="380" x2="820" y2="380" stroke="${C.flame}" stroke-width="3" class="flow-packet" />
  <line x1="780" y1="640" x2="820" y2="640" stroke="${C.teal}" stroke-width="3" class="flow-packet flow-packet-d1" />

  <!-- 2x2 System Pillars Bento -->
  ${cardsSvg}

  <!-- Bottom Highlight Strip -->
  <rect x="72" y="766" width="1456" height="34" rx="8" fill="${C.inset}" stroke="${C.grid}" stroke-width="1" opacity="0.9" />
  <text x="800" y="788" text-anchor="middle" class="t-mono" font-size="14" font-weight="600" fill="${C.muted}" letter-spacing="0.8">
    EXPLORE INTERACTIVE CASE STUDIES &amp; LIVE DEMOS AT  <tspan fill="${C.amber}">${esc(spec.url)}</tspan>
  </text>
</svg>
`;
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const svgFiles = [];

  for (const spec of PROJECTS) {
    const outPath = path.join(OUT_DIR, `${spec.slug}-infographic.svg`);
    const markup = renderProjectSvg(spec);
    if (markup.includes("<script")) {
      throw new Error(`Security check failed: <script> tag found in ${spec.slug}`);
    }
    if (markup.includes("var(--")) {
      throw new Error(`Portability check failed: CSS var() found in ${spec.slug}`);
    }
    fs.writeFileSync(outPath, markup, "utf8");
    svgFiles.push(outPath);
    console.log(`[generate-infographics] SVG OK: ${path.basename(outPath)} (${markup.length} bytes)`);
  }

  const overviewPath = path.join(OUT_DIR, `${OVERVIEW.slug}-infographic.svg`);
  const overviewMarkup = renderOverviewSvg(OVERVIEW);
  fs.writeFileSync(overviewPath, overviewMarkup, "utf8");
  svgFiles.push(overviewPath);
  console.log(`[generate-infographics] SVG OK: ${path.basename(overviewPath)} (${overviewMarkup.length} bytes)`);

  // Render PNGs with Python Playwright
  const renderer = path.join(ROOT, "scripts", "render_infographics.py");
  execFileSync("python3", [renderer, ...svgFiles], { stdio: "inherit" });

  // Convert PNGs -> WebP (< 120 KB)
  for (const svgPath of svgFiles) {
    const pngPath = svgPath.replace(/\.svg$/, ".png");
    const webpPath = svgPath.replace(/\.svg$/, ".webp");
    execFileSync(CWEBP, ["-q", "82", "-m", "6", pngPath, "-o", webpPath], { stdio: "pipe" });
    const sizeKb = (fs.statSync(webpPath).size / 1024).toFixed(1);
    console.log(`[generate-infographics] WEBP OK: ${path.basename(webpPath)} (${sizeKb} KB)`);
  }
}

main();
