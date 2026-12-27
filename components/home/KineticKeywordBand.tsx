"use client";

const ROW_ONE = [
  "SHIPPING AI PRODUCTS",
  "CLIENT DELIVERY",
  "LEADING TEAMS",
  "FULL-STACK SYSTEMS",
  "ZERO-TO-ONE BUILDS",
];

const ROW_TWO = [
  "NEXT.JS",
  "TYPESCRIPT",
  "FASTAPI",
  "LANGGRAPH",
  "AWS BEDROCK",
  "MCP",
];

export function KineticKeywordBand() {
  return (
    <div
      data-kinetic-band="true"
      aria-hidden="true"
      className="marquee-wrap marquee-mask group w-full border-y border-[var(--grid)] bg-[var(--bg)] py-4 sm:py-5 space-y-2.5 overflow-hidden select-none"
    >
      {/* Row 1: continuous infinite drift left */}
      <div className="marquee-track-left">
        {[0, 1].map((dup) => (
          <div key={`r1-set-${dup}`} className="flex items-center gap-6 pr-6 whitespace-nowrap shrink-0">
            {ROW_ONE.map((word, idx) => (
              <span
                key={`r1-${dup}-${word}-${idx}`}
                className="inline-flex items-center gap-6 font-display font-bold text-lg sm:text-2xl xl:text-[29px] uppercase tracking-[-0.02em]"
              >
                <span className={idx % 2 === 0 ? "text-[var(--ink)]/22" : "kinetic-stroke"}>
                  {word}
                </span>
                <span className="w-1.5 h-1.5 bg-[var(--flame)]/55 inline-block rotate-45" />
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Row 2: continuous infinite drift right */}
      <div className="marquee-track-right">
        {[0, 1].map((dup) => (
          <div key={`r2-set-${dup}`} className="flex items-center gap-6 pr-6 whitespace-nowrap shrink-0">
            {ROW_TWO.map((word, idx) => (
              <span
                key={`r2-${dup}-${word}-${idx}`}
                className="inline-flex items-center gap-6 font-display font-bold text-lg sm:text-2xl xl:text-[29px] uppercase tracking-[-0.02em]"
              >
                <span className={idx % 2 === 1 ? "text-[var(--ink)]/20" : "kinetic-stroke"}>
                  {word}
                </span>
                <span className="w-1.5 h-1.5 bg-[var(--amber)]/50 inline-block rotate-45" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
