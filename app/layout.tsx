import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import { assetPath } from "@/lib/assets";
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
  weight: ["500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Palash Johri — Full-Stack & AI Systems Engineer | holyscript.tech",
  description:
    "Tropical Brutalism portfolio of Palash Johri: autonomous AI agents, reverse-engineered hardware telemetry (OpenFOCI, Fabric OS, QAgent), and full-stack web products.",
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
    {
      "@type": "CollegeOrUniversity",
      name: "IIT Madras",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Zhejiang University / UIUC Joint Institute",
    },
  ],
  sameAs: [
    "https://github.com/holy-script",
    "https://www.linkedin.com/in/palash-johri-3301/",
    "https://devpost.com/holy-script",
    "https://pypi.org/project/openfoci/",
  ],
  knowsAbout: [
    "Agentic AI Systems",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "LangGraph",
    "AWS Bedrock",
    "Model Context Protocol (MCP)",
    "Bluetooth Low Energy (BLE) Telemetry",
    "Playwright",
  ],
};

const PREPAINT_SCRIPT = `
(function() {
  try {
    var params = new URLSearchParams(window.location.search);
    var validThemes = ['night-tide', 'ember-wood', 'linen-shirt', 'solar-paper'];
    var validFonts = ['grotesk', 'serif', 'bricolage'];
    var validFloras = ['overhang', 'aura', 'restrained'];

    var storedTheme = localStorage.getItem('hs-theme');
    var theme = validThemes.indexOf(params.get('theme')) !== -1
      ? params.get('theme')
      : (validThemes.indexOf(storedTheme) !== -1 ? storedTheme : 'night-tide');

    var storedFont = localStorage.getItem('hs-font');
    var font = validFonts.indexOf(params.get('font')) !== -1
      ? params.get('font')
      : (validFonts.indexOf(storedFont) !== -1 ? storedFont : 'grotesk');

    var storedFlora = localStorage.getItem('hs-flora');
    var flora = validFloras.indexOf(params.get('flora')) !== -1
      ? params.get('flora')
      : (validFloras.indexOf(storedFlora) !== -1 ? storedFlora : 'overhang');

    var root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.font = font;
    root.dataset.flora = flora;

    var scheme = (theme === 'linen-shirt' || theme === 'solar-paper') ? 'light' : 'dark';
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', scheme);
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
      data-theme="night-tide"
      data-font="grotesk"
      data-flora="overhang"
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${bricolageGrotesque.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark light" />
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
        {children}
      </body>
    </html>
  );
}
