/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FileText,
  Mail,
  Minus,
  Moon,
  Plus,
  Send,
  Sun,
  Terminal,
} from "lucide-react";
import {
  ACADEMIC_VENTURE_CARDS,
  CORE_STACK,
  FLOWERS,
  HERO_METRICS,
  HUMAN_BIO,
  IDENTITY,
  NOW_ITEMS,
  SHIPPED_SYSTEMS,
  TERMINAL_TABS,
  type FloraId,
  type FontId,
  type ThemeId,
} from "@/data/portfolio";
import { RESUME_DATA } from "@/data/resume";
import { assetPath } from "@/lib/assets";
import { HolyScriptBarcode } from "@/components/HolyScriptBarcode";
import { MathCurveGlyph } from "@/components/MathCurveGlyph";
import { VariationStudioBar } from "@/components/VariationStudioBar";

const VALID_THEMES: ThemeId[] = ["night-tide", "ember-wood", "linen-shirt", "solar-paper"];
const VALID_FONTS: FontId[] = ["grotesk", "serif", "bricolage"];
const VALID_FLORAS: FloraId[] = ["overhang", "aura", "restrained"];

export function PortfolioShell() {
  const [theme, setTheme] = useState<ThemeId>("night-tide");
  const [font, setFont] = useState<FontId>("grotesk");
  const [flora, setFlora] = useState<FloraId>("overhang");
  const [bloomIdx, setBloomIdx] = useState<number>(0);
  const [activeTabId, setActiveTabId] = useState<string>(TERMINAL_TABS[0].id);
  const [expandedSpecs, setExpandedSpecs] = useState<Record<string, boolean>>({});
  const [emailCopied, setEmailCopied] = useState(false);
  const [presetCopied, setPresetCopied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Sync initial preferences from URL params or localStorage on client mount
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

      if (urlTheme && VALID_THEMES.includes(urlTheme)) {
        setTheme(urlTheme);
      } else if (storedTheme && VALID_THEMES.includes(storedTheme)) {
        setTheme(storedTheme);
      }

      if (urlFont && VALID_FONTS.includes(urlFont)) {
        setFont(urlFont);
      } else if (storedFont && VALID_FONTS.includes(storedFont)) {
        setFont(storedFont);
      }

      if (urlFlora && VALID_FLORAS.includes(urlFlora)) {
        setFlora(urlFlora);
      } else if (storedFlora && VALID_FLORAS.includes(storedFlora)) {
        setFlora(storedFlora);
      }

      const rawBloom = urlBloom ?? storedBloom;
      if (rawBloom) {
        const parsed = Number.parseInt(rawBloom, 10);
        if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= FLOWERS.length) {
          setBloomIdx(parsed - 1);
        }
      }
    } catch {
      // Ignore storage restrictions
    } finally {
      setHydrated(true);
    }
  }, []);

  // Apply attributes to documentElement, update <meta name="color-scheme">, persist & sync URL
  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.font = font;
    root.dataset.flora = flora;

    const isLight = theme === "linen-shirt" || theme === "solar-paper";
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", isLight ? "light" : "dark");
    }

    try {
      localStorage.setItem("hs-theme", theme);
      localStorage.setItem("hs-font", font);
      localStorage.setItem("hs-flora", flora);
      localStorage.setItem("hs-bloom", String(bloomIdx + 1));

      const url = new URL(window.location.href);
      url.searchParams.set("theme", theme);
      url.searchParams.set("font", font);
      url.searchParams.set("flora", flora);
      url.searchParams.set("bloom", String(bloomIdx + 1));
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore storage/history restrictions
    }
  }, [theme, font, flora, bloomIdx, hydrated]);

  // Staggered organic reveal via IntersectionObserver (reduced-motion safe, never leaves content hidden)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-stagger]"));

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("hs-motion-init");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });

    const safetyTimer = window.setTimeout(() => {
      elements.forEach((el) => el.classList.add("is-visible"));
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, []);

  const isLightMode = theme === "linen-shirt" || theme === "solar-paper";
  const heroFlower = FLOWERS[bloomIdx] ?? FLOWERS[0];
  const portraitFlower = FLOWERS[(bloomIdx + 4) % FLOWERS.length];
  const footerFlower = FLOWERS[(bloomIdx + 5) % FLOWERS.length];
  const wreathFlower = FLOWERS[7];

  const activeTerminal = useMemo(
    () => TERMINAL_TABS.find((t) => t.id === activeTabId) ?? TERMINAL_TABS[0],
    [activeTabId]
  );

  const handleQuickModeToggle = useCallback(() => {
    setTheme((prev) =>
      prev === "linen-shirt" || prev === "solar-paper" ? "night-tide" : "linen-shirt"
    );
  }, []);

  const handleCycleBloom = useCallback(() => {
    setBloomIdx((prev) => (prev + 1) % FLOWERS.length);
  }, []);

  const toggleSpecDrawer = useCallback((code: string) => {
    setExpandedSpecs((prev) => ({ ...prev, [code]: !prev[code] }));
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  }, []);

  const handleCopyPresetUrl = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setPresetCopied(true);
      setTimeout(() => setPresetCopied(false), 2000);
    } catch {
      setPresetCopied(false);
    }
  }, []);

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)] pb-28 ${
        isLightMode ? "paper-matte" : ""
      } ${flora === "aura" ? "flora-grain" : ""}`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 w-full border-b border-[var(--grid)] bg-[var(--header-bg)] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <a
              href="#top"
              className="flex items-center gap-2 font-mono-tech text-xs font-bold tracking-wider uppercase shrink-0"
            >
              <span className="text-[var(--flame)]">{IDENTITY.monogram}</span>
              <span className="text-[var(--ink)]">{IDENTITY.name}</span>
            </a>
            <span className="hidden sm:inline-block font-mono-tech text-[10px] uppercase tracking-widest px-1.5 py-0.5 border border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)]">
              {IDENTITY.domain}
            </span>
          </div>

          <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 border border-[var(--grid)] bg-[var(--surface)]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[var(--teal)]" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--teal)]" />
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
              {IDENTITY.location} {"//"} SHIPPED SYSTEMS
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center border border-[var(--grid)] bg-[var(--surface)] p-0.5"
            >
              <a
                href="#systems"
                className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                Systems
              </a>
              <a
                href="#experience"
                className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                Experience
              </a>
              <Link
                href="/resume/"
                className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 text-[var(--amber)] hover:text-[var(--flame)] transition-colors"
              >
                Resume
              </Link>
              <a
                href="#now-human"
                className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                Human
              </a>
              <a
                href="#contact"
                className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                Contact
              </a>
            </nav>

            <Link
              href="/resume/"
              className="md:hidden tactile-btn font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 min-h-[36px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--amber)] flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </Link>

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
              href="#contact"
              className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 min-h-[36px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] flex items-center"
            >
              <span>Contact</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className="w-full">
        {/* Top Micro-Telemetry Strip with Parametric Math-Curve Signature */}
        <div className="w-full border-b border-[var(--grid)] bg-[var(--inset)]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
            <div className="flex items-center gap-2">
              <MathCurveGlyph size={18} />
              <span>TROPICAL BRUTALISM // PALASH JOHRI PORTFOLIO</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="md:hidden text-[var(--teal)]">{IDENTITY.shortLocation}</span>
              <span className="hidden sm:inline">
                THEME: <strong className="text-[var(--ink)]">{theme.toUpperCase()}</strong>
              </span>
              <span>
                BLOOM: <strong className="text-[var(--amber)]">#{String(heroFlower.id).padStart(2, "0")}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* HERO MODULE */}
        <section id="top" className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-8 pb-12 md:pt-12 md:pb-16">
          <div className="relative border border-[var(--grid)] bg-[var(--grid)] grid grid-cols-1 lg:grid-cols-12 gap-[1px]">
            {/* Hero Left: Identity & Stack (8 cols) */}
            <div className="lg:col-span-8 relative bg-[var(--surface)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              {flora === "aura" && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-8 w-64 h-64 rounded-full blur-3xl z-10"
                  style={{ background: `radial-gradient(circle, var(--aura-glow), transparent 70%)` }}
                />
              )}

              <img
                src={assetPath(heroFlower.src)}
                alt=""
                aria-hidden="true"
                width={heroFlower.width}
                height={heroFlower.height}
                fetchPriority="high"
                decoding="async"
                className={`petal-cutout pointer-events-none select-none absolute z-20 object-contain transition-all duration-300 ${
                  flora === "restrained"
                    ? "w-20 sm:w-28 md:w-32 -top-4 -right-2 md:-top-5 md:-right-5 opacity-90"
                    : "w-24 sm:w-36 md:w-44 -top-5 -right-2 sm:-top-7 sm:-right-4 md:-top-8 md:-right-6"
                }`}
              />

              <div className="flex flex-col gap-5 pr-16 sm:pr-28 md:pr-36">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] self-start">
                  <span className="w-1.5 h-1.5 bg-[var(--flame)]" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--flame)]">
                    {IDENTITY.roleTitle}
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[var(--ink)]">
                  {font === "serif" ? (
                    <>
                      Full-Stack &amp; AI Systems Engineer — autonomous agents,{" "}
                      <em className="italic text-[var(--flame)]">reverse-engineered hardware</em>, and web products.
                    </>
                  ) : (
                    <>
                      Engineering Autonomous AI Agents,{" "}
                      <span className="text-[var(--flame)]">Hardware Telemetry</span> &amp; Web Products.
                    </>
                  )}
                </h1>

                <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl leading-relaxed">
                  {IDENTITY.heroSubline}
                  <span className={font === "serif" ? "italic text-[var(--ink)] font-medium" : "text-[var(--ink)] font-medium"}>
                    {IDENTITY.heroSublineAccent}
                  </span>
                </p>
              </div>

              {/* Core Stack Strip */}
              <div className="flex flex-col gap-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
                  CORE STACK // PRODUCTION RUNTIME
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hero CTAs (3-Second Clarity + Direct 1-Page Resume PDF) */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#systems"
                  className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-5 py-3 min-h-[44px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-2"
                >
                  <span>[ Explore Shipped Systems ]</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a
                  href={assetPath("/Palash_Johri_Resume.pdf")}
                  download="Palash_Johri_Resume.pdf"
                  className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-3 min-h-[44px] bg-[var(--inset)] hover:bg-[var(--elevated)] text-[var(--ink)] border border-[var(--grid-strong)] hover:border-[var(--flame)] inline-flex items-center gap-2"
                >
                  <FileDown className="w-4 h-4 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                  <span>1-Page Resume PDF</span>
                </a>
                <a
                  href={IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-3 min-h-[44px] bg-[var(--inset)] hover:bg-[var(--elevated)] text-[var(--ink)] border border-[var(--grid)] hover:border-[var(--grid-strong)] inline-flex items-center gap-2"
                >
                  <Terminal className="w-4 h-4 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
                  <span>GitHub {IDENTITY.githubHandle}</span>
                </a>
              </div>
            </div>

            {/* Hero Right: Interactive Terminal Widget (4 cols) */}
            <div className="lg:col-span-4 bg-[var(--inset)] flex flex-col justify-between">
              <div>
                <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--bg)] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <MathCurveGlyph size={15} />
                    <span className="font-mono-tech text-[11px] text-[var(--muted)] truncate">
                      palash@holyscript:~
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[var(--teal)] uppercase tracking-wider shrink-0">
                    [VERIFIED]
                  </span>
                </div>

                {/* Terminal Tabs */}
                <div
                  role="tablist"
                  aria-label="Live system telemetry commands"
                  className="grid grid-cols-3 border-b border-[var(--grid)] bg-[var(--grid)] gap-[1px]"
                >
                  {TERMINAL_TABS.map((tab) => {
                    const selected = tab.id === activeTerminal.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={selected}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`terminal-tab font-mono-tech text-[11px] uppercase tracking-wider py-2 px-2 min-h-[36px] transition-colors ${
                          selected
                            ? "bg-[var(--surface)] text-[var(--flame)] font-bold"
                            : "bg-[var(--inset)] text-[var(--muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Terminal Output */}
                <div className="p-4 sm:p-5 font-mono-tech text-xs space-y-3 leading-relaxed">
                  <div className="text-[var(--ink)]">
                    <span className="text-[var(--flame)] mr-1.5">$</span>
                    <span>{activeTerminal.command}</span>
                  </div>
                  {activeTerminal.lines.map((line) => (
                    <div
                      key={line.text}
                      className={
                        line.tone === "teal"
                          ? "text-[var(--teal)]"
                          : line.tone === "amber"
                            ? "text-[var(--amber)]"
                            : line.tone === "flame"
                              ? "text-[var(--flame)]"
                              : "text-[var(--muted)]"
                      }
                    >
                      <span className="mr-1.5 opacity-80">{line.prefix}</span>
                      <span>{line.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-4 py-2.5 border-t border-[var(--grid)] bg-[var(--bg)] flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
                <span>{activeTerminal.footerLeft}</span>
                <span className="text-[var(--teal)]">{activeTerminal.footerRight}</span>
              </div>
            </div>

            {/* Bottom 4-Cell Hairline KPI Strip */}
            <div className="lg:col-span-12 grid grid-cols-2 md:grid-cols-4 bg-[var(--grid)] gap-[1px]">
              {HERO_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  data-stagger=""
                  style={{ "--stagger-index": idx } as CSSProperties}
                  className="bg-[var(--surface)] p-4 sm:p-5 flex flex-col justify-between gap-1.5"
                >
                  <div
                    className={`font-mono-tech text-2xl sm:text-3xl font-bold tracking-tight ${
                      metric.accent === "teal"
                        ? "text-[var(--teal)]"
                        : metric.accent === "amber"
                          ? "text-[var(--amber)]"
                          : "text-[var(--flame)]"
                    }`}
                  >
                    {metric.value}
                  </div>
                  <div className="font-mono-tech text-[11px] text-[var(--muted)] leading-snug">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01 // SHIPPED SYSTEMS */}
        <section id="systems" className="w-full border-t border-[var(--grid)] bg-[var(--inset)] py-14 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-6 border-b border-[var(--grid)]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[var(--flame)] inline-block" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--flame)]">
                    01 // SHIPPED SYSTEMS
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)] mt-1">
                  Flagship Builds &amp; Production Systems
                </h2>
              </div>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                4 VERIFIED DEPLOYMENTS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
              {SHIPPED_SYSTEMS.map((sys, idx) => {
                const isSpecOpen = Boolean(expandedSpecs[sys.code]);
                return (
                  <article
                    key={sys.code}
                    data-stagger=""
                    style={{ "--stagger-index": idx } as CSSProperties}
                    className="bg-[var(--surface)] hover:bg-[var(--elevated)]/40 transition-colors flex flex-col justify-between p-6 sm:p-7 gap-5"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--grid)]">
                        <div className="flex items-center gap-2 font-mono-tech text-[11px]">
                          <span className="text-[var(--flame)] font-bold">{sys.code}</span>
                          <span className="text-[var(--muted)]">{"//"} {sys.tag}</span>
                        </div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--teal)]">
                          {sys.badge}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl text-[var(--ink)]">{sys.title}</h3>
                      <p className="text-sm text-[var(--muted)] leading-relaxed">{sys.description}</p>
                    </div>

                    <div className="flex flex-col gap-4 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {sys.stack.map((item) => (
                          <span
                            key={item}
                            className="font-mono-tech text-[11px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Expandable Architecture Spec Drawer */}
                      <div className="border border-[var(--grid)] bg-[var(--inset)]">
                        <button
                          type="button"
                          aria-expanded={isSpecOpen}
                          onClick={() => toggleSpecDrawer(sys.code)}
                          className="w-full px-3.5 py-2 min-h-[36px] flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink)] hover:text-[var(--flame)] transition-colors"
                        >
                          <span>{isSpecOpen ? "[ − Close Spec ]" : "[ + System Spec ]"}</span>
                          <span className="flex items-center gap-1 text-[10px] text-[var(--muted)]">
                            <span>PROBLEM → ARCHITECTURE → IMPACT</span>
                            {isSpecOpen ? (
                              <Minus className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                            ) : (
                              <Plus className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
                            )}
                          </span>
                        </button>

                        <div
                          className="spec-drawer"
                          data-open={isSpecOpen ? "true" : "false"}
                          aria-hidden={!isSpecOpen}
                        >
                          <div className="spec-drawer-inner">
                            <div className="px-3.5 pb-3.5 pt-2 border-t border-[var(--grid)] space-y-2.5 text-xs leading-relaxed">
                              <div>
                                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--amber)] block">
                                  PROBLEM
                                </span>
                                <p className="text-[var(--muted)] mt-0.5">{sys.spec.problem}</p>
                              </div>
                              <div>
                                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--teal)] block">
                                  ARCHITECTURE
                                </span>
                                <p className="text-[var(--ink)] mt-0.5">{sys.spec.architecture}</p>
                              </div>
                              <div>
                                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--flame)] block">
                                  VERIFIED IMPACT
                                </span>
                                <p className="text-[var(--muted)] mt-0.5">{sys.spec.impact}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--grid)]">
                        {sys.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tactile-btn font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 min-h-[36px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] hover:text-[var(--flame)] inline-flex items-center gap-1.5"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 02 // EXPERIENCE & VENTURES (Washitsu Timeline + Bento Stack) */}
        <section id="experience" className="w-full border-t border-[var(--grid)] bg-[var(--bg)] py-14 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-6 border-b border-[var(--grid)]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[var(--flame)] inline-block" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--flame)]">
                    02 // EXPERIENCE &amp; VENTURES
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)] mt-1">
                  Industry Chronology, Academics &amp; Ventures
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/resume/"
                  className="tactile-btn font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1.5 border border-[var(--grid-strong)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--amber)] hover:text-[var(--flame)] inline-flex items-center gap-1.5"
                >
                  <span>Full /resume Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
              {/* Left (8 cols): Washitsu Chronological Engineering Timeline driven by data/resume.ts */}
              <div className="lg:col-span-8 bg-[var(--surface)] p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--grid)]">
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--teal)]">
                    WASHITSU TIMELINE // VERIFIED LINKEDIN CHRONOLOGY
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                    {RESUME_DATA.experience.length} ROLES
                  </span>
                </div>

                <div className="relative pl-5 border-l border-[var(--grid-strong)] space-y-6">
                  {RESUME_DATA.experience.map((job, idx) => (
                    <article
                      key={job.id}
                      data-stagger=""
                      style={{ "--stagger-index": idx } as CSSProperties}
                      className="relative"
                    >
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
                          <h3 className="font-display text-xl sm:text-2xl text-[var(--ink)]">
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
                    </article>
                  ))}
                </div>
              </div>

              {/* Right (4 cols): Stacked Bento Cards for Academics & Independent Ventures */}
              <div className="lg:col-span-4 grid grid-cols-1 gap-[1px] bg-[var(--grid)]">
                {ACADEMIC_VENTURE_CARDS.map((card, idx) => (
                  <article
                    key={card.title}
                    data-stagger=""
                    style={{ "--stagger-index": idx } as CSSProperties}
                    className="bg-[var(--inset)] p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
                          {card.eyebrow}
                        </span>
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--teal)] shrink-0">
                          {card.status}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-xl text-[var(--ink)]">{card.title}</h3>
                        <p className="font-mono-tech text-xs text-[var(--amber)] mt-0.5">
                          {card.subtitle}
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--grid)]">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--grid)] bg-[var(--surface)] text-[var(--ink)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03 // NOW, LABS & HUMAN */}
        <section id="now-human" className="w-full border-t border-[var(--grid)] bg-[var(--inset)] py-14 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-6 border-b border-[var(--grid)]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[var(--flame)] inline-block" aria-hidden="true" />
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--flame)]">
                    03 // NOW, LABS &amp; HUMAN
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)] mt-1">
                  Active Focus &amp; The Person Behind the Terminal
                </h2>
              </div>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
                EPOCH 2026.12
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
              {/* Left: Now (5 cols) */}
              <div className="lg:col-span-5 bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--grid)]">
                    <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--teal)]">
                      NOW // 2026.12
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[var(--teal)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl text-[var(--ink)] mb-4">Current Sprints &amp; Labs</h3>
                  <ul className="space-y-3.5">
                    {NOW_ITEMS.map((item) => (
                      <li key={item.key} className="border-l-2 border-[var(--flame)] pl-3">
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
                          {item.key}
                        </div>
                        <p className="text-sm text-[var(--ink)] mt-0.5 leading-relaxed">{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-[1px] bg-[var(--grid)] border border-[var(--grid)]">
                  <div className="bg-[var(--inset)] p-3">
                    <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)] block">
                      LANGUAGE GOAL
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--ink)] font-semibold mt-0.5 block">
                      JLPT N5 → N3/N2
                    </span>
                  </div>
                  <div className="bg-[var(--inset)] p-3">
                    <span className="font-mono-tech text-[10px] uppercase text-[var(--muted)] block">
                      GAME LAB
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--amber)] font-semibold mt-0.5 block">
                      Godot 2D / Physics
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Human & Portrait Cutout (7 cols) */}
              <div className="lg:col-span-7 relative bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between gap-6">
                {flora !== "restrained" && (
                  <img
                    src={assetPath(portraitFlower.src)}
                    alt=""
                    aria-hidden="true"
                    width={portraitFlower.width}
                    height={portraitFlower.height}
                    loading="lazy"
                    decoding="async"
                    className="petal-cutout pointer-events-none select-none absolute -top-5 -right-2 sm:-top-7 sm:-right-6 w-20 sm:w-28 md:w-32 z-20 object-contain"
                  />
                )}

                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="relative shrink-0 w-36 h-36 sm:w-44 sm:h-44 border border-[var(--grid)] bg-[var(--inset)] overflow-hidden flex items-end justify-center">
                    {flora === "aura" && (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background: `radial-gradient(circle at 50% 45%, var(--aura-glow), transparent 72%)`,
                          }}
                        />
                        <img
                          src={assetPath(wreathFlower.src)}
                          alt=""
                          aria-hidden="true"
                          width={wreathFlower.width}
                          height={wreathFlower.height}
                          loading="lazy"
                          decoding="async"
                          className="pointer-events-none select-none absolute inset-0 w-full h-full object-contain opacity-35 scale-110"
                        />
                      </>
                    )}
                    <img
                      src={assetPath("/assets/portrait.webp")}
                      alt="Palash Johri portrait"
                      width={632}
                      height={632}
                      loading="lazy"
                      decoding="async"
                      className="relative z-10 w-full h-full object-contain object-bottom"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pr-8 sm:pr-14">
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--amber)]">
                      {HUMAN_BIO.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                      {HUMAN_BIO.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                      {HUMAN_BIO.copy}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--grid)]">
                  {HUMAN_BIO.traits.map((trait) => (
                    <span
                      key={trait}
                      className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--grid)] bg-[var(--inset)] text-[var(--ink)]"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04 // TRANSMISSION & FOOTER */}
        <section id="contact" className="w-full border-t border-[var(--grid)] bg-[var(--bg)] py-14 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="relative border border-[var(--grid)] bg-[var(--surface)] p-6 sm:p-10 lg:p-12">
              {flora !== "restrained" && (
                <img
                  src={assetPath(footerFlower.src)}
                  alt=""
                  aria-hidden="true"
                  width={footerFlower.width}
                  height={footerFlower.height}
                  loading="lazy"
                  decoding="async"
                  className="petal-cutout pointer-events-none select-none hidden sm:block absolute -bottom-10 -right-6 w-28 md:w-36 z-10 object-contain"
                />
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[var(--flame)] inline-block" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[var(--flame)]">
                      04 // TRANSMISSION
                    </span>
                  </div>

                  <h2 className="font-display text-4xl sm:text-5xl leading-[1.06] text-[var(--ink)]">
                    Up to something diabolical?{" "}
                    <span className={font === "serif" ? "italic text-[var(--flame)]" : "text-[var(--flame)]"}>
                      Let&apos;s build it.
                    </span>
                  </h2>

                  <p className="text-base text-[var(--muted)] max-w-xl leading-relaxed">
                    Open to high-impact full-stack &amp; AI systems engineering, agentic workflows,
                    hardware telemetry tooling, and thoughtful product builds.
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <Link
                      href="/resume/"
                      className="tactile-btn font-mono-tech text-xs font-semibold uppercase tracking-wider px-4 py-2.5 min-h-[40px] border border-[var(--grid-strong)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] hover:text-[var(--flame)] inline-flex items-center gap-2"
                    >
                      <FileText className="w-4 h-4 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
                      <span>Interactive /resume</span>
                    </Link>
                    <a
                      href={assetPath("/llms.txt")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn font-mono-tech text-xs uppercase tracking-wider px-3.5 py-2.5 min-h-[40px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-1.5"
                    >
                      <span>/llms.txt</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Direct Transmission Card + Scannable QR Signature */}
                <div className="lg:col-span-5 border border-[var(--grid)] bg-[var(--inset)] p-5 sm:p-6 flex flex-col gap-4 relative z-20">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--grid)] font-mono-tech text-[10px] uppercase tracking-widest">
                    <span className="text-[var(--muted)]">DIRECT ENDPOINT</span>
                    <span className="text-[var(--teal)]">{IDENTITY.shortLocation}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2 border border-[var(--grid)] bg-[var(--surface)] px-3 py-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Mail className="w-4 h-4 text-[var(--flame)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-mono-tech text-xs sm:text-sm text-[var(--ink)] truncate">
                        {IDENTITY.email}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="tactile-btn font-mono-tech text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 min-h-[32px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--flame)] flex items-center gap-1 shrink-0"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={2} aria-hidden="true" />
                          <span className="text-[var(--teal)]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 font-mono-tech text-xs">
                    <a
                      href={IDENTITY.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 min-h-[40px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                    <a
                      href={IDENTITY.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 min-h-[40px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                    <a
                      href={IDENTITY.devpostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 min-h-[40px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between transition-colors"
                    >
                      <span>Devpost</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                    <a
                      href={IDENTITY.domainUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 min-h-[40px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] flex items-center justify-between transition-colors"
                    >
                      <span>{IDENTITY.domain}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>

                  {/* Barkod.studio-inspired Scannable QR Signature */}
                  <HolyScriptBarcode url={IDENTITY.domainUrl} />

                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="tactile-btn w-full py-3 px-4 min-h-[44px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <span>[ Initialize Direct Transmission ]</span>
                    <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>

                  <div aria-live="polite" className="sr-only">
                    {emailCopied ? "Email address copied to clipboard." : ""}
                    {presetCopied ? "Shareable preset URL copied to clipboard." : ""}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-[var(--grid)] bg-[var(--inset)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted)]">
          <span>© 2026 PALASH JOHRI // HOLYSCRIPT.TECH</span>
          <span className="text-[var(--teal)]">HYDERABAD, IN (IST)</span>
          <span>NO BLOAT, JUST SHIPPED SYSTEMS</span>
        </div>
      </footer>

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
  );
}
