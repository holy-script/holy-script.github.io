import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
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
        <script dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-[var(--flame)] selection:text-[var(--on-flame)]">
        {children}
      </body>
    </html>
  );
}
