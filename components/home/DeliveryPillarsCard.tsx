"use client";

const PILLARS = [
  {
    code: "01",
    title: "Client-Facing AI Delivery",
    line: "Enterprise pharma AI & startup builds.",
    tags: ["Scoping", "Stakeholders", "Production"],
  },
  {
    code: "02",
    title: "Full-Stack & Agentic Systems",
    line: "Web apps + guarded LLM workflows.",
    tags: ["Next.js", "FastAPI", "LangGraph / MCP"],
  },
  {
    code: "03",
    title: "Team & Tech Leadership",
    line: "Architecture, mentoring & 0→1 launches.",
    tags: ["Tech Lead", "Reviews", "Hiring"],
  },
];

export function DeliveryPillarsCard() {
  return (
    <div
      data-delivery-pillars="true"
      className="bg-[var(--surface)] flex flex-col justify-between h-full"
    >
      <div className="px-6 py-3.5 pr-16 sm:pr-24 border-b border-[var(--grid)] bg-[var(--inset)]">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
          What I Deliver
        </span>
      </div>

      <div className="divide-y divide-[var(--grid)] flex-1 flex flex-col justify-between">
        {PILLARS.map((pillar) => (
          <div key={pillar.code} className="p-6 flex flex-col gap-2.5 flex-1 justify-center">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono-tech text-xs font-bold text-[var(--flame)]">
                {pillar.code}
              </span>
              <h2 className="font-display text-xl text-[var(--ink)]">{pillar.title}</h2>
            </div>
            <p className="text-sm text-[var(--muted)] pl-7">{pillar.line}</p>
            <div className="flex flex-wrap gap-1.5 pl-7 pt-0.5">
              {pillar.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
