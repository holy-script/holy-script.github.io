"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mail, MessageSquare, Send, X } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { AvailabilityBadge } from "@/components/contact/AvailabilityBadge";
import { useSite } from "@/components/providers/SiteProviders";
import {
  FABRIC_API_BASE,
  getSessionContext,
  trackIntent,
} from "@/lib/analytics";

type PingStatus = "idle" | "sending" | "sent" | "fallback";

export function FloatingContactWidget() {
  const { contactOpen, setContactOpen } = useSite();
  const shouldReduce = useReducedMotion();

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("Hiring");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [pingStatus, setPingStatus] = useState<PingStatus>("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!contactOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setContactOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [contactOpen, setContactOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim()) return;
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setFeedback("Please fill out your name, email or LinkedIn, and a quick note.");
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
      trackIntent("contact_live_submit", { surface: "floating_widget", topic });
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
    <div className="no-print fixed bottom-4 right-4 z-40 flex flex-col items-end">
      <AnimatePresence>
        {contactOpen && (
          <motion.aside
            key="floating-contact-sheet"
            role="dialog"
            aria-modal="false"
            aria-label="Contact Live"
            data-floating-contact-sheet="true"
            initial={shouldReduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduce ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: shouldReduce ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[85svh] overflow-y-auto rounded-[var(--card-radius)] border border-[var(--border-strong)] bg-[var(--surface)]/95 backdrop-blur-xl shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[var(--grid)] bg-[var(--inset)] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <MessageSquare className="w-4 h-4 text-[var(--flame)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--ink)] truncate">
                  Contact Live
                </span>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label="Close Contact Live"
                className="p-1.5 min-w-[30px] min-h-[30px] rounded-[var(--btn-radius)] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--muted)] hover:text-[var(--ink)] flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3.5">
              <div className="space-y-1.5">
                <AvailabilityBadge />
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  I respond directly from here.
                </p>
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

              <div className="space-y-2.5">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  aria-label="Your name"
                  data-ph-no-capture="true"
                  data-clarity-mask="true"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="ph-no-capture w-full min-w-0 box-border px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[var(--grid)] bg-[var(--inset)] text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--muted)]"
                />
                <input
                  type="text"
                  required
                  placeholder="Email or LinkedIn"
                  aria-label="Email or LinkedIn"
                  data-ph-no-capture="true"
                  data-clarity-mask="true"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="ph-no-capture w-full min-w-0 box-border px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[var(--grid)] bg-[var(--inset)] text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--muted)]"
                />
                <select
                  aria-label="Topic"
                  data-ph-no-capture="true"
                  data-clarity-mask="true"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="ph-no-capture w-full min-w-0 box-border px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[var(--grid)] bg-[var(--inset)] text-base sm:text-sm text-[var(--ink)]"
                >
                  <option value="Hiring">Hiring</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="General">General</option>
                </select>
                <textarea
                  required
                  rows={4}
                  placeholder="Quick note about the role, project, or timeline..."
                  aria-label="Quick note"
                  data-ph-no-capture="true"
                  data-clarity-mask="true"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="ph-no-capture w-full min-w-0 box-border min-h-[112px] px-3.5 py-2.5 rounded-lg border border-[var(--grid)] bg-[var(--inset)] text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--muted)] resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={pingStatus === "sending"}
                className="tactile-btn w-full min-h-[44px] px-4 py-2.5 rounded-[var(--btn-radius)] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{pingStatus === "sending" ? "Sending..." : "Send Live Message"}</span>
              </button>

              {feedback && (
                <p
                  role="status"
                  className={`font-mono-tech text-xs leading-snug ${
                    pingStatus === "sent"
                      ? "text-[var(--teal)]"
                      : pingStatus === "fallback"
                        ? "text-[var(--amber)]"
                        : "text-[var(--flame)]"
                  }`}
                >
                  {feedback}
                </p>
              )}

              <div className="pt-2 border-t border-[var(--grid)] flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
                  Direct live message
                </span>
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="font-mono-tech text-xs font-semibold text-[var(--teal)] hover:underline inline-flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Single Approachable Floating Trigger */}
      <button
        type="button"
        data-floating-contact-trigger="true"
        onClick={() => {
          const next = !contactOpen;
          if (next) trackIntent("contact_live_open", { surface: "floating_widget" });
          setContactOpen(next);
        }}
        aria-expanded={contactOpen}
        aria-label={contactOpen ? "Close Contact Live" : "Open Contact Live"}
        className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[44px] rounded-[var(--pill-radius)] bg-[var(--surface)]/95 backdrop-blur-md text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--flame)] flex items-center gap-2.5 shadow-lg"
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[var(--teal)]" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--teal)]" />
        </span>
        <span>Contact Live</span>
      </button>
    </div>
  );
}
