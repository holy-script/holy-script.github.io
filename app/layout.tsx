import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { assetPath } from "@/lib/assets";
import { SITE_URL } from "@/lib/site";
import { SiteProviders } from "@/components/providers/SiteProviders";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SignaturePreloader } from "@/components/layout/SignaturePreloader";
import { PageTransition } from "@/components/layout/PageTransition";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { BloomCurator } from "@/components/bloom/BloomCurator";
import { FloatingContactWidget } from "@/components/contact/FloatingContactWidget";
import "./globals.css";

function readBuildSha(): string {
  const envSha = (process.env.GITHUB_SHA || process.env.NEXT_PUBLIC_BUILD_SHA || "").trim();
  if (envSha) return envSha.slice(0, 7);
  try {
    const metaPath = path.join(process.cwd(), "public", "build-meta.json");
    const raw = fs.readFileSync(metaPath, "utf8");
    const parsed = JSON.parse(raw) as { sha?: string };
    return parsed.sha || "dev";
  } catch {
    return "dev";
  }
}

const BUILD_SHA = readBuildSha();

const OG_IMAGE_URL = `${SITE_URL}og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Palash Johri | Full-Stack & Agentic AI Engineer",
    template: "%s | Palash Johri",
  },
  description:
    "Full-Stack & Agentic AI Engineer shipping enterprise AI platforms, LangGraph/MCP workflows, and production web systems.",
  keywords: [
    "Palash Johri",
    "Full-Stack Engineer",
    "Agentic AI Engineer",
    "LangGraph",
    "AWS Bedrock",
    "MCP",
    "Next.js",
    "FastAPI",
    "TypeScript",
  ],
  authors: [{ name: "Palash Johri", url: SITE_URL }],
  creator: "Palash Johri",
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: assetPath("/icon.svg"), type: "image/svg+xml" },
      { url: assetPath("/favicon.ico"), sizes: "any" },
    ],
    apple: [{ url: assetPath("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  manifest: assetPath("/site.webmanifest"),
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Palash Johri | Full-Stack & Agentic AI Engineer",
    description:
      "Agentic AI. Production Systems. Client delivery, full-stack engineering, and team leadership, from scoping to production.",
    siteName: "Palash Johri",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Palash Johri | Full-Stack & Agentic AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Palash Johri | Full-Stack & Agentic AI Engineer",
    description:
      "Agentic AI. Production Systems. Client delivery, full-stack engineering, and team leadership.",
    images: [OG_IMAGE_URL],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Palash Johri",
  url: SITE_URL,
  email: "mailto:palashjohricool@gmail.com",
  telephone: "+91-9559268346",
  jobTitle: "Full-Stack & Agentic AI Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Chryselys",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "IIT Madras" },
    { "@type": "CollegeOrUniversity", name: "Zhejiang University / UIUC Joint Institute" },
  ],
  sameAs: [
    "https://github.com/holy-script",
    "https://www.linkedin.com/in/palash-johri-3301/",
    "https://devpost.com/holy-script",
    "https://pypi.org/project/openfoci/",
  ],
};

const PREPAINT_SCRIPT = `
(function() {
  try {
    var vibes = ['deep-tide', 'sea-mist', 'twilight-cove', 'driftwood-linen', 'ember-wood'];
    var lightVibes = { 'sea-mist': true, 'driftwood-linen': true };
    var defaults = {
      'deep-tide': ['glass', 'coastal-mix'],
      'sea-mist': ['glass', 'coastal-mix'],
      'twilight-cove': ['glass', 'coastal-mix'],
      'driftwood-linen': ['soft', 'coastal-mix'],
      'ember-wood': ['crisp', 'palash-only']
    };
    var params = new URLSearchParams(window.location.search);
    var urlVibe = params.get('vibe');
    var urlTheme = params.get('theme');
    var storedVibe = localStorage.getItem('hs-vibe');
    var vibe = vibes.indexOf(urlVibe) !== -1
      ? urlVibe
      : (urlTheme === 'light' ? 'sea-mist' : (urlTheme === 'dark' ? 'twilight-cove' : (vibes.indexOf(storedVibe) !== -1 ? storedVibe : 'twilight-cove')));
    var theme = lightVibes[vibe] ? 'light' : 'dark';
    var urlSurface = params.get('surface');
    var storedSurface = localStorage.getItem('hs-surface');
    var surface = (urlSurface === 'glass' || urlSurface === 'soft' || urlSurface === 'crisp')
      ? urlSurface
      : ((!urlVibe && (storedSurface === 'glass' || storedSurface === 'soft' || storedSurface === 'crisp')) ? storedSurface : defaults[vibe][0]);
    var urlElements = params.get('elements');
    var storedElements = localStorage.getItem('hs-elements');
    var validEl = ['coastal-mix', 'coastal-only', 'palash-only', 'minimal'];
    var elements = validEl.indexOf(urlElements) !== -1
      ? urlElements
      : ((!urlVibe && validEl.indexOf(storedElements) !== -1) ? storedElements : defaults[vibe][1]);
    var root = document.documentElement;
    root.dataset.vibe = vibe;
    root.dataset.theme = theme;
    root.dataset.surface = surface;
    root.dataset.elements = elements;
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-vibe="twilight-cove"
      data-theme="dark"
      data-surface="glass"
      data-elements="coastal-mix"
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0c1322" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ebf3f5" />
        <meta name="build-sha" content={BUILD_SHA} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap"
        />
        <link
          rel="alternate"
          type="text/plain"
          href={assetPath("/llms.txt")}
          title="Palash Johri LLMs Engineering Dossier"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <script dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-[var(--flame)] selection:text-[var(--on-flame)]">
        <SiteProviders>
          <SmoothScrollProvider>
            <SignaturePreloader />
            <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[var(--bg)] text-[var(--ink)]">
              <a href="#main-content" className="skip-link">
                Skip to main content
              </a>
              <SiteHeader />
              <main id="main-content" className="flex-1 w-full">
                <PageTransition>{children}</PageTransition>
              </main>
              <SiteFooter />
              <CommandPalette />
              <BloomCurator />
              <FloatingContactWidget />
            </div>
          </SmoothScrollProvider>
        </SiteProviders>
      </body>
    </html>
  );
}
