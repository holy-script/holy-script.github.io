export type ThemeMode = "dark" | "light";
export type BloomSlotId = "hero" | "work" | "about" | "footer";
export type AuraLevel = "soft" | "rich" | "off";

export interface FlowerAsset {
  id: number;
  src: string;
  width: number;
  height: number;
  label: string;
}

export const FLOWERS: FlowerAsset[] = [
  { id: 1, src: "/assets/flowers/01.webp", width: 960, height: 751, label: "Palash Canopy" },
  { id: 2, src: "/assets/flowers/02.webp", width: 960, height: 914, label: "Palash Cluster" },
  { id: 3, src: "/assets/flowers/03.webp", width: 960, height: 627, label: "Palash Branch" },
  { id: 4, src: "/assets/flowers/04.webp", width: 864, height: 960, label: "Palash Crown" },
  { id: 5, src: "/assets/flowers/05.webp", width: 592, height: 960, label: "Single Flame" },
  { id: 6, src: "/assets/flowers/06.webp", width: 548, height: 960, label: "Backlit Raceme" },
  { id: 7, src: "/assets/flowers/07.webp", width: 468, height: 960, label: "Butea Spire" },
  { id: 8, src: "/assets/flowers/08.webp", width: 960, height: 953, label: "Palash Wreath" },
  { id: 9, src: "/assets/flowers/09.webp", width: 792, height: 960, label: "Spring Bloom" },
  { id: 10, src: "/assets/flowers/10.webp", width: 565, height: 960, label: "Sacred Flame" },
];

export type BloomSlotsMap = Record<BloomSlotId, number | null>;

export const DEFAULT_BLOOM_SLOTS: BloomSlotsMap = {
  hero: 1,
  work: 4,
  about: 7,
  footer: 3,
};

export const BLOOM_SLOT_META: { id: BloomSlotId; label: string; location: string }[] = [
  { id: "hero", label: "Hero", location: "Home (/) upper-right corner" },
  { id: "work", label: "Work", location: "/work index header accent" },
  { id: "about", label: "About", location: "/about corner (away from portrait)" },
  { id: "footer", label: "Footer", location: "Global footer corner" },
];

export const IDENTITY = {
  name: "Palash Johri",
  monogram: "[P]",
  domain: "holyscript.tech",
  domainUrl: "https://holyscript.tech",
  email: "palashjohricool@gmail.com",
  phone: "+91 9559268346",
  location: "Hyderabad, India (IST)",
  shortLocation: "HYD · IST",
  availability: "Open to select staff / AI systems builds",
  githubHandle: "@holy-script",
  githubUrl: "https://github.com/holy-script",
  linkedinHandle: "/in/palash-johri-3301",
  linkedinUrl: "https://www.linkedin.com/in/palash-johri-3301/",
  devpostHandle: "@holy-script",
  devpostUrl: "https://devpost.com/holy-script",
  roleTitle: "Full-Stack & AI Systems Engineer",
  heroSubline:
    "Building autonomous AI agents, reverse-engineered hardware telemetry, and production full-stack systems.",
};

export const CORE_STACK = [
  "Next.js",
  "TypeScript",
  "React",
  "Python",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "AWS Bedrock",
  "MCP",
  "PostgreSQL",
  "Redis",
  "Supabase",
  "Playwright",
  "BLE",
];

export interface JuicyKpiMetric {
  id: string;
  label: string;
  valueText: string;
  percent: number;
  detail: string;
}

export const HOME_JUICY_KPIS: JuicyKpiMetric[] = [
  {
    id: "fabric",
    label: "Fabric OS Suite",
    valueText: "419+ Tests",
    percent: 96,
    detail: "0 failures • 13 MCP tools • 3,843+ KB nodes",
  },
  {
    id: "openfoci",
    label: "OpenFOCI BLE DSP",
    valueText: "10 Hz",
    percent: 88,
    detail: "WeChat AirSync (0xFEE7) • CoreBluetooth • PyPI v0.1.1",
  },
  {
    id: "qagent",
    label: "QAgent System-1",
    valueText: "~300ms",
    percent: 78,
    detail: "Jev fast DOM router + Bedrock Claude Sonnet 4 recovery",
  },
  {
    id: "smarturlink",
    label: "SmartURLink SaaS",
    valueText: "5 Locales",
    percent: 92,
    detail: "Stripe billing • Supabase RLS • Production i18n",
  },
];

export interface TerminalTab {
  id: string;
  label: string;
  command: string;
  lines: { prefix: string; text: string; tone: "teal" | "amber" | "flame" | "muted" }[];
  footerLeft: string;
  footerRight: string;
}

export const TERMINAL_TABS: TerminalTab[] = [
  {
    id: "fabric",
    label: "fabric",
    command: "fabric mcp --status",
    lines: [
      { prefix: ">", text: "13 MCP tools online • 3,843+ knowledge nodes", tone: "teal" },
      { prefix: ">", text: "419+ tests passing • 0 failures • CI clean", tone: "amber" },
      { prefix: ">", text: "4F governor + Dynamic Island OLED HUD synced", tone: "flame" },
    ],
    footerLeft: "MESH_STATE: ACTIVE",
    footerRight: "BUN + TS 5.6",
  },
  {
    id: "openfoci",
    label: "openfoci",
    command: "openfoci stream --ble 0xFEE7",
    lines: [
      { prefix: ">", text: "WeChat AirSync auth OK (MD5 WriteKey handshake)", tone: "teal" },
      { prefix: ">", text: "10 Hz diaphragmatic DSP • CoreBluetooth active", tone: "amber" },
      { prefix: ">", text: "Mind Orb WebGL synced • MQTT discovery live", tone: "flame" },
    ],
    footerLeft: "GATT: 0xFEE7",
    footerRight: "PYPI v0.1.1",
  },
  {
    id: "qagent",
    label: "qagent",
    command: "qagent run --mode hybrid",
    lines: [
      { prefix: ">", text: "System 1: Jev (~300ms DOM target matching)", tone: "teal" },
      { prefix: ">", text: "System 2: Claude Sonnet 4 (AWS Bedrock) • Ready", tone: "amber" },
      { prefix: ">", text: "Pinned Chromium + Fernet masking + Axe a11y", tone: "flame" },
    ],
    footerLeft: "GRAPH: @XYFLOW",
    footerRight: "SSE STREAM",
  },
];

export type ProjectCategory = "AI Systems" | "Hardware & DSP" | "Full-Stack SaaS";

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  protocol: string;
  responsibility: string;
  tone?: "flame" | "teal" | "amber";
}

export interface ArchEdge {
  from: string;
  to: string;
  label: string;
}

export interface ProjectTradeoff {
  decision: string;
  rationale: string;
}

export interface CaseStudy {
  slug: "fabric" | "openfoci" | "qagent" | "smarturlink" | "secondbeat";
  code: string;
  category: ProjectCategory;
  tag: string;
  title: string;
  tagline: string;
  badge: string;
  timeframe: string;
  featured: boolean;
  summary: string;
  problem: string;
  architectureSummary: string;
  impactSummary: string;
  stack: string[];
  links: { label: string; href: string }[];
  kpis: JuicyKpiMetric[];
  nodes: ArchNode[];
  edges: ArchEdge[];
  tradeoffs: ProjectTradeoff[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "fabric",
    code: "SYS-01",
    category: "AI Systems",
    tag: "CYBERNETIC META-OS",
    title: "The Fabric (4F Meta-OS)",
    tagline: "Personal cybernetic OS, 13-tool MCP server & 3,843+ node knowledge graph.",
    badge: "419+ TESTS // 13 MCP TOOLS",
    timeframe: "2024 – Present",
    featured: true,
    summary:
      "Cybernetic personal OS uniting FOCI wearable bio-telemetry, macOS ambient daemons, Telegram bot, Dynamic Island OLED HUD, a 3,843+ node Barnes-Hut force-directed knowledge graph, 13-tool MCP server, and 419+ passing tests.",
    problem:
      "Personal knowledge vaults, wearable respiration streams, calendar allocations, and agentic workflows lived across disconnected tools with zero shared state or real-time governance.",
    architectureSummary:
      "Unified Bun/TypeScript event bus bridging ambient macOS & FOCI BLE daemons into Firestore and a 13-tool Model Context Protocol (MCP) server, surfacing live state through a Next.js cockpit, Dynamic Island OLED HUD, and Barnes-Hut knowledge constellation.",
    impactSummary:
      "3,843+ indexed knowledge nodes, 13 callable MCP tools used by coding agents, and 419+ automated tests passing with zero failures.",
    stack: ["TypeScript", "Bun", "Next.js", "MCP", "Firestore", "Gemini 2.5"],
    links: [
      { label: "GitHub /fabric", href: "https://github.com/holy-script/fabric" },
      { label: "Live Cockpit", href: "https://fabric-one-sage.vercel.app" },
    ],
    kpis: [
      {
        id: "fabric-tests",
        label: "Automated Test Coverage",
        valueText: "419+ Passing",
        percent: 96,
        detail: "Verified suite across daemons, MCP tools, and state transitions",
      },
      {
        id: "fabric-kb",
        label: "Knowledge Vault Synapses",
        valueText: "3,843+ Nodes",
        percent: 91,
        detail: "Barnes-Hut force-directed graph indexed for hybrid search",
      },
      {
        id: "fabric-mcp",
        label: "Agentic Surface Area",
        valueText: "13 MCP Tools",
        percent: 85,
        detail: "Direct telemetry, council convening, web research & calendar control",
      },
    ],
    nodes: [
      {
        id: "daemons",
        label: "Ambient Daemons",
        sublabel: "macOS • FOCI BLE • TG",
        x: 70,
        y: 80,
        protocol: "IPC / CoreBluetooth / Telegram Bot API",
        responsibility:
          "Collects active window context, FOCI breath coherence, and saved media streams without manual logging.",
        tone: "amber",
      },
      {
        id: "bus",
        label: "4F Cybernetic Core",
        sublabel: "Bun + Firestore + HTN",
        x: 310,
        y: 80,
        protocol: "TypeScript Event Bus + Firestore Sync",
        responsibility:
          "Evaluates Focus, Facts, Funds, and Feedback vectors against hierarchical task DAGs and Aristotelian balance rules.",
        tone: "flame",
      },
      {
        id: "mcp",
        label: "MCP Server",
        sublabel: "13 Exposed Tools",
        x: 550,
        y: 45,
        protocol: "Model Context Protocol (stdio / SSE)",
        responsibility:
          "Lets external AI coding agents query the 3,843+ node knowledge vault, inspect live biometrics, and dispatch notifications.",
        tone: "teal",
      },
      {
        id: "hud",
        label: "Smart Surfaces",
        sublabel: "Cockpit + Dynamic Island",
        x: 550,
        y: 135,
        protocol: "Next.js App Router + WebGL",
        responsibility:
          "Renders the 6-tab cockpit, Barnes-Hut knowledge graph, and OLED Dynamic Island respiration wave HUD.",
        tone: "flame",
      },
    ],
    edges: [
      { from: "daemons", to: "bus", label: "telemetry" },
      { from: "bus", to: "mcp", label: "13 tools" },
      { from: "bus", to: "hud", label: "live state" },
    ],
    tradeoffs: [
      {
        decision: "Model Context Protocol (MCP) over bespoke REST webhooks for agent integration",
        rationale:
          "MCP gave Antigravity, Claude Code, and Cursor native typed tool discovery with zero per-client glue code.",
      },
      {
        decision: "Barnes-Hut spatial approximation for the knowledge constellation",
        rationale:
          "O(n log n) force simulation keeps interactive panning smooth past 3,800+ nodes without starving the main thread.",
      },
    ],
  },
  {
    slug: "openfoci",
    code: "SYS-02",
    category: "Hardware & DSP",
    tag: "HARDWARE REVERSE-ENGINEERING",
    title: "OpenFOCI",
    tagline: "Right-to-repair open-source BLE driver & 10 Hz respiration DSP (PyPI v0.1.1).",
    badge: "PYPI v0.1.1 // 10 HZ BLE DSP",
    timeframe: "2025 – Present",
    featured: true,
    summary:
      "Right-to-repair open-source BLE driver reverse-engineering the WeChat AirSync (0xFEE7) GATT profile and MD5 WriteKey handshake to revive orphaned Tinylogics FOCI wearables. Streams 10 Hz diaphragmatic respiration DSP to a Three.js Mind Orb cockpit & MQTT/Home Assistant.",
    problem:
      "Following Tinylogics Ltd's dissolution in 2025, vendor auth servers went dark and the mobile app disappeared — stranding functional waist-worn FOCI hardware behind a cloud login gate.",
    architectureSummary:
      "Clean-room Python/Bleak GATT driver implementing 20-byte MTU AirSync packet framing and MD5(UID + salt + reversed_mac)[:4] WriteKey derivation, feeding a 10 Hz rolling bandpass respiration analyzer, SQLite/CSV sinks, MQTT discovery, and a Mind Orb WebGL cockpit.",
    impactSummary:
      "Published as openfoci v0.1.1 on PyPI with 15 passing tests, full offline synthetic emulator, and local-first Mind Orb biofeedback.",
    stack: ["Python", "BLE / CoreBluetooth", "Next.js", "Three.js", "SQLite", "MQTT"],
    links: [
      { label: "GitHub /OpenFOCI", href: "https://github.com/holy-script/OpenFOCI" },
      { label: "PyPI openfoci", href: "https://pypi.org/project/openfoci/" },
    ],
    kpis: [
      {
        id: "foci-rate",
        label: "Respiration Stream Cadence",
        valueText: "10 Hz DSP",
        percent: 90,
        detail: "Real-time diaphragmatic excursion & zero-crossing BPM window",
      },
      {
        id: "foci-auth",
        label: "AirSync Protocol Recovery",
        valueText: "100% Local",
        percent: 100,
        detail: "Zero vendor cloud dependency via MD5 WriteKey + CRC32 framing",
      },
      {
        id: "foci-tests",
        label: "Driver & Emulator Tests",
        valueText: "15 Passing",
        percent: 82,
        detail: "Covers MTU slicing, checksum framing & synthetic harmonic generator",
      },
    ],
    nodes: [
      {
        id: "soc",
        label: "DA14580 Wearable",
        sublabel: "GATT 0xFEE7 AirSync",
        x: 70,
        y: 80,
        protocol: "BLE 4.0 / 20-byte MTU",
        responsibility:
          "Runs on-device Cortex-M0 DSP and advertises WeChat AirSync challenge-response packets over BLE.",
        tone: "amber",
      },
      {
        id: "driver",
        label: "OpenFOCI Core",
        sublabel: "MD5 WriteKey + DSP",
        x: 310,
        y: 80,
        protocol: "Python Asyncio / CoreBluetooth",
        responsibility:
          "Completes AirSync handshake, reassembles 10 Hz waveforms, and runs 60-second rolling peak/trough coherence analysis.",
        tone: "flame",
      },
      {
        id: "sinks",
        label: "Local Persistence",
        sublabel: "SQLite • CSV • MQTT",
        x: 550,
        y: 45,
        protocol: "SQLite WAL + MQTT Discovery",
        responsibility:
          "Logs session waveforms locally and publishes autonomic state shifts directly to Home Assistant.",
        tone: "teal",
      },
      {
        id: "orb",
        label: "Mind Orb Cockpit",
        sublabel: "WebGL / Next.js HUD",
        x: 550,
        y: 135,
        protocol: "WebSocket / WebGL2",
        responsibility:
          "Maps real-time lung excursion and respiratory coherence onto an interactive shader-driven Mind Orb.",
        tone: "flame",
      },
    ],
    edges: [
      { from: "soc", to: "driver", label: "0xFEE7" },
      { from: "driver", to: "sinks", label: "persist" },
      { from: "driver", to: "orb", label: "10 Hz" },
    ],
    tradeoffs: [
      {
        decision: "Built-in synthetic harmonic emulator alongside physical Bleak driver",
        rationale:
          "Enables deterministic CI tests and frontend Mind Orb iteration without requiring hardware strapped on during every run.",
      },
      {
        decision: "20-byte strict MTU packet slicing in pure Python",
        rationale:
          "Avoids CoreBluetooth/BlueZ buffer drops across macOS and Linux adapters on older BLE 4.0 peripherals.",
      },
    ],
  },
  {
    slug: "qagent",
    code: "SYS-03",
    category: "AI Systems",
    tag: "DUAL-ENGINE QA AGENT",
    title: "QAgent",
    tagline: "Self-healing E2E browser QA agent with ~300ms Jev + Bedrock Claude Sonnet 4.",
    badge: "~300MS JEV + BEDROCK SONNET 4",
    timeframe: "2025 – Present",
    featured: true,
    summary:
      "Autonomous self-healing E2E browser QA agent using dual-engine cognitive routing (~300ms DOM matching via TypeSafe AI Jev + deep reasoning/recovery via Claude Sonnet 4 on AWS Bedrock). Pinned Playwright Chromium, Fernet secret masking, Axe a11y audits, deterministic tape replay, and @xyflow/react SSE live execution graph.",
    problem:
      "Brittle CSS selectors shatter during routine UI refactors, while pure multimodal LLM browser loops take several seconds per click and leak credentials into traces.",
    architectureSummary:
      "LangGraph state machine (`plan → observe → decide → gate → act → settle → verify`) routing routine element targeting to Jev (~300ms) and escalating ambiguous flows or DOM drift recovery to Claude Sonnet 4 on AWS Bedrock.",
    impactSummary:
      "Combines ~300ms step execution on deterministic paths with self-healing recovery, immutable tape replay, Fernet-masked logs, and automated Axe WCAG checks.",
    stack: ["Python", "FastAPI", "LangGraph", "Playwright", "AWS Bedrock", "Next.js"],
    links: [{ label: "GitHub /QAgent", href: "https://github.com/holy-script/QAgent" }],
    kpis: [
      {
        id: "qa-latency",
        label: "System-1 DOM Match Latency",
        valueText: "~300ms",
        percent: 84,
        detail: "Fast path via TypeSafe AI Jev before escalating to Sonnet 4",
      },
      {
        id: "qa-security",
        label: "Secret Isolation",
        valueText: "Fernet AEAD",
        percent: 98,
        detail: "Symbolic credential placeholders masked as [hidden] in prompts/HARs",
      },
      {
        id: "qa-replay",
        label: "Regression Replay",
        valueText: "Deterministic",
        percent: 92,
        detail: "Immutable ledger of decisions & model calls for zero-LLM CI runs",
      },
    ],
    nodes: [
      {
        id: "spec",
        label: "Playbook + Vault",
        sublabel: "Markdown + Fernet",
        x: 70,
        y: 80,
        protocol: "Encrypted Credential Store",
        responsibility:
          "Parses test journeys and injects symbolic credential tokens so raw secrets never reach model prompts.",
        tone: "amber",
      },
      {
        id: "router",
        label: "Dual-Brain Router",
        sublabel: "Jev + Claude Sonnet 4",
        x: 310,
        y: 45,
        protocol: "LangGraph + Bedrock Converse",
        responsibility:
          "Routes routine DOM actions to ~300ms Jev and invokes Bedrock Claude Sonnet 4 for planning, verification, and self-healing.",
        tone: "flame",
      },
      {
        id: "sandbox",
        label: "Pinned Chromium",
        sublabel: "Playwright + Axe A11y",
        x: 310,
        y: 135,
        protocol: "CDP / data-qagent-id",
        responsibility:
          "Stamps interactive DOM candidates, captures WebM video/HAR/traces, and runs Axe accessibility audits.",
        tone: "teal",
      },
      {
        id: "flow",
        label: "Live Graph UI",
        sublabel: "@xyflow/react + SSE",
        x: 550,
        y: 80,
        protocol: "Server-Sent Events + Next.js",
        responsibility:
          "Streams every graph transition, screenshot, and deterministic tape replay live to the engineering dashboard.",
        tone: "flame",
      },
    ],
    edges: [
      { from: "spec", to: "router", label: "steps" },
      { from: "router", to: "sandbox", label: "act" },
      { from: "sandbox", to: "flow", label: "SSE" },
    ],
    tradeoffs: [
      {
        decision: "Dual-engine cognitive routing instead of single flagship VLM for every click",
        rationale:
          "Reserving Claude Sonnet 4 for recovery and assertions keeps routine navigation fast (~300ms) and drastically reduces inference cost.",
      },
      {
        decision: "Deterministic decision tape ledger alongside live agent execution",
        rationale:
          "Allows CI pipelines to replay verified journeys without paying non-deterministic LLM latency on every commit.",
      },
    ],
  },
  {
    slug: "smarturlink",
    code: "SYS-04",
    category: "Full-Stack SaaS",
    tag: "PRODUCTION CLIENT SAAS",
    title: "SmartURLink",
    tagline: "Commercial link-management SaaS with Stripe billing, Supabase RLS & 5-language i18n.",
    badge: "STRIPE + SUPABASE + 5 LANGS",
    timeframe: "May 2025 – Aug 2025",
    featured: true,
    summary:
      "End-to-end production link-management and analytics SaaS built and shipped for an Italian client with Stripe subscription billing, Supabase auth/database, and 5-language localization (including English).",
    problem:
      "The client needed a commercial, multi-locale link-management platform ready for European subscription billing, custom tenant isolation, and fast edge redirects.",
    architectureSummary:
      "Next.js App Router frontend backed by Supabase Postgres Row-Level Security, idempotent Stripe Webhook entitlement syncing, and 5-locale internationalized routing.",
    impactSummary:
      "Shipped cleanly to production at smarturlink.com across 5 languages with live recurring Stripe plans.",
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "i18n (5 langs)"],
    links: [{ label: "smarturlink.com", href: "https://smarturlink.com" }],
    kpis: [
      {
        id: "url-i18n",
        label: "Localized Markets",
        valueText: "5 Languages",
        percent: 90,
        detail: "Full UI, routing, and billing copy localized across 5 European locales",
      },
      {
        id: "url-billing",
        label: "Subscription Sync",
        valueText: "Stripe Webhooks",
        percent: 95,
        detail: "Idempotent tier provisioning & customer portal self-service",
      },
      {
        id: "url-security",
        label: "Tenant Isolation",
        valueText: "Supabase RLS",
        percent: 94,
        detail: "Database-enforced ownership policies per workspace",
      },
    ],
    nodes: [
      {
        id: "edge",
        label: "i18n App Router",
        sublabel: "Next.js • 5 Locales",
        x: 70,
        y: 80,
        protocol: "HTTPS / Edge Middleware",
        responsibility:
          "Resolves locale routing, marketing pages, and authenticated link-analytics dashboards.",
        tone: "flame",
      },
      {
        id: "auth",
        label: "Supabase Core",
        sublabel: "Auth + Postgres RLS",
        x: 310,
        y: 45,
        protocol: "JWT + Row-Level Security",
        responsibility:
          "Manages user sessions, custom short-link records, click telemetry, and strict tenant isolation.",
        tone: "teal",
      },
      {
        id: "stripe",
        label: "Stripe Billing",
        sublabel: "Checkout + Webhooks",
        x: 310,
        y: 135,
        protocol: "Signed Webhook Events",
        responsibility:
          "Synchronizes subscription upgrades, renewals, and plan quotas idempotently with Postgres.",
        tone: "amber",
      },
      {
        id: "prod",
        label: "Production SaaS",
        sublabel: "smarturlink.com",
        x: 550,
        y: 80,
        protocol: "Global Edge Redirects",
        responsibility:
          "Serves low-latency short links and real-time analytics to paying European subscribers.",
        tone: "flame",
      },
    ],
    edges: [
      { from: "edge", to: "auth", label: "session" },
      { from: "edge", to: "stripe", label: "checkout" },
      { from: "auth", to: "prod", label: "resolve" },
      { from: "stripe", to: "prod", label: "entitle" },
    ],
    tradeoffs: [
      {
        decision: "Supabase Postgres Row-Level Security (RLS) instead of custom RBAC middleware",
        rationale:
          "Enforcing authorization at the Postgres policy layer guarantees multi-tenant isolation across both server and client queries.",
      },
      {
        decision: "Webhook-driven subscription ledger rather than synchronous checkout polling",
        rationale:
          "Handles 3DS European card confirmations, renewals, and cancellations reliably without race conditions.",
      },
    ],
  },
  {
    slug: "secondbeat",
    code: "SYS-05",
    category: "Hardware & DSP",
    tag: "CLEAN-ROOM BIOFEEDBACK",
    title: "SecondBeat",
    tagline: "Local-first cross-platform Flutter BLE biofeedback & respiration pacing product.",
    badge: "FLUTTER + BLE + CLEAN-ROOM",
    timeframe: "Active Venture",
    featured: false,
    summary:
      "Clean-room local-first cross-platform Flutter mobile application and biofeedback product built around wearable respiration telemetry, real-time coherence scoring, and guided paced-breathing protocols.",
    problem:
      "Hardware drivers alone are inaccessible to everyday mobile users; biofeedback requires a calm, zero-cloud mobile cockpit with tight BLE latency and visual breathing cues.",
    architectureSummary:
      "Cross-platform Flutter BLE transport layer streaming live wearable respiration frames into a deterministic DSP buffer, coherence ring visualizer, and local session store.",
    impactSummary:
      "Delivers offline-first cross-platform biofeedback without account gates, telemetry harvesting, or proprietary cloud lock-in.",
    stack: ["Flutter", "Dart", "BLE", "DSP", "Local-First"],
    links: [{ label: "OpenFOCI Core", href: "https://github.com/holy-script/OpenFOCI" }],
    kpis: [
      {
        id: "sb-privacy",
        label: "Cloud Dependency",
        valueText: "0% Required",
        percent: 100,
        detail: "100% local-first physiological data ownership on device",
      },
      {
        id: "sb-cadence",
        label: "Visual Loop Target",
        valueText: "60 FPS",
        percent: 92,
        detail: "Smooth breathing orb cadence synced to 10 Hz BLE samples",
      },
      {
        id: "sb-platform",
        label: "Cross-Platform Code",
        valueText: "iOS + Android",
        percent: 88,
        detail: "Single clean-room Flutter codebase for mobile BLE telemetry",
      },
    ],
    nodes: [
      {
        id: "ble",
        label: "Wearable BLE",
        sublabel: "Optical / Resp Clip",
        x: 70,
        y: 80,
        protocol: "GATT Notifications",
        responsibility:
          "Streams raw chest/abdominal excursion telemetry over Bluetooth Low Energy.",
        tone: "amber",
      },
      {
        id: "dsp",
        label: "Dart DSP Engine",
        sublabel: "Smoothing + Coherence",
        x: 310,
        y: 80,
        protocol: "Rolling Window Filter",
        responsibility:
          "Filters motion noise and computes breath rate, depth, and autonomic coherence percentages.",
        tone: "flame",
      },
      {
        id: "ui",
        label: "Flutter Cockpit",
        sublabel: "Paced Breath Orb",
        x: 550,
        y: 80,
        protocol: "60 FPS Canvas + Local DB",
        responsibility:
          "Renders calm inhale/exhale pacing cues and stores session history locally.",
        tone: "teal",
      },
    ],
    edges: [
      { from: "ble", to: "dsp", label: "10 Hz" },
      { from: "dsp", to: "ui", label: "coherence" },
    ],
    tradeoffs: [
      {
        decision: "Local-first storage architecture with zero mandatory sign-up",
        rationale:
          "Directly counters the cloud-bricking failure mode seen in legacy wearable apps.",
      },
      {
        decision: "Flutter shared codebase over separate Swift/Kotlin apps",
        rationale:
          "Unifies BLE packet decoding, DSP math, and custom canvas rendering while shipping simultaneously on iOS and Android.",
      },
    ],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    code: "01",
    title: "Local-First & Sovereign",
    description:
      "Systems shouldn't brick when a remote auth endpoint disappears. From OpenFOCI's clean-room BLE handshake to Fabric OS, critical tools work offline first.",
  },
  {
    code: "02",
    title: "Dual-Engine Pragmatism",
    description:
      "Don't burn frontier-model latency on solved sub-problems. Pair deterministic fast paths (~300ms Jev, SQLite tapes, DSP math) with deep reasoning only where ambiguity lives.",
  },
  {
    code: "03",
    title: "Single Source of Truth",
    description:
      "Whether it's resume.yaml compiling ATS PDFs, JSON Resume, and /llms.txt, or typed architecture specs, eliminate manual drift through reproducible build pipelines.",
  },
];

export const TECHNICAL_NOW = [
  {
    key: "01 // FABRIC OS",
    text: "Expanding proactive cloud workflows, MCP tool ergonomics, and ambient context routing.",
  },
  {
    key: "02 // SECONDBEAT & OPENFOCI",
    text: "Refining local-first Flutter BLE respiration DSP, coherence scoring, and WebGL feedback.",
  },
  {
    key: "03 // QAGENT",
    text: "Hardening deterministic tape replay, self-healing DOM recovery, and SSE observability.",
  },
  {
    key: "04 // CREATIVE LABS",
    text: "Exploring parametric curves, procedural grid rewriting (MarkovJunior), and Godot 2D physics.",
  },
];

/**
 * Modular Personal / Off-Screen Notes card isolated here for easy future customization.
 */
export const OFF_SCREEN_NOTES = {
  eyebrow: "NOTES // OFF-SCREEN",
  title: "Beyond the Terminal",
  body: "Interested in tactile industrial interfaces, right-to-repair hardware hacking, generative geometry, and systems that respect human attention.",
  tags: ["Right-to-Repair", "Generative Geometry", "Game Juice", "Quiet Craft"],
};
