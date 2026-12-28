import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How this portfolio handles cookieless analytics, contact form privacy, and instant opt-out.",
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Cookieless Aggregate Analytics",
    body: "Visits, route dwell time, scroll depth milestones, and click intent are measured without tracking cookies, cross-site identifiers, or advertising networks. Session context (such as a landing ?ref= tag and recent routes) lives only in temporary browser sessionStorage and clears when your tab closes.",
    tone: "text-[var(--teal)]",
  },
  {
    icon: Lock,
    title: "Zero Raw IP Storage & Masked Inputs",
    body: "First-party events go to my private Fabric relay without storing raw IP addresses. When optional PostHog Cloud or Microsoft Clarity telemetry is enabled, both run in cookieless mode with no cookies and no person profiles, powering heatmaps, anonymous desktop replays, Core Web Vitals, and error telemetry. All contact form inputs are masked via data-ph-no-capture and data-clarity-mask, so private messages are never captured.",
    tone: "text-[var(--flame)]",
  },
  {
    icon: EyeOff,
    title: "Instant Opt-Out",
    body: "Automated browsers (navigator.webdriver), localhost development, and any session opened with ?no-track=1 are excluded completely. If you use an ad blocker or disable network requests, analytics fail silently with zero console errors or UI disruption.",
    tone: "text-[var(--amber)]",
  },
] as const;

export default function PrivacyPage() {
  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <header className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8">
        <BloomAccent slot="work" assetIdOverride="palash-04" />
        <div className="pr-16 sm:pr-24 space-y-2">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--teal)]">
            Privacy
          </span>
          <SplitHeadline
            as="h1"
            className="font-display text-4xl sm:text-5xl text-[var(--ink)]"
          >
            Simple, Cookieless Analytics
          </SplitHeadline>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl leading-relaxed">
            This portfolio tracks aggregate product signals only so I can see which case studies
            and links are genuinely useful. No ads, no cookie banners, and no third-party data
            resale.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PRINCIPLES.map((item) => {
          const Icon = item.icon;
          return (
            <section
              key={item.title}
              className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 shrink-0 ${item.tone}`} strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-display text-lg text-[var(--ink)]">{item.title}</h2>
              </div>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{item.body}</p>
            </section>
          );
        })}
      </div>

      <section className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8 space-y-4 max-w-3xl">
        <h2 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)]">
          What Is Sent When You Submit Contact Live
        </h2>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          When you send a message through the Contact Live form, your name, email or handle,
          topic, and note are delivered directly to me along with minimal session context
          (optional landing <code className="font-mono-tech text-[var(--ink)]">?ref=</code> tag,
          approximate time spent on the site during this tab session, and your last few visited
          pages).
        </p>

        <div className="pt-3 border-t border-[var(--grid)] flex flex-wrap items-center gap-3">
          <Link
            href="/?no-track=1"
            className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[40px] border border-[var(--border-strong)] bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--teal)] inline-flex items-center gap-2"
          >
            <EyeOff className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Opt out for this session (?no-track=1)</span>
          </Link>
          <Link
            href="/"
            className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-2.5 min-h-[40px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
