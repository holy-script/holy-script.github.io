import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cpu,
  Download,
  FileText,
  FlaskConical,
  Terminal,
  User,
} from "lucide-react";
import { CASE_STUDIES, CORE_STACK, IDENTITY } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { MindOrbCanvas } from "@/components/interactive/MindOrbCanvas";
import { HeroTelemetryPanel } from "@/components/interactive/HeroTelemetryPanel";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { MathCurveGlyph } from "@/components/MathCurveGlyph";

const FEATURED_SYSTEMS = CASE_STUDIES.filter((cs) => cs.featured);

const PORTALS = [
  {
    href: "/work",
    code: "01",
    title: "Shipped Systems",
    desc: "Filterable Bento archive & interactive SVG architecture deep-dives.",
    icon: Cpu,
  },
  {
    href: "/experience",
    code: "02",
    title: "Experience Timeline",
    desc: "5 verified roles (Chryselys → rthetapi), IIT Madras, ZJU/UIUC & honors.",
    icon: Briefcase,
  },
  {
    href: "/lab",
    code: "03",
    title: "Live Lab & Prototypes",
    desc: "Playable 2.5D Raycaster, Fabric cockpit, Jev FSM boss AI, Git Koi & SpriteStack.",
    icon: FlaskConical,
  },
  {
    href: "/about",
    code: "04",
    title: "About & Principles",
    desc: "Engineering philosophy, technical /now focus & studio portrait.",
    icon: User,
  },
  {
    href: "/resume",
    code: "05",
    title: "Resume & /llms.txt",
    desc: "Single-source ATS dossier, 1-page PDF, JSON Resume & Markdown copy.",
    icon: FileText,
  },
];

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Top Micro-Telemetry Strip */}
      <div className="w-full border-b border-[var(--grid)] bg-[var(--inset)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
          <div className="flex items-center gap-2">
            <MathCurveGlyph size={16} />
            <span>{IDENTITY.availability}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[var(--teal)]">{IDENTITY.location}</span>
            <span className="hidden sm:inline">⌘K COMMAND PALETTE</span>
          </div>
        </div>
      </div>

      {/* HERO SECTION (3-Second Hook + WebGL Mind Orb + Game-Juice Telemetry) */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-8 pb-12 md:pt-10 md:pb-16 space-y-6">
        <div className="relative border border-[var(--grid)] bg-[var(--grid)] grid grid-cols-1 lg:grid-cols-12 gap-[1px]">
          <BloomAccent slot="hero" priority />

          {/* Left: 3-Second Hook (7 cols) */}
          <div className="lg:col-span-7 bg-[var(--surface)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4 pr-12 sm:pr-24">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] self-start">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[var(--teal)]" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--teal)]" />
                </span>
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--flame)]">
                  {IDENTITY.roleTitle}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.04] text-[var(--ink)]">
                Autonomous AI Agents,{" "}
                <span className="text-[var(--flame)]">Hardware Telemetry</span> &amp; Production Systems.
              </h1>

              <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl leading-relaxed">
                {IDENTITY.heroSubline}
              </p>
            </div>

            {/* Core Stack Strip */}
            <div className="flex flex-col gap-2.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
                CORE STACK // PRODUCTION RUNTIME
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CORE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/work"
                className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-5 py-3 min-h-[44px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-2"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <a
                href={assetPath("/Palash_Johri_Resume.pdf")}
                download="Palash_Johri_Resume.pdf"
                className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-3 min-h-[44px] bg-[var(--inset)] hover:bg-[var(--elevated)] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--flame)] inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
                <span>1-Page PDF</span>
              </a>
              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-3 min-h-[44px] bg-[var(--surface)] hover:bg-[var(--inset)] text-[var(--ink)] border border-[var(--grid)] hover:border-[var(--teal)] inline-flex items-center gap-2"
              >
                <Terminal className="w-4 h-4 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
                <span>{IDENTITY.githubHandle}</span>
              </a>
            </div>
          </div>

          {/* Right: WebGL2 Mind Orb Centerpiece (5 cols) */}
          <div className="lg:col-span-5 bg-[var(--surface)]">
            <MindOrbCanvas />
          </div>
        </div>

        {/* Game-Juice CLI & Telemetry Strip */}
        <HeroTelemetryPanel />
      </section>

      {/* FLAGSHIP BENTO TEASER */}
      <section className="w-full border-t border-[var(--grid)] bg-[var(--inset)] py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[var(--grid)]">
            <div>
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
                FLAGSHIP SYSTEMS // CASE STUDIES
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)] mt-1">
                Built &amp; Shipped in Production
              </h2>
            </div>
            <Link
              href="/work"
              className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--flame)] hover:underline inline-flex items-center gap-1"
            >
              <span>All 5 Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
            {FEATURED_SYSTEMS.map((sys, idx) => (
              <StaggerReveal key={sys.slug} index={idx} className="h-full">
                <SpotlightCard portal className="p-6 h-full flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--grid)]">
                    <span className="font-mono-tech text-[11px] font-bold text-[var(--flame)]">
                      {sys.code} <span className="text-[var(--muted)] font-normal">{"//"} {sys.tag}</span>
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                      {sys.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl text-[var(--ink)]">{sys.title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{sys.tagline}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--grid)]">
                  <div className="flex flex-wrap gap-1.5">
                    {sys.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/work/${sys.slug}`}
                    className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 min-h-[34px] border border-[var(--border-strong)] bg-[var(--inset)] hover:border-[var(--flame)] hover:text-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1"
                  >
                    <span>Architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
                </SpotlightCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK ROUTE PORTALS */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-12 pb-6">
        <div className="pb-4 mb-5 border-b border-[var(--grid)] flex items-center justify-between">
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--amber)]">
            DIRECTORY // SITE ROUTES
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--muted)]">
            PRESS ⌘K ANYWHERE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
          {PORTALS.map((portal) => {
            const Icon = portal.icon;
            return (
              <Link key={portal.href} href={portal.href} className="block group">
                <SpotlightCard className="h-full p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] font-bold text-[var(--flame)]">
                      {portal.code}
                    </span>
                    <Icon
                      className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--flame)] transition-colors"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-[var(--ink)] group-hover:text-[var(--flame)] transition-colors">
                      {portal.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">{portal.desc}</p>
                  </div>
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
