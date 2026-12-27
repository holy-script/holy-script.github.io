"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface ThinkingNote {
  code: string;
  title: string;
  teaser: string;
  body: string;
  takeaway: string;
}

const THINKING_NOTES: ThinkingNote[] = [
  {
    code: "01",
    title: "Why most AI demos stall before production",
    teaser: "A great prototype handles the happy path. Real software earns trust on the edge cases.",
    body: "Impressive AI demos are easy to record in an afternoon, then quietly fail the moment a real customer pastes messy data or asks a follow-up question. The gap is rarely the model itself — it is missing guardrails, clear citations, repeatable tests, and a thoughtful fallback when the model is unsure.",
    takeaway: "Ship small workflows with measurable checks before chasing autonomous magic.",
  },
  {
    code: "02",
    title: "Start from the client workflow, not the model",
    teaser: "People do not wake up wanting an agent. They want an hour of their week back.",
    body: "Whenever I join a new project, I spend more time watching how teams actually work than picking frameworks. Once the bottleneck is clear, half the problem often turns out to be clean UX, reliable data plumbing, and predictable automation — with an LLM reserved for the exact step that truly needs language reasoning.",
    takeaway: "The best AI product feels calm, obvious, and dependable on day one.",
  },
  {
    code: "03",
    title: "What building games taught me about software feel",
    teaser: "Latency, feedback, and clarity matter just as much in enterprise tools as in games.",
    body: "Game makers obsess over tiny details: an instant response to a click, a subtle animation that explains what just changed, and zero dead moments where the player wonders if something broke. Bringing that same care to dashboards and developer tools makes complex software genuinely pleasant to use.",
    takeaway: "Respect the user's attention — every transition should earn its keep.",
  },
];

export function ThinkingNotes() {
  const [openCode, setOpenCode] = useState<string>("01");

  return (
    <div data-thinking-notes="true" className="space-y-6">
      <SectionHeader
        eyebrow="How I Work"
        title="Engineering Principles"
        subtitle="A few ideas that shape how I work with clients, teams, and products."
        tone="amber"
        scrollTriggered
      />

      <div className="border border-[var(--glass-border)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--glass-bg)] backdrop-blur-md divide-y divide-[var(--glass-border)]">
        {THINKING_NOTES.map((note) => {
          const isOpen = openCode === note.code;
          return (
            <div key={note.code}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenCode(isOpen ? "" : note.code)}
                className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-[var(--inset)]/60 transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-mono-tech text-xs font-bold text-[var(--flame)]">
                      {note.code}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl xl:text-2xl leading-[1.2] text-[var(--ink)]">
                      {note.title}
                    </h3>
                  </div>
                  <p className="text-[15px] text-[var(--muted)] leading-[1.6] max-w-[65ch] sm:pl-7">
                    {note.teaser}
                  </p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[var(--muted)] shrink-0 mt-1 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[var(--flame)]" : ""
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-1 sm:pl-[52px] space-y-3 border-t border-[var(--grid)]/60 bg-[var(--inset)]/40">
                  <p className="text-[15px] sm:text-base text-[var(--ink)] leading-[1.65] max-w-[68ch] pt-3">
                    {note.body}
                  </p>
                  <p className="text-sm font-medium text-[var(--teal)] pt-0.5">
                    {note.takeaway}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
