"use client";

import { useCallback, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import { assetPath } from "@/lib/assets";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { trackIntent } from "@/lib/analytics";

function formatResumeMarkdown(): string {
  const { basics, experience, projects, skills, education, honors } = RESUME_DATA;
  const lines: string[] = [];
  lines.push(`# ${basics.name}`);
  lines.push(`**${basics.label}** · ${basics.location.display}`);
  lines.push(
    `${basics.phone} | ${basics.email} | ${basics.website} | ${basics.profiles
      .map((p) => `[${p.network}](${p.url})`)
      .join(" | ")}`
  );
  lines.push("");
  lines.push(basics.summary);
  lines.push("");
  lines.push("## Experience");
  for (const job of experience) {
    lines.push(`### ${job.role} · ${job.company} (${job.employmentType} | ${job.dateRange})`);
    lines.push(`*${job.location}*`);
    for (const h of job.highlights) {
      lines.push(`- ${h}`);
    }
    lines.push(`- **Stack:** ${job.stack.join(", ")}`);
    lines.push("");
  }
  lines.push("## Flagship Systems & Open Source");
  for (const proj of projects) {
    const link = proj.liveUrl || proj.url;
    lines.push(`### ${proj.name}${link ? ` ([link](${link}))` : ""} · ${proj.tagline}`);
    for (const h of proj.highlights) {
      lines.push(`- ${h}`);
    }
    lines.push("");
  }
  lines.push("## Technical Skills");
  for (const s of skills) {
    lines.push(`- **${s.category}:** ${s.items.join(", ")}`);
  }
  lines.push("");
  lines.push("## Education & Honors");
  for (const edu of education) {
    lines.push(`- **${edu.institution}**: ${edu.degree} (${edu.dateRange}, ${edu.status}): ${edu.details}`);
  }
  for (const h of honors) {
    lines.push(`- **${h.title}** · ${h.issuer} (${h.year})`);
  }
  return lines.join("\n");
}

export function ResumeView() {
  const [mdCopied, setMdCopied] = useState(false);
  const markdownText = useMemo(() => formatResumeMarkdown(), []);

  const handleCopyMarkdown = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(markdownText);
      setMdCopied(true);
      setTimeout(() => setMdCopied(false), 2200);
    } catch {
      setMdCopied(false);
    }
  }, [markdownText]);

  const { basics, experience, projects, skills, education, honors } = RESUME_DATA;

  return (
    <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 pt-8 pb-14">
      {/* Action Bar */}
      <div className="no-print border border-[var(--grid)] bg-[var(--inset)] p-3 sm:p-4 mb-6 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <MagneticButton strength={3}>
            <a
              href={assetPath("/Palash_Johri_Resume.pdf")}
              download="Palash_Johri_Resume.pdf"
              data-analytics-handled="true"
              onClick={() => trackIntent("resume_download", { source: "resume_view" })}
              className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 min-h-[38px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </MagneticButton>

          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="tactile-btn font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 min-h-[38px] border border-[var(--border-strong)] bg-[var(--surface)] hover:border-[var(--teal)] text-[var(--ink)] inline-flex items-center gap-1.5"
          >
            {mdCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={2} aria-hidden="true" />
                <span className="text-[var(--teal)]">Copied Markdown</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={assetPath("/llms.txt")}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn font-mono-tech text-[11px] uppercase tracking-wider px-3 py-2 min-h-[38px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
            <span>/llms.txt</span>
            <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={assetPath("/resume.json")}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn font-mono-tech text-[11px] uppercase tracking-wider px-3 py-2 min-h-[38px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--teal)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5"
          >
            <span>/resume.json</span>
            <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        <div aria-live="polite" className="sr-only">
          {mdCopied ? "Resume markdown copied to clipboard." : ""}
        </div>
      </div>

      {/* Washitsu Vertical Editorial Resume Sheet */}
      <article className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md overflow-hidden">
        <header className="relative p-6 sm:p-8 border-b border-[var(--glass-border)]">
          <div className="no-print">
            <BloomAccent slot="work" assetIdOverride="palash-10" className="w-20 sm:w-24 md:w-28 -top-2 right-1 sm:top-0 sm:right-2" />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[var(--glass-border)] pr-14 sm:pr-24">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--flame)] mb-1">
                CURRICULUM VITAE // SINGLE-SOURCE DOSSIER
              </div>
              <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)]">{basics.name}</h1>
              <p className="font-mono-tech text-xs sm:text-sm text-[var(--amber)] mt-1">
                {basics.label}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1 font-mono-tech text-xs text-[var(--muted)]">
              <span>{basics.location.display}</span>
              <a href={`mailto:${basics.email}`} className="text-[var(--ink)] hover:text-[var(--flame)]">
                {basics.email}
              </a>
              <a href={`tel:${basics.phone.replace(/\s+/g, "")}`} className="hover:text-[var(--ink)]">
                {basics.phone}
              </a>
            </div>
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-3xl">
              {basics.summary}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={basics.website}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1"
              >
                <span>holy-script.github.io</span>
                <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              </a>
              {basics.profiles.map((profile) => (
                <a
                  key={profile.network}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1"
                >
                  <span>
                    {profile.network}: {profile.username}
                  </span>
                  <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--glass-border)]">
          {/* Left Main Column (8 cols) */}
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col gap-8">
            <section aria-labelledby="resume-exp-heading">
              <div className="flex items-center justify-between pb-2.5 mb-5 border-b border-[var(--grid)]">
                <h2
                  id="resume-exp-heading"
                  className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)]"
                >
                  01 // EXPERIENCE
                </h2>
                <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                  5 VERIFIED ROLES
                </span>
              </div>

              <div className="relative pl-5 border-l border-[var(--border-strong)] space-y-6">
                {experience.map((job) => (
                  <div key={job.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-1.5 w-2.5 h-2.5 border ${
                        job.current
                          ? "bg-[var(--flame)] border-[var(--flame)]"
                          : "bg-[var(--surface)] border-[var(--flame)]"
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="font-display text-xl text-[var(--ink)]">{job.role}</h3>
                        <span className="font-mono-tech text-xs font-semibold text-[var(--amber)]">
                          @ {job.company}
                        </span>
                        <span className="font-mono-tech text-[10px] uppercase px-1.5 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)]">
                          {job.employmentType}
                        </span>
                      </div>
                      <span className="font-mono-tech text-xs font-semibold text-[var(--teal)]">
                        {job.dateRange}
                      </span>
                    </div>

                    <div className="font-mono-tech text-[11px] text-[var(--muted)] mt-0.5">
                      {job.location}
                    </div>

                    <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--muted)] leading-relaxed">
                      {job.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="text-[var(--flame)] font-mono-tech select-none">›</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="resume-proj-heading">
              <div className="flex items-center justify-between pb-2.5 mb-5 border-b border-[var(--grid)]">
                <h2
                  id="resume-proj-heading"
                  className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)]"
                >
                  02 // FLAGSHIP SYSTEMS &amp; OPEN SOURCE
                </h2>
              </div>

              <div className="space-y-4">
                {projects.map((proj) => {
                  const href = proj.liveUrl || proj.url;
                  return (
                    <div
                      key={proj.code}
                      className="border border-[var(--grid)] bg-[var(--inset)] p-4 flex flex-col gap-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-mono-tech text-[10px] text-[var(--flame)] mr-2">
                            {proj.code}
                          </span>
                          <strong className="font-display text-lg text-[var(--ink)]">
                            {proj.name}
                          </strong>
                        </div>
                        {href && (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono-tech text-[11px] text-[var(--teal)] hover:text-[var(--flame)] inline-flex items-center gap-1"
                          >
                            <span>{href.replace(/^https?:\/\//, "")}</span>
                            <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      <p className="font-mono-tech text-xs text-[var(--amber)]">{proj.tagline}</p>
                      {proj.highlights.map((h) => (
                        <p key={h} className="text-sm text-[var(--muted)] leading-relaxed">
                          {h}
                        </p>
                      ))}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--surface)] text-[var(--ink)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Washitsu Column (4 cols) */}
          <aside className="lg:col-span-4 bg-[var(--inset)] p-6 sm:p-7 flex flex-col gap-7">
            <section aria-labelledby="resume-skills-heading">
              <h2
                id="resume-skills-heading"
                className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)] pb-2.5 mb-4 border-b border-[var(--grid)]"
              >
                03 // SKILLS MATRIX
              </h2>
              <div className="space-y-4">
                {skills.map((group) => (
                  <div key={group.category}>
                    <h3 className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--amber)] mb-2">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="font-mono-tech text-[11px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--surface)] text-[var(--ink)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="resume-edu-heading">
              <h2
                id="resume-edu-heading"
                className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)] pb-2.5 mb-4 border-b border-[var(--grid)]"
              >
                04 // EDUCATION
              </h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="border border-[var(--grid)] bg-[var(--surface)] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] text-[var(--teal)]">
                      <span>{edu.status}</span>
                      <span>{edu.dateRange}</span>
                    </div>
                    <h3 className="font-display text-lg text-[var(--ink)] mt-1">
                      {edu.institution}
                    </h3>
                    <p className="font-mono-tech text-xs text-[var(--amber)] mt-0.5">
                      {edu.degree}
                    </p>
                    <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed">{edu.details}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="resume-honors-heading">
              <h2
                id="resume-honors-heading"
                className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--flame)] pb-2.5 mb-4 border-b border-[var(--grid)]"
              >
                05 // HONORS &amp; CERTS
              </h2>
              <ul className="space-y-2.5">
                {honors.map((h) => (
                  <li
                    key={h.title}
                    className="border border-[var(--grid)] bg-[var(--surface)] p-3 flex items-start justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[var(--ink)]">{h.title}</div>
                      <div className="font-mono-tech text-[10px] text-[var(--muted)] mt-0.5">
                        {h.issuer}
                      </div>
                    </div>
                    <span className="font-mono-tech text-[10px] text-[var(--teal)] shrink-0">
                      {h.year}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
