"use client";

const PILLARS = [
  {
    code: "01",
    title: "Client-Facing AI Delivery",
    body: "Embedded directly with enterprise and startup stakeholders to scope, build, and ship production AI platforms — pharma forecasting, document-interactive chat, and legal automation.",
  },
  {
    code: "02",
    title: "End-to-End Full-Stack & Agents",
    body: "Next.js/React frontends, FastAPI/Node backends, and LangGraph, AWS Bedrock, and MCP workflows engineered with deterministic guardrails and automated tests.",
  },
  {
    code: "03",
    title: "Team & Technical Leadership",
    body: "Leading cross-functional engineering teams, running architecture reviews, and mentoring and interviewing full-stack engineers from 0-to-1 through launch.",
  },
];

export function DeliveryPillarsCard() {
  return (
    <div
      data-delivery-pillars="true"
      className="bg-[var(--surface)] flex flex-col justify-between h-full"
    >
      <div className="px-6 py-4 pr-16 sm:pr-24 border-b border-[var(--grid)] bg-[var(--inset)]">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
          What I Deliver
        </span>
      </div>

      <div className="divide-y divide-[var(--grid)] flex-1 flex flex-col justify-between">
        {PILLARS.map((pillar) => (
          <div key={pillar.code} className="p-6 flex flex-col gap-1.5 flex-1 justify-center">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono-tech text-xs font-bold text-[var(--flame)]">
                {pillar.code}
              </span>
              <h2 className="font-display text-xl text-[var(--ink)]">{pillar.title}</h2>
            </div>
            <p className="text-sm text-[var(--muted)] leading-relaxed pl-7">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
