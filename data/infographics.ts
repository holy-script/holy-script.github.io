export type CoreInfographicSlug =
  | "enterprise-pharma-ai"
  | "qagent"
  | "smarturlink"
  | "fabric";

export type InfographicSlug = CoreInfographicSlug | "portfolio-overview";

export type InfographicAccent = "flame" | "amber" | "teal";

export interface InfographicNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  accent: InfographicAccent;
}

export interface InfographicOutcome {
  value: string;
  label: string;
  accent: InfographicAccent;
}

export interface ProjectInfographicSpec {
  slug: CoreInfographicSlug;
  code: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  before: string;
  after: string;
  nodes: [InfographicNode, InfographicNode, InfographicNode, InfographicNode];
  outcomes: [InfographicOutcome, InfographicOutcome, InfographicOutcome];
  footerNote: string;
}

export interface OverviewPillar {
  slug: CoreInfographicSlug;
  code: string;
  title: string;
  tagline: string;
  metric: string;
  stack: string;
  accent: InfographicAccent;
}

export interface PortfolioOverviewSpec {
  slug: "portfolio-overview";
  eyebrow: string;
  headline: string;
  subline: string;
  pillars: [OverviewPillar, OverviewPillar, OverviewPillar, OverviewPillar];
  url: string;
}

export const CORE_INFOGRAPHIC_SLUGS: CoreInfographicSlug[] = [
  "enterprise-pharma-ai",
  "qagent",
  "smarturlink",
  "fabric",
];

export const PROJECT_INFOGRAPHICS: Record<CoreInfographicSlug, ProjectInfographicSpec> = {
  "enterprise-pharma-ai": {
    slug: "enterprise-pharma-ai",
    code: "SYS-01",
    eyebrow: "ENTERPRISE AI WORKSPACE · ANONYMIZED",
    title: "Enterprise Pharma AI",
    subtitle: "Governed multi-agent analytics inside a strict AWS cloud boundary",
    before: "Static slide decks & manual queries",
    after: "Governed AI workspace with cited answers",
    nodes: [
      {
        id: "s3-vault",
        step: "01",
        title: "AWS S3 Vault",
        subtitle: "Private enterprise docs",
        detail: "Structured & unstructured source files stay strictly inside the isolated AWS account.",
        accent: "amber",
      },
      {
        id: "langgraph-api",
        step: "02",
        title: "FastAPI + LangGraph",
        subtitle: "Routed agent workflows",
        detail: "Typed multi-step orchestration validates queries, tool calls, and citation provenance.",
        accent: "flame",
      },
      {
        id: "bedrock",
        step: "03",
        title: "AWS Bedrock",
        subtitle: "Zero-leak LLM boundary",
        detail: "Enterprise model inference with zero public internet egress or external retention.",
        accent: "amber",
      },
      {
        id: "analytics-ui",
        step: "04",
        title: "Cited Analytics UI",
        subtitle: "3 live AI modules",
        detail: "Decision-makers review answers paired directly with auditable source citations.",
        accent: "teal",
      },
    ],
    outcomes: [
      { value: "3 AI Modules Live", label: "Production workflows shipped", accent: "flame" },
      { value: "Governed AWS Boundary", label: "Strict cloud & VPC isolation", accent: "amber" },
      { value: "Auditable Citations", label: "Source-grounded every answer", accent: "teal" },
    ],
    footerNote: "Client-identifying details intentionally omitted · Architecture pattern verified",
  },
  qagent: {
    slug: "qagent",
    code: "SYS-02",
    eyebrow: "AUTONOMOUS QA ENGINE · OPEN SOURCE",
    title: "QAgent",
    subtitle: "Self-healing end-to-end testing with deterministic CI replay",
    before: "Brittle CSS selectors & slow vision loops",
    after: "Self-healing tests with ~300ms fast path",
    nodes: [
      {
        id: "markdown-vault",
        step: "01",
        title: "Markdown Plan + Vault",
        subtitle: "Plain-English specs",
        detail: "Human-readable test steps paired with encrypted credential injection at runtime.",
        accent: "amber",
      },
      {
        id: "jev-fast",
        step: "02",
        title: "Jev Fast Path (~300ms)",
        subtitle: "Cached target matching",
        detail: "Executes verified DOM/action paths in ~300ms without paying a vision-LLM turn.",
        accent: "teal",
      },
      {
        id: "sonnet-heal",
        step: "03",
        title: "Claude Sonnet 4 Heal",
        subtitle: "Adaptive UI recovery",
        detail: "When layout shifts break a step, the healing agent re-targets and repairs the plan.",
        accent: "flame",
      },
      {
        id: "ci-tape",
        step: "04",
        title: "CI Tape + Axe Audit",
        subtitle: "Replay & a11y gates",
        detail: "Records deterministic replay tapes alongside automated accessibility assertions.",
        accent: "teal",
      },
    ],
    outcomes: [
      { value: "~300ms Step Targeting", label: "Fast path skips vision loops", accent: "teal" },
      { value: "Zero Leaked Secrets", label: "Vault-isolated test credentials", accent: "amber" },
      { value: "Deterministic CI Replay", label: "Repeatable tape + axe reports", accent: "flame" },
    ],
    footerNote: "github.com/holy-script/qagent · MIT Open Source",
  },
  smarturlink: {
    slug: "smarturlink",
    code: "SYS-03",
    eyebrow: "COMMERCIAL MULTI-TENANT SAAS",
    title: "SmartURLink",
    subtitle: "Internationalized link intelligence with database-enforced isolation",
    before: "Manual links & single-region tooling",
    after: "5-language commercial SaaS with billing",
    nodes: [
      {
        id: "nextjs-edge",
        step: "01",
        title: "Next.js 5-Locale Edge",
        subtitle: "Localized web routing",
        detail: "Fast edge delivery across 5 languages with locale-aware SEO and dashboards.",
        accent: "flame",
      },
      {
        id: "supabase-rls",
        step: "02",
        title: "Supabase Postgres RLS",
        subtitle: "Tenant data isolation",
        detail: "Row-Level Security policies enforce strict workspace boundaries inside Postgres.",
        accent: "teal",
      },
      {
        id: "stripe-hooks",
        step: "03",
        title: "Stripe Webhooks",
        subtitle: "Idempotent subscriptions",
        detail: "Signature-verified webhook handlers manage upgrades, renewals, and entitlements.",
        accent: "amber",
      },
      {
        id: "analytics-saas",
        step: "04",
        title: "Live Analytics SaaS",
        subtitle: "Campaign telemetry",
        detail: "Real-time click attribution, QR assets, and team workspaces in one console.",
        accent: "teal",
      },
    ],
    outcomes: [
      { value: "5 Languages Live", label: "Full i18n edge storefront", accent: "flame" },
      { value: "DB-Enforced Isolation", label: "Postgres RLS per tenant", accent: "teal" },
      { value: "Idempotent Billing", label: "Verified Stripe webhook sync", accent: "amber" },
    ],
    footerNote: "Production SaaS architecture · Next.js + Supabase + Stripe",
  },
  fabric: {
    slug: "fabric",
    code: "SYS-04",
    eyebrow: "PERSONAL OS & MCP TOOL SERVER",
    title: "The Fabric",
    subtitle: "Unified knowledge, schedule, and live agent tooling in one typed core",
    before: "Notes, calendar & agents in silos",
    after: "One typed AI workspace with 13 live tools",
    nodes: [
      {
        id: "ingest",
        step: "01",
        title: "Notion + Cal + Telegram",
        subtitle: "Live context streams",
        detail: "Syncs personal notes, daily schedules, and mobile pings into one indexed store.",
        accent: "amber",
      },
      {
        id: "bun-core",
        step: "02",
        title: "Bun + Firestore Core",
        subtitle: "Typed runtime engine",
        detail: "Fast TypeScript services backed by 419+ automated tests and strict schemas.",
        accent: "flame",
      },
      {
        id: "mcp-server",
        step: "03",
        title: "13-Tool MCP Server",
        subtitle: "Agent-native protocol",
        detail: "Exposes safe memory, search, cron, and workflow actions to AI coding agents.",
        accent: "teal",
      },
      {
        id: "live-cockpit",
        step: "04",
        title: "Live Cockpit + Agents",
        subtitle: "Command & automation",
        detail: "Unified dashboard linking human review with autonomous scheduled execution.",
        accent: "flame",
      },
    ],
    outcomes: [
      { value: "419+ Automated Tests", label: "Continuous contract coverage", accent: "teal" },
      { value: "13 Live AI Tools", label: "MCP-native agent surface", accent: "flame" },
      { value: "3,843+ Indexed Notes", label: "Searchable memory graph", accent: "amber" },
    ],
    footerNote: "Live MCP + Bun + Firestore operating layer",
  },
};

export const PORTFOLIO_OVERVIEW_INFOGRAPHIC: PortfolioOverviewSpec = {
  slug: "portfolio-overview",
  eyebrow: "SYSTEMS ARCHITECTURE PORTFOLIO",
  headline: "Palash Johri — Full-Stack & Agentic AI Engineer",
  subline: "Four production systems spanning governed cloud AI, self-healing QA, commercial SaaS, and MCP tooling.",
  pillars: [
    {
      slug: "enterprise-pharma-ai",
      code: "01",
      title: "Enterprise Pharma AI",
      tagline: "Governed AI workspace with cited answers",
      metric: "3 AI Modules · AWS Bedrock",
      stack: "S3 · FastAPI · LangGraph · Bedrock",
      accent: "amber",
    },
    {
      slug: "qagent",
      code: "02",
      title: "QAgent",
      tagline: "Self-healing tests with ~300ms fast path",
      metric: "~300ms Target · Zero Leaks",
      stack: "Playwright · Jev · Claude Sonnet 4",
      accent: "flame",
    },
    {
      slug: "smarturlink",
      code: "03",
      title: "SmartURLink",
      tagline: "5-language commercial SaaS with billing",
      metric: "5 Locales · Postgres RLS",
      stack: "Next.js · Supabase · Stripe",
      accent: "teal",
    },
    {
      slug: "fabric",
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

export function getInfographicAssetPaths(slug: InfographicSlug) {
  return {
    svg: `/assets/infographics/${slug}-infographic.svg`,
    png: `/assets/infographics/${slug}-infographic.png`,
    webp: `/assets/infographics/${slug}-infographic.webp`,
  };
}
