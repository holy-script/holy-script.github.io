import type { Metadata } from "next";
import { IDENTITY } from "@/data/portfolio";
import { ContactPanel } from "@/components/contact/ContactPanel";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "Contact",
  description: `Direct contact, resume PDF, /llms.txt & QR card for ${IDENTITY.name}.`,
};

export default function ContactPage() {
  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <header className="border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-8">
        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
          Contact
        </span>
        <SplitHeadline as="h1" className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
          Get in Touch
        </SplitHeadline>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2">
          {IDENTITY.location} · Email, resume PDF &amp; verified links.
        </p>
      </header>

      <ContactPanel />
    </div>
  );
}
