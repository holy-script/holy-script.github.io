import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { assetPath } from "@/lib/assets";
import { SiteProviders } from "@/components/providers/SiteProviders";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageTransition } from "@/components/layout/PageTransition";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { BloomCurator } from "@/components/bloom/BloomCurator";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["600", "700"],
  display: "swap",
});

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
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark" />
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
