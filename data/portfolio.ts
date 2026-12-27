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
  domain: "holy-script.github.io",
  domainUrl: "https://holy-script.github.io",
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
    "I partner with enterprise and startup teams to design, build, and ship reliable AI products, from first conversation to production.",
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
  overviewTagline?: string;
  technicalTagline?: string;
  badge: string;
  timeframe: string;
  featured: boolean;
  contextClient: string;
  myRole: string;
  coreConstraint: string;
  verifiedOutcome: string;
  overviewOutcome?: string;
  technicalOutcome?: string;
  summary: string;
  overviewSummary?: string;
  technicalSummary?: string;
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
      "Turning complex pharma research and forecasts into cited answers.",
    overviewTagline:
      "Turning complex pharma research and forecasts into cited answers.",
    technicalTagline:
      "FastAPI + LangGraph + AWS Bedrock RAG workspace with S3 document ingestion and citation grounding.",
    badge: "Chryselys · Enterprise",
    timeframe: "Aug 2025 – Present",
    featured: true,
    contextClient: "Global pharmaceutical clients (anonymized), Chryselys",
    myRole: "Full-Stack & AI Developer (Associate)",
    coreConstraint: "Enterprise security, auditability & stakeholder trust across regulated data",
    verifiedOutcome: "3 core AI modules shipped in production",
    overviewOutcome: "3 core AI modules shipped in production",
    technicalOutcome: "3 modules on AWS Bedrock, FastAPI & LangGraph with auditable citations",
    summary:
      "Helped commercial and analytics teams move from static slide decks to a secure, citation-backed AI workspace covering segmentation, trend forecasting, and document Q&A.",
    overviewSummary:
      "Helped commercial and analytics teams move from static slide decks to a secure, citation-backed AI workspace covering segmentation, trend forecasting, and document Q&A.",
    technicalSummary:
      "Next.js/TypeScript client apps backed by typed FastAPI services, LangGraph retrieval workflows, AWS S3 document ingestion, and AWS Bedrock foundation models with structured citation grounding.",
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
      "Automated web testing that repairs itself when UI changes.",
    overviewTagline:
      "Automated web testing that repairs itself when UI changes.",
    technicalTagline:
      "Dual-engine LangGraph + Playwright QA agent pairing ~300ms Jev DOM targeting with Bedrock Claude Sonnet 4 recovery.",
    badge: "~300ms Fast Path · Replayable",
    timeframe: "2025 – Present",
    featured: true,
    contextClient: "Open-source & internal QA automation engineering",
    myRole: "Creator & Lead Architect",
    coreConstraint: "Brittle selectors & slow, expensive pure-vision browser agent loops",
    verifiedOutcome: "Fast ~300ms actions with zero leaked secrets",
    overviewOutcome: "Fast ~300ms actions with zero leaked secrets",
    technicalOutcome: "~300ms Jev fast path, Fernet AEAD secret masking & deterministic CI tape replay",
    summary:
      "Traditional browser tests break on routine edits. QAgent pairs a fast local decision engine (~300ms) with Claude Sonnet 4 recovery so tests self-heal and replay reliably.",
    overviewSummary:
      "Traditional browser tests break on routine edits. QAgent pairs a fast local decision engine (~300ms) with Claude Sonnet 4 recovery so tests self-heal and replay reliably.",
    technicalSummary:
      "7-stage LangGraph state machine over pinned Playwright Chromium with Fernet-masked credentials, Axe a11y audits, immutable replay tapes, and live @xyflow/react SSE streaming.",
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
      "A 5-language link analytics SaaS built from idea to paying users.",
    overviewTagline:
      "A 5-language link analytics SaaS built from idea to paying users.",
    technicalTagline:
      "Next.js App Router + Supabase Postgres RLS + idempotent Stripe webhooks across 5 locales.",
    badge: "5 Locales · Stripe + RLS",
    timeframe: "May 2025 – Aug 2025",
    featured: true,
    contextClient: "International commercial client (URLINK)",
    myRole: "Full-Stack Developer (End-to-End Ownership)",
    coreConstraint: "European multi-locale launch, strict tenant isolation & 3DS subscription billing",
    verifiedOutcome: "Live at smarturlink.com across 5 locales",
    overviewOutcome: "Live at smarturlink.com across 5 locales",
    technicalOutcome: "5-locale i18n routing, RLS tenant isolation & idempotent Stripe 3DS billing",
    summary:
      "End-to-end commercial SaaS delivery featuring multi-language UX, recurring Stripe subscription billing, and strict database-enforced workspace isolation.",
    overviewSummary:
      "End-to-end commercial SaaS delivery featuring multi-language UX, recurring Stripe subscription billing, and strict database-enforced workspace isolation.",
    technicalSummary:
      "Next.js App Router frontend backed by Supabase Postgres Row-Level Security, signed Stripe webhook entitlement syncing, and 5-locale internationalized edge middleware.",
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
      "A personal AI workspace uniting notes, calendar, and 13 live tools.",
    overviewTagline:
      "A personal AI workspace uniting notes, calendar, and 13 live tools.",
    technicalTagline:
      "Bun/TypeScript 13-tool MCP server unifying Firestore memory, Notion, Calendar & Telegram.",
    badge: "419+ Tests · 13 MCP Tools",
    timeframe: "2024 – Present",
    featured: true,
    contextClient: "Personal production agent infrastructure",
    myRole: "Creator & Full-Stack Engineer",
    coreConstraint: "Fragmented personal knowledge, calendars, and agent tools with no shared memory",
    verifiedOutcome: "419+ automated tests · 3,843+ indexed notes",
    overviewOutcome: "419+ automated tests · 3,843+ indexed notes",
    technicalOutcome: "419+ passing tests, 13 typed MCP tools & 3,843+ indexed graph nodes",
    summary:
      "Gives AI assistants reliable context across daily tools: notes, calendar, Notion, and Telegram, instead of living in disconnected silos.",
    overviewSummary:
      "Gives AI assistants reliable context across daily tools: notes, calendar, Notion, and Telegram, instead of living in disconnected silos.",
    technicalSummary:
      "Unified Bun/TypeScript event bus connecting Firestore working memory, Notion, Calendar, and Telegram into a 13-tool MCP server and live Next.js management dashboard.",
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
      "Reviving orphaned wellness wearables with open-source local software.",
    overviewTagline:
      "Reviving orphaned wellness wearables with open-source local software.",
    technicalTagline:
      "Right-to-repair Python BLE driver implementing 0xFEE7 AirSync GATT & 10 Hz respiration DSP (PyPI v0.1.1).",
    badge: "PyPI v0.1.1 · 10 Hz DSP",
    timeframe: "2025 – Present",
    featured: false,
    contextClient: "Open-source right-to-repair hardware project",
    myRole: "Creator & Reverse-Engineering Lead",
    coreConstraint: "Orphaned hardware locked behind deactivated vendor cloud servers",
    verifiedOutcome: "Published openfoci v0.1.1 on PyPI with 15 passing tests & offline emulator",
    overviewOutcome: "Published openfoci v0.1.1 on PyPI with zero vendor cloud lock-in",
    technicalOutcome: "PyPI v0.1.1 · 0xFEE7 MD5 WriteKey auth, 10 Hz DSP & 15 passing tests",
    summary:
      "Right-to-repair open-source BLE driver reverse-engineering the WeChat AirSync (0xFEE7) GATT profile and MD5 WriteKey handshake to revive orphaned Tinylogics FOCI wearables. Streams 10 Hz respiration DSP locally to SQLite and MQTT/Home Assistant.",
    overviewSummary:
      "When Tinylogics shut down, working focus wearables stopped connecting. OpenFOCI brings them back completely offline with local storage and Home Assistant support.",
    technicalSummary:
      "Clean-room Python/Bleak GATT driver implementing 20-byte MTU AirSync framing, MD5 WriteKey derivation, and CRC32 checks, streaming 10 Hz diaphragmatic DSP to SQLite and MQTT.",
    problem:
      "When Tinylogics dissolved in 2025, its auth servers went dark and the app disappeared, stranding working hardware behind a cloud login gate.",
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
      "Offline-first mobile breathing and biofeedback app for iOS and Android.",
    overviewTagline:
      "Offline-first mobile breathing and biofeedback app for iOS and Android.",
    technicalTagline:
      "Cross-platform Flutter BLE biofeedback client with Dart rolling-window DSP and local storage.",
    badge: "Flutter · Local-First",
    timeframe: "Active Side Project",
    featured: false,
    contextClient: "Independent mobile biofeedback app",
    myRole: "Creator & Mobile Engineer",
    coreConstraint: "Zero mandatory cloud accounts & consistent low-latency BLE across iOS/Android",
    verifiedOutcome: "Shared Flutter codebase streaming live 10 Hz BLE samples offline",
    overviewOutcome: "Calm offline biofeedback across iOS and Android with no account required",
    technicalOutcome: "Single Flutter codebase · 60 FPS canvas pacing synced to 10 Hz BLE DSP",
    summary:
      "Local-first cross-platform Flutter BLE biofeedback and respiration pacing app built around wearable telemetry, coherence scoring, and guided breathing sessions.",
    overviewSummary:
      "A calm mobile app for guided breathing and live wearable feedback that keeps every session private on your device.",
    technicalSummary:
      "Cross-platform Flutter BLE transport streaming 10 Hz respiration frames into a Dart rolling-window DSP buffer, 60 FPS pacing canvas, and local session store.",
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
    description: "Scope around real bottlenecks before picking models or frameworks.",
  },
  {
    code: "02",
    title: "Deterministic Guardrails",
    description: "Pair LLMs with typed schemas, fast paths, replay traces, and tests.",
  },
  {
    code: "03",
    title: "Own the Full Stack",
    description: "Frontend UX, APIs, cloud deploy, observability, and mentoring.",
  },
];

export const TECHNICAL_NOW = [
  {
    key: "Enterprise AI Delivery",
    text: "Pharma AI dashboards on Next.js, FastAPI, LangGraph & AWS Bedrock.",
  },
  {
    key: "Fabric MCP",
    text: "13-tool MCP server syncing Firestore, Notion, Calendar & Telegram.",
  },
  {
    key: "QAgent",
    text: "Deterministic replay & self-healing DOM recovery for E2E QA.",
  },
  {
    key: "Side Quests",
    text: "2.5D renderers, AI boss FSMs & open-source BLE drivers.",
  },
];

export const OFF_SCREEN_NOTES = {
  eyebrow: "Off-Screen",
  title: "Beyond the Keyboard",
  body: "Side-quest games, JLPT N3 Japanese study, and riding outside Hyderabad.",
  tags: ["Side-Quest Games", "JLPT N3 Study", "Riding", "Right-to-Repair"],
};
