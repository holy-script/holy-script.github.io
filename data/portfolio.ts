export type ThemeId = "night-tide" | "ember-wood" | "linen-shirt" | "solar-paper";
export type FontId = "grotesk" | "serif" | "bricolage";
export type FloraId = "overhang" | "aura" | "restrained";

export interface FlowerAsset {
  id: number;
  src: string;
  width: number;
  height: number;
  label: string;
}

export const FLOWERS: FlowerAsset[] = [
  { id: 1, src: "/assets/flowers/01.webp", width: 960, height: 751, label: "Palash Canopy #01" },
  { id: 2, src: "/assets/flowers/02.webp", width: 960, height: 914, label: "Palash Cluster #02" },
  { id: 3, src: "/assets/flowers/03.webp", width: 960, height: 627, label: "Palash Branch #03" },
  { id: 4, src: "/assets/flowers/04.webp", width: 864, height: 960, label: "Palash Crown #04" },
  { id: 5, src: "/assets/flowers/05.webp", width: 592, height: 960, label: "Single Flame #05" },
  { id: 6, src: "/assets/flowers/06.webp", width: 548, height: 960, label: "Backlit Raceme #06" },
  { id: 7, src: "/assets/flowers/07.webp", width: 468, height: 960, label: "Butea Spire #07" },
  { id: 8, src: "/assets/flowers/08.webp", width: 960, height: 953, label: "Palash Wreath #08" },
  { id: 9, src: "/assets/flowers/09.webp", width: 792, height: 960, label: "Spring Bloom #09" },
  { id: 10, src: "/assets/flowers/10.webp", width: 565, height: 960, label: "Sacred Flame #10" },
];

export const THEMES: { id: ThemeId; label: string; mode: "dark" | "light"; swatch: string }[] = [
  { id: "night-tide", label: "Night Tide", mode: "dark", swatch: "#0B0C10" },
  { id: "ember-wood", label: "Ember Wood", mode: "dark", swatch: "#140F0D" },
  { id: "linen-shirt", label: "Linen Shirt", mode: "light", swatch: "#F7F3EC" },
  { id: "solar-paper", label: "Solar Paper", mode: "light", swatch: "#FCF9F2" },
];

export const FONTS: { id: FontId; label: string; shortLabel: string }[] = [
  { id: "grotesk", label: "Space Grotesk", shortLabel: "Grotesk" },
  { id: "serif", label: "Instrument Serif", shortLabel: "Serif" },
  { id: "bricolage", label: "Bricolage Grotesque", shortLabel: "Bricolage" },
];

export const FLORA_MODES: { id: FloraId; label: string }[] = [
  { id: "overhang", label: "Overhang" },
  { id: "aura", label: "Botanical Aura" },
  { id: "restrained", label: "Restrained" },
];

export const IDENTITY = {
  name: "Palash Johri",
  monogram: "[P]",
  domain: "holyscript.tech",
  domainUrl: "https://holyscript.tech",
  email: "palashjohricool@gmail.com",
  location: "Hyderabad, India (IST)",
  shortLocation: "HYD · IST",
  githubHandle: "@holy-script",
  githubUrl: "https://github.com/holy-script",
  linkedinHandle: "/in/palash-johri-3301",
  linkedinUrl: "https://linkedin.com/in/palash-johri-3301",
  devpostHandle: "@holy-script",
  devpostUrl: "https://devpost.com/holy-script",
  roleTitle: "Full-Stack & AI Systems Engineer",
  heroSubline:
    "Building autonomous AI agents, reverse-engineered hardware telemetry, and full-stack web products — ",
  heroSublineAccent: "usually in a loud floral shirt.",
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

export const HERO_METRICS = [
  { value: "419+ Tests", label: "Fabric OS Passing Suite & Self-Audit", accent: "primary" as const },
  { value: "3,843+ Nodes", label: "Knowledge Graph & 13 MCP Tools", accent: "teal" as const },
  { value: "10 Hz", label: "OpenFOCI BLE Respiration DSP Stream", accent: "amber" as const },
  { value: "~300ms", label: "QAgent Jev Fast DOM Target Routing", accent: "primary" as const },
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

export interface ShippedSystemSpec {
  problem: string;
  architecture: string;
  impact: string;
}

export interface ShippedSystem {
  code: string;
  tag: string;
  title: string;
  badge: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  spec: ShippedSystemSpec;
}

export const SHIPPED_SYSTEMS: ShippedSystem[] = [
  {
    code: "SYS-01",
    tag: "CYBERNETIC META-OS",
    title: "The Fabric (4F Meta-OS)",
    badge: "419+ TESTS // 13 MCP TOOLS",
    description:
      "Cybernetic personal OS uniting FOCI wearable bio-telemetry, macOS ambient daemons, Telegram bot, Dynamic Island OLED HUD, 3,843+ node Barnes-Hut force-directed knowledge graph, 13-tool MCP server, and 419+ passing tests.",
    stack: ["TypeScript", "Bun", "Next.js", "MCP", "Firestore", "Gemini 2.5"],
    links: [
      { label: "GitHub /fabric", href: "https://github.com/holy-script/fabric" },
      { label: "Live Cockpit", href: "https://fabric-one-sage.vercel.app" },
    ],
    spec: {
      problem: "Fragmented personal telemetry, knowledge vaults, and agent workflows lived across disconnected apps with zero shared context.",
      architecture: "Unified Bun/TypeScript daemon bus + 13-tool MCP server + Firestore state + WebGL Barnes-Hut graph + Dynamic Island OLED HUD.",
      impact: "3,843+ indexed KB nodes, 419+ automated tests passing, and real-time focus/energy governor syncing across desktop & Telegram.",
    },
  },
  {
    code: "SYS-02",
    tag: "HARDWARE REVERSE-ENGINEERING",
    title: "OpenFOCI",
    badge: "PYPI v0.1.1 // 10 HZ BLE DSP",
    description:
      "Right-to-repair open-source BLE driver reverse-engineering the WeChat AirSync (0xFEE7) GATT profile and MD5 WriteKey handshake to revive orphaned Tinylogics FOCI wearables. Streams 10 Hz diaphragmatic respiration DSP to a Three.js Mind Orb cockpit & MQTT/Home Assistant.",
    stack: ["Python", "BLE / CoreBluetooth", "Next.js", "Three.js", "SQLite", "MQTT"],
    links: [
      { label: "GitHub /OpenFOCI", href: "https://github.com/holy-script/OpenFOCI" },
      { label: "PyPI openfoci", href: "https://pypi.org/project/openfoci/" },
    ],
    spec: {
      problem: "Tinylogics FOCI biofeedback wearables were bricked when vendor servers and proprietary apps stopped functioning.",
      architecture: "Clean-room CoreBluetooth/Bleak GATT driver decoding 0xFEE7 AirSync MD5 auth + 10 Hz bandpass respiration DSP + MQTT bridge.",
      impact: "Published openfoci v0.1.1 on PyPI; unlocked full local-first biofeedback telemetry, SQLite logs, and Three.js Mind Orb cockpit.",
    },
  },
  {
    code: "SYS-03",
    tag: "DUAL-ENGINE QA AGENT",
    title: "QAgent",
    badge: "~300MS JEV + BEDROCK SONNET 4",
    description:
      "Autonomous self-healing E2E browser QA agent using dual-engine cognitive routing (~300ms DOM matching via TypeSafe AI Jev + deep reasoning/recovery via Claude Sonnet 4 on AWS Bedrock). Pinned Playwright Chromium, Fernet secret masking, Axe a11y audits, deterministic tape replay, and @xyflow/react SSE live execution graph.",
    stack: ["Python", "FastAPI", "LangGraph", "Playwright", "AWS Bedrock", "Next.js"],
    links: [{ label: "GitHub /QAgent", href: "https://github.com/holy-script/QAgent" }],
    spec: {
      problem: "Pure-LLM browser agents burn seconds per click and break on dynamic DOM shifts; brittle CSS selectors fail on UI refactors.",
      architecture: "LangGraph SQLite-checkpointed router pairing System-1 Jev (~300ms target match) with System-2 Bedrock Sonnet 4 recovery & SSE @xyflow/react graph.",
      impact: "Cut routine step latency to ~300ms while preserving self-healing recovery, deterministic tape replay, Fernet secret safety, and Axe a11y checks.",
    },
  },
  {
    code: "SYS-04",
    tag: "PRODUCTION CLIENT SAAS",
    title: "SmartURLink",
    badge: "STRIPE + SUPABASE + 5 LANGS",
    description:
      "End-to-end production link-management SaaS built and shipped for an Italian client with Stripe subscription billing, Supabase auth/database, and 5-language localization (including English).",
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "i18n (5 langs)"],
    links: [{ label: "smarturlink.com", href: "https://smarturlink.com" }],
    spec: {
      problem: "Client needed a commercial multi-language link-shortening & analytics SaaS ready for European recurring subscriptions.",
      architecture: "Next.js App Router + Supabase RLS Postgres + Stripe Webhook subscription state machine + 5-locale i18n routing.",
      impact: "Shipped production SaaS at smarturlink.com (May–Aug 2025) supporting live Stripe billing and 5 localized markets.",
    },
  },
];

export const ACADEMIC_VENTURE_CARDS = [
  {
    eyebrow: "ACADEMICS // 2021 – PRESENT",
    title: "IIT Madras",
    subtitle: "B.S. in Data Science & Applications",
    status: "B.SC. COMPLETE",
    description:
      "Completed B.Sc.-level credit requirements; completing 4-year B.S. coursework in Deep Learning, Data Visualization Design, Networking, and Privacy & Security.",
    tags: ["Deep Learning", "Data Visualization", "Networking", "Privacy & Security"],
  },
  {
    eyebrow: "ACADEMICS // 2018 – 2020",
    title: "ZJU / UIUC Joint Institute",
    subtitle: "B.Sc./B.Eng Dual Degree · ECE",
    status: "DUAL-DEGREE",
    description:
      "Zhejiang University / University of Illinois Urbana-Champaign Joint Institute foundation in Electronics & Computer Engineering, systems, and signals.",
    tags: ["Computer Engineering", "Signals & Systems", "Embedded"],
  },
  {
    eyebrow: "VENTURES & HONORS",
    title: "SecondBeat & Recognition",
    subtitle: "Flutter BLE Biofeedback · AZ-204 · FOSSEE",
    status: "ACTIVE VENTURE",
    description:
      "Building SecondBeat (clean-room Flutter BLE respiration biofeedback product). Certified Microsoft Azure Developer Associate (AZ-204, 2023) & FOSSEE Python Hackathon Winner (2022).",
    tags: ["Flutter BLE", "AZ-204 (2023)", "FOSSEE Winner (2022)", "JLPT N5"],
  },
];

export const EXPERIENCE_CARDS = [
  {
    eyebrow: "FULL-TIME // HYDERABAD · ~1.5 YRS",
    title: "Chryselys",
    subtitle: "Full-Stack & AI Developer",
    status: "ACTIVE ROLE",
    description:
      "Building enterprise pharmaceutical consulting software — segmentation & targeting platforms, trend-based forecasting tools, and document-interactive AI chat dashboards. Also conducts technical interviews for full-stack developer candidates.",
    tags: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "WebSockets",
      "AWS S3",
      "AWS Bedrock",
    ],
  },
  {
    eyebrow: "ACADEMICS // WEEKENDS",
    title: "IIT Madras",
    subtitle: "BS in Data Science & Applications",
    status: "B.SC. COMPLETE",
    description:
      "Completed B.Sc. credit requirements; completing 4-year BS coursework (Deep Learning, Data Visualization Design, Networking, Privacy & Security) on weekends.",
    tags: ["Deep Learning", "Data Visualization Design", "Networking", "Privacy & Security"],
  },
  {
    eyebrow: "VENTURES // INDEPENDENT & STUDIO",
    title: "SecondBeat & Select Studio",
    subtitle: "Clean-Room Biofeedback + Client Automation",
    status: "ACTIVE VENTURE",
    description:
      "SecondBeat: Clean-room local-first cross-platform Flutter app & biofeedback product built around wearable respiration telemetry. Select Studio & Automation Builds: Production client SaaS shipping (SmartURLink) and automated n8n + Gemini API lead-qualification and legal document workflows.",
    tags: ["Flutter", "BLE Telemetry", "n8n", "Gemini API", "Stripe SaaS"],
  },
];

export const NOW_ITEMS = [
  {
    key: "01 // FABRIC",
    text: "Evolving Fabric OS proactive cloud workflows and ambient personal telemetry.",
  },
  {
    key: "02 // SECONDBEAT",
    text: "Shipping SecondBeat clean-room Flutter BLE biofeedback & respiration DSP.",
  },
  {
    key: "03 // JAPANESE",
    text: "Studying Japanese (JLPT N5 done → targeting N3/N2 & engineering roles in Japan).",
  },
  {
    key: "04 // GODOT LABS",
    text: "Prototyping agent-driven 2D/physics indie games in Godot.",
  },
];

export const HUMAN_BIO = {
  eyebrow: "HUMAN // NAMED AFTER THE FLAME OF THE FOREST",
  headline: "Palash Johri",
  copy: "Named after the Palash flower (Flame of the Forest). Usually coding in a loud floral shirt, riding highways on a Yamaha FZ-X, stargazing outside city light pollution, or practicing electric guitar. Also a performing ventriloquist (yes, really) — surprisingly useful for live demos.",
  traits: ["Loud Floral Shirts", "Yamaha FZ-X", "Stargazing", "Electric Guitar", "Ventriloquist"],
};
