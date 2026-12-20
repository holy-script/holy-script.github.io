"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Moon,
  Printer,
  Sun,
} from "lucide-react";
import {
  FLOWERS,
  type FloraId,
  type FontId,
  type ThemeId,
} from "@/data/portfolio";
import { RESUME_DATA } from "@/data/resume";
import { assetPath } from "@/lib/assets";
import { MathCurveGlyph } from "@/components/MathCurveGlyph";
import { VariationStudioBar } from "@/components/VariationStudioBar";

const VALID_THEMES: ThemeId[] = ["night-tide", "ember-wood", "linen-shirt", "solar-paper"];
const VALID_FONTS: FontId[] = ["grotesk", "serif", "bricolage"];
const VALID_FLORAS: FloraId[] = ["overhang", "aura", "restrained"];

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
    lines.push(`### ${job.role} — ${job.company} (${job.employmentType} | ${job.dateRange})`);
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
    lines.push(`### ${proj.name}${link ? ` ([link](${link}))` : ""} — ${proj.tagline}`);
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
    lines.push(`- **${edu.institution}** — ${edu.degree} (${edu.dateRange}, ${edu.status}): ${edu.details}`);
  }
  for (const h of honors) {
    lines.push(`- **${h.title}** — ${h.issuer} (${h.year})`);
  }
  return lines.join("\n");
}

export function ResumeView() {
  const [theme, setTheme] = useState<ThemeId>("night-tide");
  const [font, setFont] = useState<FontId>("grotesk");
  const [flora, setFlora] = useState<FloraId>("overhang");
  const [bloomIdx, setBloomIdx] = useState<number>(0);
  const [mdCopied, setMdCopied] = useState(false);
  const [presetCopied, setPresetCopied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTheme = params.get("theme") as ThemeId | null;
      const urlFont = params.get("font") as FontId | null;
      const urlFlora = params.get("flora") as FloraId | null;
      const urlBloom = params.get("bloom");

      const storedTheme = localStorage.getItem("hs-theme") as ThemeId | null;
      const storedFont = localStorage.getItem("hs-font") as FontId | null;
      const storedFlora = localStorage.getItem("hs-flora") as FloraId | null;
      const storedBloom = localStorage.getItem("hs-bloom");

      if (urlTheme && VALID_THEMES.includes(urlTheme)) setTheme(urlTheme);
      else if (storedTheme && VALID_THEMES.includes(storedTheme)) setTheme(storedTheme);

      if (urlFont && VALID_FONTS.includes(urlFont)) setFont(urlFont);
      else if (storedFont && VALID_FONTS.includes(storedFont)) setFont(storedFont);

      if (urlFlora && VALID_FLORAS.includes(urlFlora)) setFlora(urlFlora);
      else if (storedFlora && VALID_FLORAS.includes(storedFlora)) setFlora(storedFlora);

      const rawBloom = urlBloom ?? storedBloom;
      if (rawBloom) {
        const parsed = Number.parseInt(rawBloom, 10);
        if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= FLOWERS.length) {
          setBloomIdx(parsed - 1);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.font = font;
    root.dataset.flora = flora;

    const isLight = theme === "linen-shirt" || theme === "solar-paper";
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", isLight ? "light" : "dark");

    try {
      localStorage.setItem("hs-theme", theme);
      localStorage.setItem("hs-font", font);
      localStorage.setItem("hs-flora", flora);
      localStorage.setItem("hs-bloom", String(bloomIdx + 1));
    } catch {
      // Ignore storage errors
    }
  }, [theme, font, flora, bloomIdx, hydrated]);

  const isLightMode = theme === "linen-shirt" || theme === "solar-paper";
  const markdownText = useMemo(() => formatResumeMarkdown(), []);

  const handleQuickModeToggle = useCallback(() => {
    setTheme((prev) =>
      prev === "linen-shirt" || prev === "solar-paper" ? "night-tide" : "linen-shirt"
    );
  }, []);

  const handleCycleBloom = useCallback(() => {
    setBloomIdx((prev) => (prev + 1) % FLOWERS.length);
  }, []);

  const handleCopyMarkdown = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(markdownText);
      setMdCopied(true);
      setTimeout(() => setMdCopied(false), 2200);
    } catch {
      setMdCopied(false);
    }
  }, [markdownText]);

  const handleCopyPresetUrl = useCallback(async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("theme", theme);
      url.searchParams.set("font", font);
      url.searchParams.set("flora", flora);
      url.searchParams.set("bloom", String(bloomIdx + 1));
      await navigator.clipboard.writeText(url.toString());
      setPresetCopied(true);
      setTimeout(() => setPresetCopied(false), 2000);
    } catch {
      setPresetCopied(false);
    }
  }, [theme, font, flora, bloomIdx]);

  const { basics, experience, projects, skills, education, honors } = RESUME_DATA;

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)] pb-28 ${
        isLightMode ? "paper-matte" : ""
      } ${flora === "aura" ? "flora-grain" : ""}`}
    >
      <a href="#resume-main" className="skip-link">
        Skip to resume content
      </a>

      {/* Sticky Top Header */}
      <header className="no-print sticky top-0 z-30 w-full border-b border-[var(--grid)] bg-[var(--header-bg)] backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-3 py-1.5 min-h-[36px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] hover:text-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Portfolio</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 font-mono-tech text-xs text-[var(--muted)] truncate">
              <MathCurveGlyph size={16} />
              <span>SINGLE-SOURCE DOSSIER // /RESUME</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleQuickModeToggle}
              aria-label={isLightMode ? "Switch to dark theme" : "Switch to light theme"}
              className="tactile-btn font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 min-h-[36px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--grid-strong)] text-[var(--ink)] flex items-center gap-1.5"
            >
              {isLightMode ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="hidden sm:inline">DARK</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="hidden sm:inline">LIGHT</span>
                </>
              )}
            </button>

            <a
              href={assetPath("/Palash_Johri_Resume.pdf")}
              download="Palash_Johri_Resume.pdf"
              className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 min-h-[36px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>1-Page PDF</span>
            </a>
          </div>
        </div>
      </header>

      <main id="resume-main" className="max-w-5xl mx-auto px-4 md:px-6 pt-8 pb-12">
        {/* Action Bar */}
        <div className="no-print border border-[var(--grid)] bg-[var(--inset)] p-3 sm:p-4 mb-6 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={assetPath("/Palash_Johri_Resume.pdf")}
              download="Palash_Johri_Resume.pdf"
              className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 min-h-[38px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Download 1-Page PDF</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="tactile-btn font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 min-h-[38px] border border-[var(--grid-strong)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="tactile-btn font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 min-h-[38px] border border-[var(--grid-strong)] bg-[var(--surface)] hover:border-[var(--teal)] text-[var(--ink)] inline-flex items-center gap-1.5"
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
            {presetCopied ? "Shareable preset URL copied to clipboard." : ""}
          </div>
        </div>

        {/* Washitsu Vertical Editorial Resume Sheet */}
        <article className="border border-[var(--grid)] bg-[var(--surface)]">
          {/* Identity Masthead */}
          <header className="p-6 sm:p-8 border-b border-[var(--grid)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[var(--grid)]">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--flame)] mb-1">
                  CURRICULUM VITAE // VERIFIED CHRONOLOGY
                </div>
                <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)]">
                  {basics.name}
                </h1>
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
                  <span>holyscript.tech</span>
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

          {/* Washitsu 2-Column Editorial Stream */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-[var(--grid)]">
            {/* Left Main Column (8 cols): Experience + Projects */}
            <div className="lg:col-span-8 bg-[var(--surface)] p-6 sm:p-8 flex flex-col gap-8">
              {/* Experience */}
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

                <div className="relative pl-5 border-l border-[var(--grid-strong)] space-y-6">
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
                          <h3 className="font-display text-xl text-[var(--ink)]">
                            {job.role}
                          </h3>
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

              {/* Shipped Systems */}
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

            {/* Right Washitsu Column (4 cols): Skills, Education, Honors */}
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
                      <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed">
                        {edu.details}
                      </p>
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
      </main>

      <div className="no-print">
        <VariationStudioBar
          theme={theme}
          font={font}
          flora={flora}
          bloomIdx={bloomIdx}
          onThemeChange={setTheme}
          onFontChange={setFont}
          onFloraChange={setFlora}
          onCycleBloom={handleCycleBloom}
          onCopyPresetUrl={handleCopyPresetUrl}
          presetCopied={presetCopied}
        />
      </div>
    </div>
  );
}
