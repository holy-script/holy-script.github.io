/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  MessageSquare,
} from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { AvailabilityBadge } from "@/components/contact/AvailabilityBadge";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSite } from "@/components/providers/SiteProviders";
import { trackIntent } from "@/lib/analytics";
import { BloomAccent } from "@/components/bloom/BloomAccent";

export function ClosingCta() {
  const { setContactOpen } = useSite();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      trackIntent("email_copy", { surface: "closing_cta" });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      data-closing-cta="true"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
    >
      {/* Left Main Tile (7 cols) */}
      <div className="lg:col-span-7 relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
        <BloomAccent
          slot="footer"
          assetIdOverride="eucalyptus-oats"
          cyclePool="coastal"
          cycleOffset={1}
          className="hidden sm:block w-20 md:w-24 -top-4 right-2 opacity-90"
        />
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 min-w-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[var(--btn-radius)] border border-[var(--border-strong)] bg-[var(--inset)] overflow-hidden shrink-0 flex items-end justify-center">
            <img
              src={assetPath("/assets/portrait.webp")}
              alt="Palash Johri portrait"
              width={160}
              height={160}
              loading="lazy"
              className="w-full h-full object-contain object-bottom"
            />
          </div>

          <div className="space-y-2.5 min-w-0">
            <AvailabilityBadge />
            <h2 className="font-display text-2xl sm:text-3xl xl:text-4xl leading-[1.12] text-[var(--ink)]">
              Let&apos;s build something thoughtful.
            </h2>
            <p className="text-[15px] sm:text-base text-[var(--muted)] leading-[1.6] max-w-[54ch]">
              Building an AI product or looking for a hands-on full-stack lead? I&apos;d love to
              hear what you&apos;re working on.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton strength={8}>
            <button
              type="button"
              onClick={() => {
                trackIntent("contact_live_open", { surface: "closing_cta" });
                setContactOpen(true);
              }}
              className="group tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-5 py-3 min-h-[44px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Contact Live</span>
            </button>
          </MagneticButton>

          <MagneticButton strength={6}>
            <a
              href={assetPath("/Palash_Johri_Resume.pdf")}
              download="Palash_Johri_Resume.pdf"
              data-analytics-handled="true"
              onClick={() => trackIntent("resume_download", { source: "closing_cta" })}
              className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-3 min-h-[44px] bg-[var(--inset)] hover:bg-[var(--elevated)] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--flame)] inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Right 2x2 Utility Bento Grid (5 cols) */}
      <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Tile 1: Direct Email */}
        <div className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--flame)]">
              Direct Email
            </span>
            <Mail className="w-4 h-4 text-[var(--flame)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <a
            href={`mailto:${IDENTITY.email}`}
            className="font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--flame)] break-all transition-colors"
          >
            {IDENTITY.email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="tactile-btn self-start font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1.5 min-h-[32px] border border-[var(--border-strong)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={2} aria-hidden="true" />
                <span className="text-[var(--teal)]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Tile 2: Location & Hours */}
        <div className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--teal)]">
              Location &amp; Hours
            </span>
            <Clock className="w-4 h-4 text-[var(--teal)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <div className="font-display text-base text-[var(--ink)]">{IDENTITY.location}</div>
            <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
              Typically replies within a few hours during IST.
            </p>
          </div>
        </div>

        {/* Tile 3: Quick Links Hub */}
        <Link
          href="/links"
          className="group surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-5 flex flex-col justify-between gap-3 hover:border-[var(--border-strong)] transition-colors"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--amber)]">
              Quick Links
            </span>
            <ArrowUpRight
              className="w-4 h-4 text-[var(--amber)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
          <div>
            <div className="font-display text-base text-[var(--ink)]">/links Hub</div>
            <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
              One clean page for resume, work, and socials.
            </p>
          </div>
        </Link>

        {/* Tile 4: Profiles */}
        <div className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-5 flex flex-col justify-between gap-3">
          <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
            Profiles
          </span>
          <div className="flex flex-col gap-2">
            <a
              href={IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--flame)] flex items-center justify-between py-1 border-b border-[var(--grid)] transition-colors"
            >
              <span>GitHub ({IDENTITY.githubHandle})</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--teal)] flex items-center justify-between py-1 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div aria-live="polite" className="sr-only">
        {copied ? "Email copied to clipboard." : ""}
      </div>
    </div>
  );
}
