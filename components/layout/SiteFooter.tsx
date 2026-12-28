"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { BloomAccent } from "@/components/bloom/BloomAccent";

export function SiteFooter() {
  return (
    <footer className="no-print relative overflow-hidden w-full border-t border-[var(--grid)] bg-[var(--inset)] mt-12">
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 relative">
        <BloomAccent
          slot="footer"
          cyclePool="coastal"
          cycleOffset={0}
          className="w-20 sm:w-24 md:w-28 top-3 right-2 md:right-4"
        />

        <div className="py-8 pr-20 sm:pr-24 md:pr-32 grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-[var(--grid)]">
          <div className="md:col-span-5 flex flex-col gap-2">
            <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
              <span className="text-[var(--flame)] mr-1.5">{IDENTITY.monogram}</span>
              {IDENTITY.name}
            </div>
            <p className="text-xs sm:text-sm text-[var(--muted)] max-w-sm leading-relaxed">
              {IDENTITY.heroSubline}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-5 gap-y-2 font-mono-tech text-[11px] uppercase tracking-wider">
            <Link href="/work" className="text-[var(--muted)] hover:text-[var(--flame)]">
              Work
            </Link>
            <Link href="/experience" className="text-[var(--muted)] hover:text-[var(--flame)]">
              Experience
            </Link>
            <Link href="/lab" className="text-[var(--muted)] hover:text-[var(--flame)]">
              Lab
            </Link>
            <Link href="/creative" className="text-[var(--muted)] hover:text-[var(--flame)]">
              Creative
            </Link>
            <Link href="/links" className="text-[var(--muted)] hover:text-[var(--flame)]">
              Links
            </Link>
            <Link href="/about" className="text-[var(--muted)] hover:text-[var(--flame)]">
              About
            </Link>
            <Link href="/resume" className="text-[var(--muted)] hover:text-[var(--flame)]">
              Resume
            </Link>
            <Link href="/contact" className="text-[var(--muted)] hover:text-[var(--flame)]">
              Contact
            </Link>
            <Link href="/privacy" className="text-[var(--muted)] hover:text-[var(--teal)]">
              Privacy
            </Link>
          </div>

          <div className="md:col-span-3 flex flex-wrap md:justify-end gap-2 font-mono-tech text-xs uppercase tracking-wider">
            <a
              href={assetPath("/llms.txt")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 border border-[var(--grid)] bg-[var(--surface)] hover:bg-[var(--elevated)] hover:border-[var(--flame)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 transition-colors"
            >
              <span>/llms.txt</span>
              <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={assetPath("/resume.json")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 border border-[var(--grid)] bg-[var(--surface)] hover:bg-[var(--elevated)] hover:border-[var(--teal)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 transition-colors"
            >
              <span>/resume.json</span>
              <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="py-5 pr-20 sm:pr-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)]">
          <span>© 2026 PALASH JOHRI</span>
          <span className="text-[var(--teal)]">{IDENTITY.location}</span>
        </div>
      </div>
    </footer>
  );
}
