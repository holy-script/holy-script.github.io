import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { assetPath } from "@/lib/assets";
import { SiteProviders } from "@/components/providers/SiteProviders";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageTransition } from "@/components/layout/PageTransition";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { BloomCurator } from "@/components/bloom/BloomCurator";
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

export const metadata: Metadata = {
  title: "Palash Johri — Full-Stack & AI Systems Engineer | holyscript.tech",
  description:
    "Engineering portfolio of Palash Johri: autonomous AI agents (The Fabric, QAgent), reverse-engineered hardware telemetry (OpenFOCI, SecondBeat), and production SaaS.",
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Palash Johri",
  url: "https://holyscript.tech",
  email: "mailto:palashjohricool@gmail.com",
  telephone: "+91-9559268346",
  jobTitle: "Full-Stack & AI Systems Engineer",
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
    var params = new URLSearchParams(window.location.search);
    var urlTheme = params.get('theme');
    var stored = localStorage.getItem('hs-theme');
    var theme = (urlTheme === 'light' || urlTheme === 'dark')
      ? urlTheme
      : ((stored === 'light' || stored === 'dark') ? stored : 'dark');
    document.documentElement.dataset.theme = theme;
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
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark" />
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
          </div>
        </SiteProviders>
      </body>
    </html>
  );
}
