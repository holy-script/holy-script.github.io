import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import { assetPath } from "@/lib/assets";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { SplitHeadline } from "@/components/motion/SplitHeadline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Career timeline (Chryselys, FlowSpace, Jennings Consulting, URLINK, rthetapi), IIT Madras, ZJU/UIUC, AZ-204, FOSSEE & JLPT N5.",
};

export default function ExperiencePage() {
  const { experience, education, honors } = RESUME_DATA;

  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 py-10 md:py-14 space-y-8">
      <header className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <BloomAccent slot="work" assetIdOverride="palash-06" />
        <div className="pr-16 sm:pr-24">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--flame)]">
            Experience
          </span>
          <SplitHeadline as="h1" className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-1">
            Experience &amp; Credentials
          </SplitHeadline>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mt-2">
            {experience.length} verified roles across enterprise AI, full-stack SaaS &amp; automation.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0 sm:pr-20">
          <Link
            href="/resume"
            className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-2.5 min-h-[40px] border border-[var(--border-strong)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
          >
            <span>Full Resume View</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <a
            href={assetPath("/Palash_Johri_Resume.pdf")}
            download="Palash_Johri_Resume.pdf"
            className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[40px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Washitsu Vertical Timeline (8 cols) */}
        <section
          aria-labelledby="exp-timeline-heading"
          className="lg:col-span-8 surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8"
        >
          <div className="flex items-center justify-between pb-3 mb-6 border-b border-[var(--grid)]">
            <h2
              id="exp-timeline-heading"
              className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)]"
            >
              Career Timeline
            </h2>
            <span className="font-mono-tech text-[10px] text-[var(--teal)]">
              2023 – PRESENT
            </span>
          </div>

          <div className="relative pl-6 border-l border-[var(--border-strong)] space-y-8">
            {experience.map((job, idx) => (
              <StaggerReveal key={job.id} index={idx}>
                <article className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-1.5 w-3 h-3 border ${
                    job.current
                      ? "bg-[var(--flame)] border-[var(--flame)]"
                      : "bg-[var(--surface)] border-[var(--flame)]"
                  }`}
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="font-display text-2xl text-[var(--ink)]">{job.company}</h3>
                    <span className="font-mono-tech text-xs font-semibold text-[var(--amber)]">
                      {job.role}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)]">
                      {job.employmentType}
                    </span>
                  </div>
                  <span className="font-mono-tech text-xs font-semibold text-[var(--teal)]">
                    {job.dateRange}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                  <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                    {job.location}
                  </span>
                  {job.url && (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-tech text-[11px] text-[var(--teal)] hover:text-[var(--flame)] inline-flex items-center gap-1"
                    >
                      <span>{job.url.replace(/^https?:\/\//, "")}</span>
                      <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <ul className="mt-3 space-y-1.5 text-sm text-[var(--muted)] leading-relaxed">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-[var(--flame)] font-mono-tech select-none">›</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-3.5">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
              </StaggerReveal>
            ))}
          </div>
        </section>

        {/* Right: Sticky Education & Honors Sidebar (4 cols) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <section
            aria-labelledby="edu-heading"
            className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 space-y-4"
          >
            <h2
              id="edu-heading"
              className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)] pb-2.5 border-b border-[var(--grid)]"
            >
              EDUCATION
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="border border-[var(--grid)] bg-[var(--inset)] p-4"
                >
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] text-[var(--teal)]">
                    <span>{edu.status}</span>
                    <span>{edu.dateRange}</span>
                  </div>
                  <h3 className="font-display text-lg text-[var(--ink)] mt-1">{edu.institution}</h3>
                  <p className="font-mono-tech text-xs text-[var(--amber)] mt-0.5">{edu.degree}</p>
                  <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed">{edu.details}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="honors-heading"
            className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 space-y-4"
          >
            <h2
              id="honors-heading"
              className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)] pb-2.5 border-b border-[var(--grid)]"
            >
              HONORS &amp; CERTIFICATIONS
            </h2>
            <ul className="space-y-2.5">
              {honors.map((honor) => (
                <li
                  key={honor.title}
                  className="border border-[var(--grid)] bg-[var(--inset)] p-3.5 flex items-start justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-semibold text-[var(--ink)]">{honor.title}</div>
                    <div className="font-mono-tech text-[10px] text-[var(--muted)] mt-0.5">
                      {honor.issuer}
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[var(--teal)] shrink-0">
                    {honor.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
