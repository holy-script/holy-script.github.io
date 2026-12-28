"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, FileText, Mail, Send } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { LINKS_URL } from "@/lib/site";
import { HolyScriptBarcode } from "@/components/HolyScriptBarcode";
import { AvailabilityBadge } from "@/components/contact/AvailabilityBadge";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  FABRIC_API_BASE,
  getSessionContext,
  trackIntent,
} from "@/lib/analytics";

type PingStatus = "idle" | "sending" | "sent" | "fallback";

export function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("Hiring");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [pingStatus, setPingStatus] = useState<PingStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      trackIntent("email_copy", { surface: "contact_panel" });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim()) return;
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setFeedback("Please fill out your name, contact handle/email, and message.");
      return;
    }

    setPingStatus("sending");
    setFeedback("");

    try {
      const res = await fetch(`${FABRIC_API_BASE.replace(/\/+$/, "")}/api/public/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          topic,
          message: message.trim(),
          website: honeypot,
          sessionContext: getSessionContext(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      trackIntent("contact_live_submit", { surface: "contact_panel", topic });
      setPingStatus("sent");
      setFeedback("Message delivered live. I'll get back to you shortly.");
      setName("");
      setContact("");
      setMessage("");
    } catch {
      setPingStatus("fallback");
      setFeedback("Live relay is offline right now. Use Send Email below for instant delivery.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md divide-y lg:divide-y-0 lg:divide-x divide-[var(--glass-border)]">
      {/* Left: Direct Contact + Live Message Form (7 cols) */}
      <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
        <div className="space-y-4">
          <AvailabilityBadge />

          <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
            Let&apos;s build something <span className="text-[var(--flame)]">reliable.</span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl leading-relaxed">
            Reach out for Full-Stack &amp; Agentic AI roles, client-facing AI delivery, or technical
            consulting.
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

        {/* Direct Links + Send Email */}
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
            <Link
              href="/links"
              className="px-3 py-2.5 min-h-[40px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--teal)] flex items-center justify-between font-semibold"
            >
              <span>/links Hub</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <MagneticButton strength={3} className="w-full">
            <a
              href={`mailto:${IDENTITY.email}`}
              className="tactile-btn w-full py-3 px-4 min-h-[44px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Send Email</span>
              <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </MagneticButton>
        </div>

        {/* Direct Live Message Form */}
        <form
          onSubmit={handlePingSubmit}
          data-live-contact-form="true"
          className="border border-[var(--grid)] bg-[var(--inset)] p-5 space-y-3.5 min-w-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--amber)]">
              Contact Live
            </h3>
            <span className="font-mono-tech text-[10px] text-[var(--muted)]">
              Direct live message · I&apos;ll get back to you shortly
            </span>
          </div>

          {/* Hidden honeypot for spam protection */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              required
              placeholder="Your name"
              aria-label="Your name"
              data-ph-no-capture="true"
              data-clarity-mask="true"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="ph-no-capture w-full min-w-0 box-border px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[var(--grid)] bg-[var(--surface)] text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--muted)]"
            />
            <input
              type="text"
              required
              placeholder="Email or LinkedIn"
              aria-label="Email or LinkedIn handle"
              data-ph-no-capture="true"
              data-clarity-mask="true"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="ph-no-capture w-full min-w-0 box-border px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[var(--grid)] bg-[var(--surface)] text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--muted)]"
            />
            <select
              aria-label="Topic"
              data-ph-no-capture="true"
              data-clarity-mask="true"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="ph-no-capture w-full min-w-0 box-border px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[var(--grid)] bg-[var(--surface)] text-base sm:text-sm text-[var(--ink)]"
            >
              <option value="Hiring">Hiring</option>
              <option value="Consulting">Consulting</option>
              <option value="Collaboration">Collaboration</option>
              <option value="General">General</option>
            </select>
          </div>

          <textarea
            required
            rows={4}
            placeholder="Quick note about the role, project, or timeline..."
            aria-label="Message"
            data-ph-no-capture="true"
              data-clarity-mask="true"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="ph-no-capture w-full min-w-0 box-border min-h-[116px] px-3.5 py-2.5 rounded-lg border border-[var(--grid)] bg-[var(--surface)] text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--muted)] resize-y"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <MagneticButton strength={3}>
              <button
                type="submit"
                disabled={pingStatus === "sending"}
                className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 min-h-[42px] border border-[var(--border-strong)] bg-[var(--surface)] hover:border-[var(--teal)] text-[var(--teal)] inline-flex items-center gap-1.5 disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{pingStatus === "sending" ? "Sending..." : "Send Live Message"}</span>
              </button>
            </MagneticButton>

            {feedback && (
              <span
                role="status"
                className={`font-mono-tech text-[11px] ${
                  pingStatus === "sent"
                    ? "text-[var(--teal)]"
                    : pingStatus === "fallback"
                      ? "text-[var(--amber)]"
                      : "text-[var(--flame)]"
                }`}
              >
                {feedback}
              </span>
            )}
          </div>
        </form>

        <div aria-live="polite" className="sr-only">
          {copied ? "Email copied to clipboard." : ""}
        </div>
      </div>

      {/* Right: High-Contrast QR + Machine-Readable Endpoints (5 cols) */}
      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
        <HolyScriptBarcode url={LINKS_URL} showSvgExport />

        <div className="border border-[var(--grid)] bg-[var(--surface)] p-5 space-y-3">
          <div className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--teal)]">
            Recruiter &amp; Agent Endpoints
          </div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Compiled directly from{" "}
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
