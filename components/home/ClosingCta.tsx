/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { assetPath } from "@/lib/assets";
import { AvailabilityBadge } from "@/components/contact/AvailabilityBadge";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function ClosingCta() {
  return (
    <div
      data-closing-cta="true"
      className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 min-w-0">
        <div className="w-16 h-16 sm:w-20 sm:h-20 border border-[var(--border-strong)] bg-[var(--inset)] overflow-hidden shrink-0 flex items-end justify-center">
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
          <h2 className="font-display text-2xl sm:text-3xl leading-[1.15] text-[var(--ink)]">
            Let&apos;s build something thoughtful.
          </h2>
          <p className="text-[15px] sm:text-base text-[var(--muted)] leading-[1.6] max-w-[58ch]">
            Building an AI product or looking for a hands-on full-stack lead? I&apos;d love to hear
            what you&apos;re working on.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <MagneticButton strength={8}>
          <Link
            href="/contact"
            className="group tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-5 py-3 min-h-[44px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-2"
          >
            <span>Start a Conversation</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </MagneticButton>

        <MagneticButton strength={6}>
          <a
            href={assetPath("/Palash_Johri_Resume.pdf")}
            download="Palash_Johri_Resume.pdf"
            className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-3 min-h-[44px] bg-[var(--inset)] hover:bg-[var(--elevated)] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--flame)] inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </MagneticButton>
      </div>
    </div>
  );
}
