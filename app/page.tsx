import Link from "next/link";
import { ArrowRight, Download, Terminal } from "lucide-react";
import { CASE_STUDIES, CORE_STACK, IDENTITY, PROOF_BAR_ITEMS } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { TideDivider } from "@/components/bloom/TideDivider";
import { DeliveryPillarsCard } from "@/components/home/DeliveryPillarsCard";
import { CoreWorkSpotlight } from "@/components/home/CoreWorkSpotlight";
import { GithubActivityStrip } from "@/components/home/GithubActivityStrip";
import { KineticKeywordBand } from "@/components/home/KineticKeywordBand";
import { MetricStrip } from "@/components/home/MetricStrip";
import { ThinkingNotes } from "@/components/home/ThinkingNotes";
import { ClosingCta } from "@/components/home/ClosingCta";
import { MathCurveGlyph } from "@/components/MathCurveGlyph";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ReaderLensToggle } from "@/components/ui/ReaderLensToggle";

const FEATURED_SYSTEMS = CASE_STUDIES.filter((cs) => cs.featured);

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Minimal Availability Strip */}
      <div className="w-full border-b border-[var(--grid)] bg-[var(--inset)]">
        <Container className="py-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs text-[var(--muted)]">
          <div className="flex items-center gap-2">
            <MathCurveGlyph size={18} />
            <span>{IDENTITY.availability}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[var(--teal)]">{IDENTITY.location}</span>
            <span className="hidden sm:inline text-xs tracking-wider uppercase">⌘K</span>
          </div>
        </Container>
      </div>

      {/* HERO SECTION: Punchy 4-Word Headline + 3-Pillar Delivery Card */}
      <section className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 pt-8 pb-12 md:pt-12 md:pb-16 space-y-6">
        <div className="relative">
          <BloomAccent slot="hero" priority />
          <div className="hero-shell relative border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--glass-border)]">

            {/* Left: High-Contrast Display Hook (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-7">
            <div className="flex flex-col gap-5 pr-24 sm:pr-32">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] self-start max-w-full">
                <span className="w-2 h-2 rounded-full bg-[var(--teal)] shrink-0" aria-hidden="true" />
                <span className="font-mono-tech text-xs font-semibold tracking-wide text-[var(--flame)] truncate">
                  {IDENTITY.roleTitle}
                </span>
              </div>

              <SplitHeadline
                as="h1"
                className="font-display text-4xl sm:text-5xl xl:text-[64px] leading-[1.02] tracking-[-0.035em] text-[var(--ink)]"
              >
                <span className="text-[var(--flame)] block">Agentic AI.</span>
                <span className="block">Production Systems.</span>
              </SplitHeadline>

              <p className="text-[15px] sm:text-base text-[var(--muted)] max-w-[60ch] leading-[1.6]">
                {IDENTITY.heroSubline}
              </p>
            </div>

            {/* Core Stack Strip */}
            <div className="flex flex-col gap-2.5">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--muted)]">
                Core Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CORE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-xs px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <MagneticButton strength={9}>
                <Link
                  href="/work"
                  className="group tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-5 py-3 min-h-[44px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] hover:shadow-[0_0_24px_-6px_var(--aura-glow)] inline-flex items-center gap-2"
                >
                  <span>View Selected Work</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </MagneticButton>
              <MagneticButton strength={7}>
                <a
                  href={assetPath("/Palash_Johri_Resume.pdf")}
                  download="Palash_Johri_Resume.pdf"
                  className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-3 min-h-[44px] bg-[var(--inset)] hover:bg-[var(--elevated)] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--flame)] inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </MagneticButton>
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
            <div className="lg:col-span-5">
              <DeliveryPillarsCard />
            </div>
          </div>
        </div>

        {/* Clean 3-Column Verified Proof Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md divide-y md:divide-y-0 md:divide-x divide-[var(--glass-border)]">
          {PROOF_BAR_ITEMS.map((item) => (
            <div
              key={item.title}
              className="px-6 py-4 flex flex-col gap-1"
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
              <span className="text-[15px] text-[var(--muted)]">{item.detail}</span>
            </div>
          ))}
        </div>

        {/* Compact Build-Time GitHub Shipping Activity Strip */}
        <GithubActivityStrip />
      </section>

      {/* Subtle Ocean Caustic Section Divider */}
      <TideDivider />

      {/* Scroll-Scrubbed Low-Contrast Editorial Keyword Band */}
      <KineticKeywordBand />

      {/* CORE WORK GSAP SCROLLTRIGGER PINNED & SCRUBBED SHOWCASE */}
      <section className="w-full bg-[var(--inset)] py-12 md:py-16">
        <Container className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeader
              eyebrow="Selected Work"
              title="Core Systems & Client Delivery"
              subtitle="Outcomes first, with architecture and technical proof inside each case study."
              actionLabel="All Work & Side Quests"
              actionHref="/work"
              tone="flame"
              scrollTriggered
            />
            <ReaderLensToggle className="self-start sm:self-end" />
          </div>

          <CoreWorkSpotlight systems={FEATURED_SYSTEMS} />
        </Container>
      </section>

      {/* Subtle Ocean Caustic Section Divider */}
      <TideDivider variant="driftwood" />

      {/* Verified Outcome Metrics Strip */}
      <section className="w-full border-t border-[var(--grid)] bg-[var(--bg)]">
        <Container className="py-10">
          <MetricStrip />
        </Container>
      </section>

      {/* "How I Think": 3 Scroll-Triggered Expandable Notes */}
      <section className="w-full border-t border-[var(--grid)] bg-[var(--bg)] py-12 md:py-16">
        <Container>
          <ThinkingNotes />
        </Container>
      </section>

      {/* Warm Closing Invitation Card */}
      <section className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 pt-2 pb-6">
        <ClosingCta />
      </section>
    </div>
  );
}
