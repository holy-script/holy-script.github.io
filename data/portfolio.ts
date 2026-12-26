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
  availability: "Available for high-impact Full-Stack & Agentic AI roles",
  githubHandle: "@holy-script",
  githubUrl: "https://github.com/holy-script",
  linkedinHandle: "/in/palash-johri-3301",
  linkedinUrl: "https://www.linkedin.com/in/palash-johri-3301/",
  devpostHandle: "@holy-script",
  devpostUrl: "https://devpost.com/holy-script",
  roleTitle: "Full-Stack & Agentic AI Engineer",
  heroSubline:
    "I work directly with clients and lead engineering teams across frontend, backend, and agentic workflows — turning messy business problems into reliable systems.",
};

export const CORE_STACK = [
  "TypeScript",
  "Next.js",
  "React",
  "Python",
  "FastAPI",
  "LangGraph",
  "AWS Bedrock",
  "MCP",
  "PostgreSQL",
  "Supabase",
  "Docker",
  "Playwright",
];

export const PROOF_BAR_ITEMS = [
  {
    title: "Enterprise AI Delivery",
    detail: "Leading pharma AI platforms at Chryselys",
    tone: "flame" as const,
  },
  {
    title: "Multi-Language Production SaaS",
    detail: "SmartURLink shipped across 5 locales",
    tone: "amber" as const,
  },
  {
    title: "Production Agent Reliability",
    detail: "419+ automated tests · 13 MCP tools",
    tone: "teal" as const,
  },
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
    label: "The Fabric Test Suite",
    valueText: "419+ Tests",
    percent: 96,
    detail: "0 failures · 13 MCP tools · 3,843+ knowledge nodes",
  },
  {
    id: "qagent",
    label: "QAgent Fast Path",
    valueText: "~300ms",
    percent: 82,
    detail: "Jev DOM targeting + Bedrock Claude Sonnet 4 recovery",
  },
  {
    id: "smarturlink",
    label: "SmartURLink SaaS",
    valueText: "5 Locales",
    percent: 92,
    detail: "Stripe billing · Supabase RLS · Production i18n",
  },
  {
    id: "openfoci",
    label: "OpenFOCI Driver",
    valueText: "PyPI v0.1.1",
    percent: 88,
    detail: "10 Hz respiration DSP · Local-first BLE driver",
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
      { prefix: ">", text: "13 MCP tools online · 3,843+ knowledge nodes", tone: "teal" },
      { prefix: ">", text: "419+ tests passing · 0 failures", tone: "amber" },
      { prefix: ">", text: "Firestore, Notion, Calendar & Telegram synced", tone: "flame" },
    ],
    footerLeft: "STATUS: ACTIVE",
    footerRight: "BUN + TS 5.6",
  },
  {
    id: "qagent",
    label: "qagent",
    command: "qagent run --mode hybrid",
    lines: [
      { prefix: ">", text: "Fast path: Jev (~300ms DOM target matching)", tone: "teal" },
      { prefix: ">", text: "Escalation: Claude Sonnet 4 (AWS Bedrock)", tone: "amber" },
      { prefix: ">", text: "Pinned Chromium · Fernet masking · Axe a11y", tone: "flame" },
    ],
    footerLeft: "GRAPH: @XYFLOW",
    footerRight: "SSE STREAM",
  },
  {
    id: "openfoci",
    label: "openfoci",
    command: "openfoci stream --ble 0xFEE7",
    lines: [
      { prefix: ">", text: "WeChat AirSync auth OK (MD5 WriteKey handshake)", tone: "teal" },
      { prefix: ">", text: "10 Hz diaphragmatic DSP · CoreBluetooth active", tone: "amber" },
      { prefix: ">", text: "Local SQLite & MQTT Home Assistant export live", tone: "flame" },
    ],
    footerLeft: "GATT: 0xFEE7",
    footerRight: "PYPI v0.1.1",
  },
];

export type ProjectCategory = "Enterprise AI" | "Agentic AI" | "Full-Stack SaaS" | "Hardware & R&D";
export type ProjectTrack = "core" | "sidequest";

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
  slug: "enterprise-pharma-ai" | "qagent" | "smarturlink" | "fabric" | "openfoci" | "secondbeat";
  code: string;
  track: ProjectTrack;
  category: ProjectCategory;
  tag: string;
  title: string;
  tagline: string;
  badge: string;
  timeframe: string;
  featured: boolean;
  contextClient: string;
  myRole: string;
  coreConstraint: string;
  verifiedOutcome: string;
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
    slug: "enterprise-pharma-ai",
    code: "01",
    track: "core",
    category: "Enterprise AI",
    tag: "Enterprise AI Delivery",
    title: "Enterprise Pharma AI Platforms",
    tagline:
      "Production segmentation, trend forecasting, and document-interactive AI chat dashboards on AWS Bedrock.",
    badge: "Chryselys · Enterprise",
    timeframe: "Aug 2025 – Present",
    featured: true,
    contextClient: "Global pharmaceutical clients (anonymized), Chryselys",
    myRole: "Associate — Technical Lead & Client-Facing Engineer",
    coreConstraint: "Enterprise security, auditability & stakeholder trust across regulated data",
    verifiedOutcome: "Shipped multi-module AI analytics & chat dashboards; mentoring & interviewing engineers",
    summary:
      "Leading cross-functional teams delivering enterprise pharmaceutical AI platforms — covering customer segmentation, trend forecasting, and document-interactive AI chat dashboards using Next.js, TypeScript, FastAPI, LangGraph, AWS S3, and AWS Bedrock.",
    problem:
      "Enterprise analytics teams relied on static slide decks and slow manual queries across fragmented documents, forecasting tables, and segmentation reports.",
    architectureSummary:
      "Next.js/TypeScript interactive dashboards backed by FastAPI services, LangGraph orchestration pipelines, AWS S3 document ingestion, and AWS Bedrock foundation models with structured retrieval and citation grounding.",
    impactSummary:
      "Delivered production AI workflows directly to enterprise stakeholders while leading architecture reviews, sprint execution, and full-stack hiring/mentorship.",
    stack: ["Next.js", "TypeScript", "FastAPI", "LangGraph", "AWS Bedrock", "AWS S3"],
    links: [{ label: "Experience Timeline", href: "/experience" }],
    kpis: [
      {
        id: "pharma-delivery",
        label: "Delivery Scope",
        valueText: "3 AI Modules",
        percent: 94,
        detail: "Segmentation, trend forecasting, and document-interactive chat dashboards",
      },
      {
        id: "pharma-cloud",
        label: "Cloud & Governance",
        valueText: "AWS Bedrock",
        percent: 92,
        detail: "Private S3 ingestion, typed FastAPI contracts, and auditable citations",
      },
      {
        id: "pharma-lead",
        label: "Engineering Leadership",
        valueText: "Cross-Functional",
        percent: 90,
        detail: "Leading teams, architecture reviews, mentoring & technical interviewing",
      },
    ],
    nodes: [
      {
        id: "docs",
        label: "Enterprise Data",
        sublabel: "AWS S3 + Tables",
        x: 70,
        y: 80,
        protocol: "S3 Pre-Signed / Ingestion Pipeline",
        responsibility:
          "Stores client source documents, segmentation slices, and forecasting datasets within isolated cloud boundaries.",
        tone: "amber",
      },
      {
        id: "orchestrator",
        label: "Agent Workflows",
        sublabel: "FastAPI + LangGraph",
        x: 310,
        y: 80,
        protocol: "Typed REST / SSE Streaming",
        responsibility:
          "Coordinates retrieval, structured forecasting queries, and citation verification before returning answers.",
        tone: "flame",
      },
      {
        id: "bedrock",
        label: "AWS Bedrock",
        sublabel: "Managed Foundation Models",
        x: 550,
        y: 45,
        protocol: "AWS Bedrock Converse API",
        responsibility:
          "Executes grounded document Q&A and summarization inside enterprise AWS security boundaries.",
        tone: "teal",
      },
      {
        id: "ui",
        label: "Analytics Dashboard",
        sublabel: "Next.js + TypeScript",
        x: 550,
        y: 135,
        protocol: "App Router + Interactive Charts",
        responsibility:
          "Delivers segmentation explorers, trend forecasts, and document-linked AI chat to business stakeholders.",
        tone: "flame",
      },
    ],
    edges: [
      { from: "docs", to: "orchestrator", label: "ingest" },
      { from: "orchestrator", to: "bedrock", label: "invoke" },
      { from: "orchestrator", to: "ui", label: "stream" },
    ],
    tradeoffs: [
      {
        decision: "AWS Bedrock over direct third-party LLM endpoints",
        rationale:
          "Keeps model inference inside the client's governed AWS perimeter, simplifying enterprise security review and procurement.",
      },
      {
        decision: "Structured FastAPI + LangGraph workflows over open-ended single prompts",
        rationale:
          "Improves answer consistency, citation traceability, and debuggability across forecasting and document Q&A flows.",
      },
    ],
  },
  {
    slug: "qagent",
    code: "02",
    track: "core",
    category: "Agentic AI",
    tag: "Self-Healing QA Agent",
    title: "QAgent",
    tagline:
      "Self-healing E2E browser QA agent pairing ~300ms DOM targeting with AWS Bedrock Claude Sonnet 4 recovery.",
    badge: "~300ms Fast Path · Replayable",
    timeframe: "2025 – Present",
    featured: true,
    contextClient: "Open-source & internal QA automation engineering",
    myRole: "Creator & Lead Architect",
    coreConstraint: "Brittle selectors & slow, expensive pure-vision browser agent loops",
    verifiedOutcome: "~300ms step targeting, Fernet credential isolation & deterministic CI tape replay",
    summary:
      "Self-healing E2E browser QA agent pairing ~300ms DOM targeting (TypeSafe AI Jev) with AWS Bedrock Claude Sonnet 4 recovery, encrypted credential masking (Fernet), Axe accessibility audits, and deterministic CI tape replay.",
    problem:
      "Brittle CSS selectors break on routine UI edits, while pure multimodal LLM browser loops are slow, costly, and risk leaking credentials into traces.",
    architectureSummary:
      "LangGraph state machine (plan → observe → decide → gate → act → settle → verify) routing routine DOM selection to TypeSafe AI Jev (~300ms) and escalating ambiguous flows or recovery to Claude Sonnet 4 on AWS Bedrock.",
    impactSummary:
      "Delivers ~300ms fast-path execution, self-healing DOM recovery, zero-LLM deterministic regression replay, Fernet-masked logs, and automated Axe checks.",
    stack: ["Python", "FastAPI", "LangGraph", "Playwright", "AWS Bedrock", "Next.js"],
    links: [{ label: "GitHub /QAgent", href: "https://github.com/holy-script/QAgent" }],
    kpis: [
      {
        id: "qa-latency",
        label: "Fast-Path DOM Targeting",
        valueText: "~300ms",
        percent: 84,
        detail: "Handled by TypeSafe AI Jev before escalating to Claude Sonnet 4",
      },
      {
        id: "qa-security",
        label: "Credential Protection",
        valueText: "Fernet AEAD",
        percent: 98,
        detail: "Symbolic credential tokens auto-masked as [hidden] in prompts and HARs",
      },
      {
        id: "qa-replay",
        label: "Regression Replay",
        valueText: "Deterministic",
        percent: 92,
        detail: "Immutable decision & model call tape for repeatable zero-LLM CI runs",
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
          "Parses test journeys and injects symbolic credential placeholders so raw secrets never reach model prompts.",
        tone: "amber",
      },
      {
        id: "router",
        label: "Dual-Engine Router",
        sublabel: "Jev + Claude Sonnet 4",
        x: 310,
        y: 45,
        protocol: "LangGraph + Bedrock Converse",
        responsibility:
          "Routes routine DOM actions to ~300ms Jev and invokes Bedrock Claude Sonnet 4 for planning, verification, and recovery.",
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
          "Streams every graph transition, screenshot, and deterministic tape replay live to the dashboard.",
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
        decision: "Dual-engine routing instead of a single flagship VLM for every click",
        rationale:
          "Reserving Claude Sonnet 4 for recovery and assertions keeps routine navigation fast (~300ms) and cuts inference cost sharply.",
      },
      {
        decision: "Deterministic decision tape alongside live agent execution",
        rationale:
          "Lets CI replay verified journeys reliably without paying non-deterministic LLM latency on every commit.",
      },
    ],
  },
  {
    slug: "smarturlink",
    code: "03",
    track: "core",
    category: "Full-Stack SaaS",
    tag: "Production Client SaaS",
    title: "SmartURLink",
    tagline:
      "Commercial 5-language link-management SaaS built and shipped end-to-end with Stripe and Supabase RLS.",
    badge: "5 Locales · Stripe + RLS",
    timeframe: "May 2025 – Aug 2025",
    featured: true,
    contextClient: "International commercial client (URLINK)",
    myRole: "Full-Stack Developer (End-to-End Ownership)",
    coreConstraint: "European multi-locale launch, strict tenant isolation & 3DS subscription billing",
    verifiedOutcome: "Live in production at smarturlink.com across 5 languages with recurring Stripe billing",
    summary:
      "Commercial 5-language link-management and analytics SaaS built and shipped end-to-end for an international client using Next.js, TypeScript, Supabase Row-Level Security, and idempotent Stripe webhook billing.",
    problem:
      "The client needed a commercial, multi-locale platform ready for European recurring billing, workspace isolation, and fast redirects.",
    architectureSummary:
      "Next.js App Router frontend backed by Supabase Postgres Row-Level Security, idempotent Stripe webhook entitlement syncing, and 5-locale internationalized routing.",
    impactSummary:
      "Shipped cleanly to production at smarturlink.com across 5 languages with live Stripe subscriptions.",
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "i18n (5 langs)"],
    links: [{ label: "smarturlink.com", href: "https://smarturlink.com" }],
    kpis: [
      {
        id: "url-i18n",
        label: "Localized Markets",
        valueText: "5 Languages",
        percent: 90,
        detail: "UI, routing, and billing flows localized across 5 locales",
      },
      {
        id: "url-billing",
        label: "Subscription Sync",
        valueText: "Stripe Webhooks",
        percent: 95,
        detail: "Idempotent tier provisioning & self-service customer portal",
      },
      {
        id: "url-security",
        label: "Tenant Isolation",
        valueText: "Supabase RLS",
        percent: 94,
        detail: "Database-enforced workspace ownership policies",
      },
    ],
    nodes: [
      {
        id: "edge",
        label: "i18n App Router",
        sublabel: "Next.js · 5 Locales",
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
          "Manages user sessions, custom short-link records, click analytics, and strict tenant isolation.",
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
        protocol: "Global Redirects",
        responsibility:
          "Serves low-latency short links and real-time analytics to paying subscribers.",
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
        decision: "Supabase Postgres Row-Level Security instead of custom RBAC middleware",
        rationale:
          "Enforcing authorization at the database layer guarantees multi-tenant isolation across server and client queries.",
      },
      {
        decision: "Webhook-driven subscription ledger rather than synchronous checkout polling",
        rationale:
          "Handles 3DS card confirmations, renewals, and cancellations reliably without race conditions.",
      },
    ],
  },
  {
    slug: "fabric",
    code: "04",
    track: "core",
    category: "Agentic AI",
    tag: "MCP Server & Workflow Hub",
    title: "The Fabric",
    tagline:
      "13-tool MCP server and AI workflow hub unifying Firestore memory, Notion, Calendar, Telegram, and 3,843+ docs.",
    badge: "419+ Tests · 13 MCP Tools",
    timeframe: "2024 – Present",
    featured: true,
    contextClient: "Personal production agent infrastructure",
    myRole: "Creator & Full-Stack Engineer",
    coreConstraint: "Fragmented personal knowledge, calendars, and agent tools with no shared memory",
    verifiedOutcome: "419+ passing tests, 13 callable MCP tools & 3,843+ indexed knowledge nodes",
    summary:
      "A 13-tool Model Context Protocol (MCP) server and AI workflow hub unifying Firestore working memory, Notion, Calendar, Telegram, and a 3,843+ node knowledge base — backed by 419+ passing automated tests.",
    problem:
      "Notes, calendars, tasks, and coding agents lived in disconnected silos with no shared context or typed tool interface.",
    architectureSummary:
      "Unified Bun/TypeScript event bus connecting Firestore working memory, Notion, Calendar, and Telegram into a 13-tool MCP server and live Next.js management dashboard.",
    impactSummary:
      "3,843+ indexed knowledge nodes, 13 typed MCP tools callable by coding agents, and 419+ automated tests passing with zero failures.",
    stack: ["TypeScript", "Bun", "Next.js", "MCP", "Firestore", "Gemini 2.5"],
    links: [
      { label: "GitHub /fabric", href: "https://github.com/holy-script/fabric" },
      { label: "Live Dashboard", href: "https://fabric-one-sage.vercel.app" },
    ],
    kpis: [
      {
        id: "fabric-tests",
        label: "Automated Test Suite",
        valueText: "419+ Passing",
        percent: 96,
        detail: "Verified coverage across services, MCP tools, and state transitions",
      },
      {
        id: "fabric-kb",
        label: "Indexed Knowledge Base",
        valueText: "3,843+ Nodes",
        percent: 91,
        detail: "Structured documents indexed for fast hybrid search and retrieval",
      },
      {
        id: "fabric-mcp",
        label: "Callable MCP Tools",
        valueText: "13 Tools",
        percent: 85,
        detail: "Search, calendar, Notion, Telegram, and workflow orchestration",
      },
    ],
    nodes: [
      {
        id: "sources",
        label: "Connected Sources",
        sublabel: "Notion · Calendar · TG",
        x: 70,
        y: 80,
        protocol: "APIs / Webhooks / Bot API",
        responsibility:
          "Syncs tasks, calendar availability, saved notes, and Telegram commands into shared working memory.",
        tone: "amber",
      },
      {
        id: "core",
        label: "Workflow Core",
        sublabel: "Bun + Firestore",
        x: 310,
        y: 80,
        protocol: "TypeScript Event Bus + Firestore",
        responsibility:
          "Coordinates state updates, knowledge indexing, and scheduled workflow execution with automated tests.",
        tone: "flame",
      },
      {
        id: "mcp",
        label: "MCP Server",
        sublabel: "13 Typed Tools",
        x: 550,
        y: 45,
        protocol: "Model Context Protocol (stdio / SSE)",
        responsibility:
          "Exposes typed search, memory, and workflow actions directly to AI coding agents.",
        tone: "teal",
      },
      {
        id: "hud",
        label: "Live Dashboard",
        sublabel: "Next.js Web App",
        x: 550,
        y: 135,
        protocol: "Next.js App Router",
        responsibility:
          "Provides real-time visibility into tasks, knowledge graph search, and connected tool status.",
        tone: "flame",
      },
    ],
    edges: [
      { from: "sources", to: "core", label: "sync" },
      { from: "core", to: "mcp", label: "13 tools" },
      { from: "core", to: "hud", label: "state" },
    ],
    tradeoffs: [
      {
        decision: "Model Context Protocol (MCP) over bespoke REST webhooks for agent integration",
        rationale:
          "Gives AI coding tools native typed discovery and validation with zero per-client glue code.",
      },
      {
        decision: "Firestore working memory paired with local automated test fixtures",
        rationale:
          "Keeps sync fast across devices while letting all 419+ tests run deterministically in CI.",
      },
    ],
  },
  {
    slug: "openfoci",
    code: "05",
    track: "sidequest",
    category: "Hardware & R&D",
    tag: "Right-to-Repair BLE Driver",
    title: "OpenFOCI",
    tagline:
      "Right-to-repair open-source BLE wearable driver and 10 Hz respiration DSP (PyPI v0.1.1).",
    badge: "PyPI v0.1.1 · 10 Hz DSP",
    timeframe: "2025 – Present",
    featured: false,
    contextClient: "Open-source right-to-repair hardware project",
    myRole: "Creator & Reverse-Engineering Lead",
    coreConstraint: "Orphaned hardware locked behind deactivated vendor cloud servers",
    verifiedOutcome: "Published openfoci v0.1.1 on PyPI with 15 passing tests & offline emulator",
    summary:
      "Right-to-repair open-source BLE driver reverse-engineering the WeChat AirSync (0xFEE7) GATT profile and MD5 WriteKey handshake to revive orphaned Tinylogics FOCI wearables. Streams 10 Hz respiration DSP locally to SQLite and MQTT/Home Assistant.",
    problem:
      "When Tinylogics dissolved in 2025, its auth servers went dark and the app disappeared — stranding working hardware behind a cloud login gate.",
    architectureSummary:
      "Clean-room Python/Bleak GATT driver implementing 20-byte MTU AirSync framing and MD5 WriteKey derivation, feeding a 10 Hz rolling bandpass respiration analyzer, SQLite/CSV sinks, and MQTT discovery.",
    impactSummary:
      "Published openfoci v0.1.1 on PyPI with 15 passing tests and a built-in synthetic waveform emulator.",
    stack: ["Python", "BLE / CoreBluetooth", "SQLite", "MQTT", "Next.js"],
    links: [
      { label: "GitHub /OpenFOCI", href: "https://github.com/holy-script/OpenFOCI" },
      { label: "PyPI openfoci", href: "https://pypi.org/project/openfoci/" },
    ],
    kpis: [
      {
        id: "foci-rate",
        label: "Respiration Stream Rate",
        valueText: "10 Hz DSP",
        percent: 90,
        detail: "Real-time diaphragmatic excursion & rolling BPM window",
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
        detail: "Covers MTU slicing, checksum framing & synthetic generator",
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
          "Streams challenge-response packets and raw respiration telemetry over BLE.",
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
          "Completes AirSync handshake, reassembles 10 Hz waveforms, and runs rolling coherence analysis.",
        tone: "flame",
      },
      {
        id: "sinks",
        label: "Local Persistence",
        sublabel: "SQLite · CSV · MQTT",
        x: 550,
        y: 45,
        protocol: "SQLite WAL + MQTT Discovery",
        responsibility:
          "Stores session waveforms locally and publishes state updates to Home Assistant.",
        tone: "teal",
      },
      {
        id: "ui",
        label: "Web Cockpit",
        sublabel: "Next.js Dashboard",
        x: 550,
        y: 135,
        protocol: "WebSocket",
        responsibility:
          "Displays real-time breathing waveform and coherence feedback locally.",
        tone: "flame",
      },
    ],
    edges: [
      { from: "soc", to: "driver", label: "0xFEE7" },
      { from: "driver", to: "sinks", label: "persist" },
      { from: "driver", to: "ui", label: "10 Hz" },
    ],
    tradeoffs: [
      {
        decision: "Built-in synthetic waveform emulator alongside the physical BLE driver",
        rationale:
          "Allows deterministic CI tests and UI iteration without requiring hardware worn on every run.",
      },
      {
        decision: "Strict 20-byte MTU packet slicing in pure Python",
        rationale:
          "Avoids CoreBluetooth/BlueZ buffer drops across macOS and Linux on older BLE 4.0 devices.",
      },
    ],
  },
  {
    slug: "secondbeat",
    code: "06",
    track: "sidequest",
    category: "Hardware & R&D",
    tag: "Cross-Platform Mobile App",
    title: "SecondBeat",
    tagline:
      "Local-first cross-platform Flutter BLE biofeedback and respiration pacing app.",
    badge: "Flutter · Local-First",
    timeframe: "Active Side Project",
    featured: false,
    contextClient: "Independent mobile biofeedback app",
    myRole: "Creator & Mobile Engineer",
    coreConstraint: "Zero mandatory cloud accounts & consistent low-latency BLE across iOS/Android",
    verifiedOutcome: "Shared Flutter codebase streaming live 10 Hz BLE samples offline",
    summary:
      "Local-first cross-platform Flutter BLE biofeedback and respiration pacing app built around wearable telemetry, coherence scoring, and guided breathing sessions.",
    problem:
      "Raw Python hardware drivers aren't practical for everyday mobile use; biofeedback needs a calm, offline-first mobile app with low BLE latency.",
    architectureSummary:
      "Cross-platform Flutter BLE transport streaming wearable respiration frames into a Dart DSP buffer, pacing visualizer, and local session database.",
    impactSummary:
      "Delivers offline-first biofeedback across iOS and Android without account gates or vendor cloud lock-in.",
    stack: ["Flutter", "Dart", "BLE", "DSP", "Local-First"],
    links: [{ label: "OpenFOCI Core", href: "https://github.com/holy-script/OpenFOCI" }],
    kpis: [
      {
        id: "sb-privacy",
        label: "Cloud Dependency",
        valueText: "0% Required",
        percent: 100,
        detail: "All session data stored locally on device",
      },
      {
        id: "sb-cadence",
        label: "UI Target",
        valueText: "60 FPS",
        percent: 92,
        detail: "Smooth pacing feedback synced to 10 Hz BLE samples",
      },
      {
        id: "sb-platform",
        label: "Shared Codebase",
        valueText: "iOS + Android",
        percent: 88,
        detail: "Single Flutter codebase for BLE, DSP, and session history",
      },
    ],
    nodes: [
      {
        id: "ble",
        label: "Wearable BLE",
        sublabel: "Resp Clip Sensor",
        x: 70,
        y: 80,
        protocol: "GATT Notifications",
        responsibility: "Streams raw excursion telemetry over Bluetooth Low Energy.",
        tone: "amber",
      },
      {
        id: "dsp",
        label: "Dart DSP Engine",
        sublabel: "Smoothing + Coherence",
        x: 310,
        y: 80,
        protocol: "Rolling Window Filter",
        responsibility: "Filters motion noise and computes breath rate and depth.",
        tone: "flame",
      },
      {
        id: "ui",
        label: "Flutter App",
        sublabel: "Pacing + Local Store",
        x: 550,
        y: 80,
        protocol: "60 FPS Canvas + Local DB",
        responsibility: "Renders guided pacing cues and stores session history locally.",
        tone: "teal",
      },
    ],
    edges: [
      { from: "ble", to: "dsp", label: "10 Hz" },
      { from: "dsp", to: "ui", label: "coherence" },
    ],
    tradeoffs: [
      {
        decision: "Local-first storage with zero mandatory sign-up",
        rationale:
          "Directly avoids the cloud-shutdown failure mode seen in legacy wearable apps.",
      },
      {
        decision: "Single Flutter codebase over separate Swift/Kotlin apps",
        rationale:
          "Unifies BLE decoding, DSP math, and UI while shipping to iOS and Android together.",
      },
    ],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    code: "01",
    title: "Start From the Client Workflow",
    description:
      "Scope around real operational bottlenecks and stakeholder constraints before picking models or frameworks.",
  },
  {
    code: "02",
    title: "Deterministic Guardrails Around Agents",
    description:
      "Constrain probabilistic LLMs with typed schemas, fast deterministic paths, replayable traces, and automated tests.",
  },
  {
    code: "03",
    title: "Own the Full Stack End-to-End",
    description:
      "From frontend UX and API design to cloud deployment, observability, and mentoring the engineers maintaining it.",
  },
];

export const TECHNICAL_NOW = [
  {
    key: "Enterprise AI Delivery & Agents",
    text: "Leading pharma AI analytics and document-interactive chat dashboards on Next.js, FastAPI, LangGraph, and AWS Bedrock.",
  },
  {
    key: "Fabric MCP & Automation",
    text: "Hardening the 13-tool MCP server, knowledge indexing, and workflow integrations across Notion, Calendar, and Telegram.",
  },
  {
    key: "QAgent Reliability",
    text: "Improving deterministic tape replay, self-healing DOM recovery, and SSE execution observability for E2E browser tests.",
  },
  {
    key: "Creative Side Quests",
    text: "Building software renderers, AI boss FSM prototypes, and open-source BLE hardware drivers on weekends.",
  },
];

export const OFF_SCREEN_NOTES = {
  eyebrow: "Off-Screen",
  title: "Beyond the Keyboard",
  body: "Side-quest game prototyping, learning Japanese toward JLPT N3, and riding and exploring outside Hyderabad.",
  tags: ["Side-Quest Games", "JLPT N3 Study", "Riding", "Right-to-Repair"],
};
