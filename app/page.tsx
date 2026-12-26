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
import { CASE_STUDIES, CORE_STACK, IDENTITY, PROOF_BAR_ITEMS } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { DeliveryPillarsCard } from "@/components/home/DeliveryPillarsCard";
import { SpotlightCard } from "@/components/interactive/SpotlightCard";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { WorkCardVisual } from "@/components/work/WorkCardVisual";
import { MathCurveGlyph } from "@/components/MathCurveGlyph";

const FEATURED_SYSTEMS = CASE_STUDIES.filter((cs) => cs.featured);

const PORTALS = [
  {
    href: "/work",
    code: "01",
    title: "Selected Work",
    desc: "Enterprise AI, SaaS & side quests",
    icon: Cpu,
  },
  {
    href: "/experience",
    code: "02",
    title: "Experience",
    desc: "5 roles · IITM · AZ-204",
    icon: Briefcase,
  },
  {
    href: "/lab",
    code: "03",
    title: "Lab",
    desc: "Live cockpit, QAgent & prototypes",
    icon: FlaskConical,
  },
  {
    href: "/about",
    code: "04",
    title: "About",
    desc: "Background, principles & /now",
    icon: User,
  },
  {
    href: "/resume",
    code: "05",
    title: "Resume",
    desc: "ATS PDF, JSON & /llms.txt",
    icon: FileText,
  },
];

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Minimal Availability Strip */}
      <div className="w-full border-b border-[var(--grid)] bg-[var(--inset)]">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[var(--muted)]">
          <div className="flex items-center gap-2">
            <MathCurveGlyph size={14} />
            <span>{IDENTITY.availability}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[var(--teal)]">{IDENTITY.location}</span>
            <span className="hidden sm:inline text-[10px] tracking-wider uppercase">⌘K</span>
          </div>
        </div>
      </div>

      {/* HERO SECTION: Punchy 4-Word Headline + 3-Pillar Delivery Card */}
      <section className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 pt-8 pb-12 md:pt-12 md:pb-16 space-y-6">
        <div className="relative border border-[var(--grid)] bg-[var(--grid)] grid grid-cols-1 lg:grid-cols-12 gap-[1px]">
          <BloomAccent slot="hero" priority />

          {/* Left: High-Contrast Display Hook (7 cols) */}
          <div className="lg:col-span-7 bg-[var(--surface)] p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-7">
            <div className="flex flex-col gap-5 pr-16 sm:pr-24">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] self-start max-w-full">
                <span className="w-2 h-2 rounded-full bg-[var(--teal)] shrink-0" aria-hidden="true" />
                <span className="font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-wide text-[var(--flame)] truncate">
                  {IDENTITY.roleTitle}
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[68px] leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
                <span className="text-[var(--flame)] block">Agentic AI.</span>
                <span className="block">Production Systems.</span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--muted)] max-w-xl leading-relaxed">
                {IDENTITY.heroSubline}
              </p>
            </div>

            {/* Core Stack Strip */}
            <div className="flex flex-col gap-2.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
                Core Stack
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
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <a
                href={assetPath("/Palash_Johri_Resume.pdf")}
                download="Palash_Johri_Resume.pdf"
                className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-3 min-h-[44px] bg-[var(--inset)] hover:bg-[var(--elevated)] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--flame)] inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Resume PDF</span>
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

          {/* Right: 3-Pillar Delivery Card (5 cols) */}
          <div className="lg:col-span-5 bg-[var(--surface)]">
            <DeliveryPillarsCard />
          </div>
        </div>

        {/* Clean 3-Column Verified Proof Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
          {PROOF_BAR_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-[var(--inset)] px-6 py-4 flex flex-col gap-1"
            >
              <span
                className={`font-display text-lg ${
                  item.tone === "flame"
                    ? "text-[var(--flame)]"
                    : item.tone === "amber"
                      ? "text-[var(--amber)]"
                      : "text-[var(--teal)]"
                }`}
              >
                {item.title}
              </span>
              <span className="text-sm text-[var(--muted)]">{item.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CORE WORK BENTO */}
      <section className="w-full border-t border-[var(--grid)] bg-[var(--inset)] py-12 md:py-14">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[var(--grid)]">
            <div>
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
                Selected Work
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)] mt-1">
                Core Systems &amp; Client Delivery
              </h2>
            </div>
            <Link
              href="/work"
              className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--flame)] hover:underline inline-flex items-center gap-1"
            >
              <span>All Work &amp; Side Quests</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
            {FEATURED_SYSTEMS.map((sys, idx) => (
              <StaggerReveal key={sys.slug} index={idx} className="h-full">
                <SpotlightCard portal className="group h-full flex flex-col justify-between">
                  <div>
                    <WorkCardVisual slug={sys.slug} />
                    <div className="p-5 sm:p-6 flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--grid)]">
                        <span className="font-mono-tech text-[11px] font-semibold text-[var(--flame)]">
                          {sys.code} <span className="text-[var(--muted)] font-normal">· {sys.category}</span>
                        </span>
                        <span className="font-mono-tech text-[10px] tracking-wide px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                          {sys.badge}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl text-[var(--ink)]">{sys.title}</h3>
                      <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-2">{sys.tagline}</p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--grid)]">
                    <div className="flex flex-wrap gap-1.5">
                      {sys.stack.slice(0, 3).map((tech) => (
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
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </SpotlightCard>
              </StaggerReveal>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECTORY PORTALS */}
      <section className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 pt-12 pb-6">
        <div className="pb-4 mb-5 border-b border-[var(--grid)] flex items-center justify-between">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--amber)]">
            Directory
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--muted)]">
            Press ⌘K anywhere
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
