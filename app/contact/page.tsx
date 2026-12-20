import type { Metadata } from "next";
import { IDENTITY } from "@/data/portfolio";
import { ContactPanel } from "@/components/contact/ContactPanel";

export const metadata: Metadata = {
  title: "Contact — Direct Transmission & QR | Palash Johri",
  description: `Direct contact endpoints, 1-page ATS resume PDF, /llms.txt, and scannable QR card for ${IDENTITY.name}.`,
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
          06 // TRANSMISSION
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
          Direct Transmission
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2 leading-relaxed">
          {IDENTITY.location} · Verified links, instant email copy, 1-page ATS PDF, and
          machine-readable endpoints.
        </p>
      </header>

      <ContactPanel />
    </div>
  );
}
