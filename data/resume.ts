// AUTO-GENERATED FROM resume/resume.yaml BY scripts/build-resume.mjs. DO NOT EDIT MANUALLY.

export interface ResumeProfile {
  network: string;
  username: string;
  url: string;
}

export interface ResumeExperience {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  dateRange: string;
  location: string;
  current: boolean;
  url?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ResumeProject {
  name: string;
  code: string;
  tagline: string;
  url?: string;
  liveUrl?: string;
  highlights: string[];
  stack: string[];
}

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  dateRange: string;
  status: string;
  details: string;
}

export interface ResumeHonor {
  title: string;
  issuer: string;
  year: string;
}

export interface ResumeData {
  basics: {
    name: string;
    label: string;
    email: string;
    phone: string;
    website: string;
    location: {
      city: string;
      region: string;
      countryCode: string;
      timezone: string;
      display: string;
    };
    summary: string;
    profiles: ResumeProfile[];
  };
  experience: ResumeExperience[];
  projects: ResumeProject[];
  skills: ResumeSkillGroup[];
  education: ResumeEducation[];
  honors: ResumeHonor[];
}

export const RESUME_DATA: ResumeData = {
  "basics": {
    "name": "Palash Johri",
    "label": "Full-Stack & Agentic AI Engineer",
    "email": "palashjohricool@gmail.com",
    "phone": "+91 9559268346",
    "website": "https://holy-script.github.io/",
    "location": {
      "city": "Hyderabad",
      "region": "Telangana",
      "countryCode": "IN",
      "timezone": "IST",
      "display": "Hyderabad, India (IST)"
    },
    "summary": "Full-Stack & Agentic AI Engineer working directly with enterprise and startup teams to design, lead, and ship production AI agents and full-stack software across Next.js, TypeScript, FastAPI, LangGraph, AWS Bedrock, and MCP.",
    "profiles": [
      {
        "network": "GitHub",
        "username": "holy-script",
        "url": "https://github.com/holy-script"
      },
      {
        "network": "LinkedIn",
        "username": "palash-johri-3301",
        "url": "https://www.linkedin.com/in/palash-johri-3301/"
      },
      {
        "network": "Devpost",
        "username": "holy-script",
        "url": "https://devpost.com/holy-script"
      }
    ]
  },
  "experience": [
    {
      "id": "chryselys",
      "company": "Chryselys",
      "role": "Full-Stack & AI Developer (Associate)",
      "employmentType": "Full-time",
      "startDate": "2025-08",
      "endDate": "Present",
      "dateRange": "Aug 2025 – Present",
      "location": "Hyderabad, Telangana, India · Hybrid",
      "current": true,
      "summary": "Lead cross-functional engineering teams architecting, deploying, and scaling enterprise agentic AI systems on AWS for global pharmaceutical clients, while mentoring and interviewing full-stack engineers.",
      "highlights": [
        "Lead cross-functional teams building enterprise pharma AI platforms (segmentation, forecasting, and document-interactive chat dashboards) using Next.js, TypeScript, FastAPI, LangGraph, LangChain, AWS S3, and AWS Bedrock.",
        "Architected QAgent, a dual-engine cognitive QA router pairing ~300ms DOM target matching (TypeSafe AI Jev) with Claude Sonnet 4 on AWS Bedrock, LangGraph SQLite checkpointing, and live @xyflow/react SSE execution graphs."
      ],
      "stack": [
        "Next.js",
        "TypeScript",
        "FastAPI",
        "LangGraph",
        "LangChain",
        "AWS Bedrock",
        "AWS S3"
      ]
    },
    {
      "id": "flowspace",
      "company": "FlowSpace",
      "role": "Contractor",
      "employmentType": "Freelance",
      "startDate": "2025-02",
      "endDate": "2026-01",
      "dateRange": "Feb 2025 – Jan 2026",
      "location": "Remote",
      "current": false,
      "summary": "Delivered full-stack web product features, API integrations, and production workflow engineering on contract.",
      "highlights": [
        "Shipped end-to-end full-stack web features, resilient backend API workflows, and responsive UI components across fast-moving contract delivery sprints."
      ],
      "stack": [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL"
      ]
    },
    {
      "id": "jennings",
      "company": "Jennings Consulting Services",
      "role": "N8N AI Automation Developer",
      "employmentType": "Freelance",
      "startDate": "2025-05",
      "endDate": "2025-10",
      "dateRange": "May 2025 – Oct 2025",
      "location": "Remote",
      "current": false,
      "summary": "Engineered automated TCPA/TILA legal violation workflows combining n8n, TypeScript, CRM triggers, and Gemini APIs.",
      "highlights": [
        "Automated TCPA/TILA legal violation screening, CRM intake triggers, Google Workspace pipelines, and Gemini API structured document generation for autonomous case handling."
      ],
      "stack": [
        "n8n",
        "TypeScript",
        "Gemini API",
        "Google Workspace",
        "Webhooks"
      ]
    },
    {
      "id": "urlink",
      "company": "URLINK",
      "role": "Full Stack Developer",
      "employmentType": "Freelance",
      "startDate": "2025-05",
      "endDate": "2025-08",
      "dateRange": "May 2025 – Aug 2025",
      "location": "Remote",
      "current": false,
      "url": "https://smarturlink.com",
      "summary": "Built and shipped smarturlink.com, an end-to-end link-management & analytics SaaS platform.",
      "highlights": [
        "Engineered and launched SmartURLink (smarturlink.com) with Next.js, TypeScript, Node.js, Supabase auth/DB, Stripe recurring subscriptions, and 5-language i18n localization."
      ],
      "stack": [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Supabase",
        "Stripe",
        "i18n"
      ]
    },
    {
      "id": "rthetapi",
      "company": "rthetapi",
      "role": "Jr. MERN Stack Developer",
      "employmentType": "Full-time",
      "startDate": "2023-08",
      "endDate": "2024-07",
      "dateRange": "Aug 2023 – Jul 2024",
      "location": "Lucknow, Uttar Pradesh, India · Remote",
      "current": false,
      "summary": "Modernized backend services and automated cloud CI/CD pipelines across Hapi.js, Node.js, MongoDB, and AWS EC2.",
      "highlights": [
        "Modernized Hapi.js, Node.js, and MongoDB backend architecture and automated zero-downtime CI/CD deployment pipelines using GitHub Actions and AWS EC2."
      ],
      "stack": [
        "Node.js",
        "Hapi.js",
        "MongoDB",
        "React",
        "GitHub Actions",
        "AWS EC2"
      ]
    }
  ],
  "projects": [
    {
      "name": "QAgent",
      "code": "SYS-01",
      "tagline": "Self-healing E2E browser QA agent with ~300ms Jev + AWS Bedrock Claude Sonnet 4",
      "url": "https://github.com/holy-script/QAgent",
      "highlights": [
        "Combined ~300ms DOM target matching (Jev) with AWS Bedrock Claude Sonnet 4 recovery, pinned Playwright Chromium, Fernet secret masking, Axe a11y audits, and deterministic CI tape replay."
      ],
      "stack": [
        "Python",
        "FastAPI",
        "LangGraph",
        "Playwright",
        "AWS Bedrock",
        "Next.js"
      ]
    },
    {
      "name": "The Fabric (MCP Server & AI Workflow Hub)",
      "code": "SYS-02",
      "tagline": "13-tool MCP server and workflow hub unifying Firestore, Notion, Calendar & Telegram",
      "url": "https://github.com/holy-script/fabric",
      "liveUrl": "https://fabric-one-sage.vercel.app",
      "highlights": [
        "Built a 13-tool Model Context Protocol (MCP) server and AI workflow hub unifying Firestore working memory, Notion, Calendar, Telegram, and a 3,843+ node knowledge base with 419+ passing automated tests."
      ],
      "stack": [
        "TypeScript",
        "Bun",
        "Next.js",
        "MCP",
        "Firestore",
        "Gemini 2.5"
      ]
    },
    {
      "name": "OpenFOCI",
      "code": "SYS-03",
      "tagline": "Right-to-repair open-source BLE wearable driver & 10 Hz respiration DSP (PyPI v0.1.1)",
      "url": "https://github.com/holy-script/OpenFOCI",
      "liveUrl": "https://pypi.org/project/openfoci/",
      "highlights": [
        "Reverse-engineered WeChat AirSync (0xFEE7) GATT & MD5 WriteKey handshake to revive Tinylogics FOCI wearables; streams 10 Hz diaphragmatic DSP locally to SQLite and MQTT/Home Assistant."
      ],
      "stack": [
        "Python",
        "CoreBluetooth",
        "Next.js",
        "SQLite",
        "MQTT"
      ]
    },
    {
      "name": "SecondBeat",
      "code": "SYS-04",
      "tagline": "Local-first cross-platform Flutter BLE biofeedback & respiration pacing app",
      "highlights": [
        "Built local-first cross-platform Flutter biofeedback & paced-breathing app streaming live wearable respiration telemetry."
      ],
      "stack": [
        "Flutter",
        "Dart",
        "BLE",
        "DSP"
      ]
    }
  ],
  "skills": [
    {
      "category": "Languages & Web",
      "items": [
        "TypeScript",
        "Python",
        "JavaScript",
        "SQL",
        "Next.js",
        "React",
        "Tailwind CSS",
        "FastAPI",
        "Node.js",
        "Hapi.js"
      ]
    },
    {
      "category": "AI & Agentic Systems",
      "items": [
        "LangGraph",
        "LangChain",
        "AWS Bedrock",
        "Claude Sonnet 4",
        "Gemini API",
        "MCP",
        "Playwright",
        "@xyflow/react"
      ]
    },
    {
      "category": "Cloud, Data & Hardware",
      "items": [
        "AWS (S3, EC2)",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
        "Firestore",
        "SQLite",
        "Redis",
        "Stripe",
        "GitHub Actions",
        "BLE / CoreBluetooth",
        "MQTT",
        "n8n"
      ]
    }
  ],
  "education": [
    {
      "institution": "IIT Madras",
      "degree": "B.S. in Data Science and Applications",
      "dateRange": "2021 – Present",
      "status": "B.Sc.-level credits complete",
      "details": "Deep Learning, Data Visualization Design, Networking, Privacy & Security (completing 4-year B.S. coursework)."
    },
    {
      "institution": "Zhejiang University / UIUC Joint Institute",
      "degree": "B.Sc./B.Eng, Electronics & Computer Engineering",
      "dateRange": "2018 – 2020",
      "status": "Dual-Degree Track",
      "details": "Foundational coursework in computer architecture, embedded electronics, signals, and software engineering."
    }
  ],
  "honors": [
    {
      "title": "Microsoft Azure Developer Associate (AZ-204)",
      "issuer": "Microsoft",
      "year": "2023"
    },
    {
      "title": "FOSSEE Python Hackathon Winner",
      "issuer": "IIT Bombay / FOSSEE",
      "year": "2022"
    },
    {
      "title": "Japanese Language Proficiency (JLPT N5)",
      "issuer": "Japan Foundation",
      "year": "Dec 2026"
    }
  ]
};
