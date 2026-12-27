/* eslint-disable @next/next/no-img-element */
import { assetPath } from "@/lib/assets";
import type { CaseStudy } from "@/data/portfolio";

interface WorkCardVisualProps {
  slug: CaseStudy["slug"];
}

export function WorkCardVisual({ slug }: WorkCardVisualProps) {
  if (slug === "fabric") {
    return (
      <div className="relative w-full h-36 border-b border-[var(--glass-border)] bg-[var(--bg)] overflow-hidden rounded-t-[calc(var(--card-radius)-1px)]">
        <img
          src={assetPath("/assets/lab/fabric-cockpit.webp")}
          alt="The Fabric live dashboard preview"
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface)]/70 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (slug === "openfoci") {
    return (
      <div className="relative w-full h-36 border-b border-[var(--glass-border)] bg-[var(--bg)] overflow-hidden rounded-t-[calc(var(--card-radius)-1px)]">
        <img
          src={assetPath("/assets/lab/openfoci-cockpit.webp")}
          alt="OpenFOCI cockpit preview"
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface)]/70 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (slug === "enterprise-pharma-ai") {
    return (
      <div className="w-full h-36 border-b border-[var(--glass-border)] bg-[var(--inset)] flex items-center justify-center overflow-hidden px-4 rounded-t-[calc(var(--card-radius)-1px)]">
        <svg viewBox="0 0 420 110" className="w-full h-full max-w-[380px]" aria-hidden="true">
          <rect x="8" y="34" width="84" height="42" fill="var(--surface)" stroke="var(--grid)" />
          <rect x="8" y="34" width="84" height="3" fill="var(--amber)" />
          <text x="50" y="54" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">AWS S3</text>
          <text x="50" y="67" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--font-mono)">Docs & Data</text>

          <path d="M92 55 L146 55" stroke="var(--grid)" strokeWidth="1.5" />
          <path d="M92 55 L146 55" stroke="var(--flame)" strokeWidth="1.5" className="arch-flyline" />

          <rect x="146" y="26" width="128" height="58" fill="var(--elevated)" stroke="var(--flame)" strokeWidth="1.5" />
          <rect x="146" y="26" width="128" height="3" fill="var(--flame)" />
          <text x="210" y="51" textAnchor="middle" fill="var(--ink)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">LangGraph</text>
          <text x="210" y="66" textAnchor="middle" fill="var(--amber)" fontSize="8" fontFamily="var(--font-mono)">FastAPI · Bedrock</text>

          <path d="M274 55 L328 55" stroke="var(--grid)" strokeWidth="1.5" />
          <path d="M274 55 L328 55" stroke="var(--teal)" strokeWidth="1.5" className="arch-flyline" />

          <rect x="328" y="34" width="84" height="42" fill="var(--surface)" stroke="var(--teal)" />
          <rect x="328" y="34" width="84" height="3" fill="var(--teal)" />
          <text x="370" y="54" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">Next.js</text>
          <text x="370" y="67" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--font-mono)">AI Dashboards</text>
        </svg>
      </div>
    );
  }

  if (slug === "qagent") {
    return (
      <div className="w-full h-36 border-b border-[var(--glass-border)] bg-[var(--inset)] flex items-center justify-center overflow-hidden px-4 rounded-t-[calc(var(--card-radius)-1px)]">
        <svg viewBox="0 0 420 110" className="w-full h-full max-w-[380px]" aria-hidden="true">
          <rect x="8" y="34" width="90" height="42" fill="var(--surface)" stroke="var(--grid)" />
          <rect x="8" y="34" width="90" height="3" fill="var(--teal)" />
          <text x="53" y="54" textAnchor="middle" fill="var(--teal)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">Jev ~300ms</text>
          <text x="53" y="67" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--font-mono)">Fast Path</text>

          <path d="M98 55 L154 55" stroke="var(--flame)" strokeWidth="1.5" className="arch-flyline" />

          <rect x="154" y="26" width="112" height="58" fill="var(--elevated)" stroke="var(--flame)" strokeWidth="1.5" />
          <rect x="154" y="26" width="112" height="3" fill="var(--flame)" />
          <text x="210" y="51" textAnchor="middle" fill="var(--ink)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">Chromium</text>
          <text x="210" y="66" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="var(--font-mono)">Fernet · Axe</text>

          <path d="M266 55 L322 55" stroke="var(--amber)" strokeWidth="1.5" className="arch-flyline" />

          <rect x="322" y="34" width="90" height="42" fill="var(--surface)" stroke="var(--amber)" />
          <rect x="322" y="34" width="90" height="3" fill="var(--amber)" />
          <text x="367" y="54" textAnchor="middle" fill="var(--amber)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">Sonnet 4</text>
          <text x="367" y="67" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--font-mono)">Self-Heal</text>
        </svg>
      </div>
    );
  }

  if (slug === "smarturlink") {
    return (
      <div className="w-full h-36 border-b border-[var(--glass-border)] bg-[var(--inset)] flex items-center justify-center overflow-hidden px-4 rounded-t-[calc(var(--card-radius)-1px)]">
        <svg viewBox="0 0 420 110" className="w-full h-full max-w-[380px]" aria-hidden="true">
          <rect x="10" y="34" width="92" height="42" fill="var(--surface)" stroke="var(--flame)" />
          <rect x="10" y="34" width="92" height="3" fill="var(--flame)" />
          <text x="56" y="54" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">5 Locales</text>
          <text x="56" y="67" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--font-mono)">Next.js i18n</text>

          <path d="M102 55 L158 55" stroke="var(--teal)" strokeWidth="1.5" className="arch-flyline" />

          <rect x="158" y="26" width="104" height="58" fill="var(--elevated)" stroke="var(--teal)" strokeWidth="1.5" />
          <rect x="158" y="26" width="104" height="3" fill="var(--teal)" />
          <text x="210" y="51" textAnchor="middle" fill="var(--ink)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">Supabase</text>
          <text x="210" y="66" textAnchor="middle" fill="var(--teal)" fontSize="8" fontFamily="var(--font-mono)">Postgres RLS</text>

          <path d="M262 55 L318 55" stroke="var(--amber)" strokeWidth="1.5" className="arch-flyline" />

          <rect x="318" y="34" width="92" height="42" fill="var(--surface)" stroke="var(--amber)" />
          <rect x="318" y="34" width="92" height="3" fill="var(--amber)" />
          <text x="364" y="54" textAnchor="middle" fill="var(--amber)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">Stripe</text>
          <text x="364" y="67" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--font-mono)">Webhooks</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-36 border-b border-[var(--glass-border)] bg-[var(--inset)] flex items-center justify-center overflow-hidden px-4 rounded-t-[calc(var(--card-radius)-1px)]">
      <svg viewBox="0 0 420 110" className="w-full h-full max-w-[380px]" aria-hidden="true">
        <rect x="28" y="36" width="100" height="38" fill="var(--surface)" stroke="var(--amber)" />
        <text x="78" y="59" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">BLE 10 Hz</text>
        <path d="M128 55 L164 55" stroke="var(--flame)" strokeWidth="1.5" className="arch-flyline" />
        <rect x="164" y="32" width="92" height="46" fill="var(--elevated)" stroke="var(--flame)" />
        <text x="210" y="59" textAnchor="middle" fill="var(--ink)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">Flutter DSP</text>
        <path d="M256 55 L292 55" stroke="var(--teal)" strokeWidth="1.5" className="arch-flyline" />
        <rect x="292" y="36" width="100" height="38" fill="var(--surface)" stroke="var(--teal)" />
        <text x="342" y="59" textAnchor="middle" fill="var(--teal)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">Local-First</text>
      </svg>
    </div>
  );
}
