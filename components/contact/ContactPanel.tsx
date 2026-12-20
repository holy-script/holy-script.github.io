"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, Mail, Send } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { HolyScriptBarcode } from "@/components/HolyScriptBarcode";

export function ContactPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
      {/* Left: Availability & Direct Links (7 cols) */}
      <div className="lg:col-span-7 bg-[var(--surface)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[var(--teal)]" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--teal)]" />
            </span>
            <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--teal)]">
              {IDENTITY.availability}
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
            Up to something diabolical?{" "}
            <span className="text-[var(--flame)]">Let&apos;s build it.</span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl leading-relaxed">
            Reach out for staff/senior engineering roles, agentic AI pipelines, BLE/hardware
            telemetry architecture, or production full-stack systems.
          </p>
        </div>

        {/* Email Copy Row */}
        <div className="border border-[var(--grid)] bg-[var(--inset)] p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Mail className="w-4 h-4 text-[var(--flame)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-mono-tech text-xs sm:text-sm text-[var(--ink)] truncate">
              {IDENTITY.email}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 min-h-[34px] border border-[var(--border-strong)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--flame)] inline-flex items-center gap-1.5 shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={2} aria-hidden="true" />
                <span className="text-[var(--teal)]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Direct Links + Mailto */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono-tech text-xs">
            <a
              href={IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2.5 min-h-[40px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2.5 min-h-[40px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={IDENTITY.devpostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2.5 min-h-[40px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between"
            >
              <span>Devpost</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={IDENTITY.domainUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2.5 min-h-[40px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between"
            >
              <span>holyscript.tech</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <a
            href={`mailto:${IDENTITY.email}`}
            className="tactile-btn w-full py-3 px-4 min-h-[44px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <span>Initialize Direct Transmission</span>
            <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        <div aria-live="polite" className="sr-only">
          {copied ? "Email copied to clipboard." : ""}
        </div>
      </div>

      {/* Right: Barkod QR + AI Agent Endpoints (5 cols) */}
      <div className="lg:col-span-5 bg-[var(--inset)] p-6 sm:p-8 flex flex-col justify-between gap-6">
        <HolyScriptBarcode url={IDENTITY.domainUrl} showSvgExport />

        <div className="border border-[var(--grid)] bg-[var(--surface)] p-5 space-y-3">
          <div className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--teal)]">
            AI-AGENT &amp; RECRUITER ENDPOINTS
          </div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Machine-readable career dossier compiled directly from{" "}
            <code className="font-mono-tech text-[var(--ink)]">resume/resume.yaml</code>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono-tech text-[11px]">
            <a
              href={assetPath("/llms.txt")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 min-h-[38px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                <span>/llms.txt</span>
              </span>
              <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={assetPath("/resume.json")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 min-h-[38px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--ink)] flex items-center justify-between"
            >
              <span>/resume.json</span>
              <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
