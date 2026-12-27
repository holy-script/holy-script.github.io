"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Copy,
  Download,
  Flower2,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { CASE_STUDIES, IDENTITY } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { useSite } from "@/components/providers/SiteProviders";

interface CommandItem {
  id: string;
  group: "Navigate" | "Case Study" | "Action";
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const shouldReduce = useReducedMotion();

  const {
    paletteOpen,
    setPaletteOpen,
    theme,
    toggleTheme,
    triggerPulse,
    setCuratorOpen,
    setContactOpen,
  } = useSite();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, [setPaletteOpen]);

  useEffect(() => {
    if (!paletteOpen) return;
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePalette();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, closePalette]);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: "nav-home", group: "Navigate", label: "Home: Overview & Pillars", hint: "/", keywords: "home index overview pillars", run: () => { router.push("/"); closePalette(); } },
      { id: "nav-work", group: "Navigate", label: "Work: Core Systems & Side Quests", hint: "/work", keywords: "work projects portfolio pharma qagent fabric smarturlink", run: () => { router.push("/work"); closePalette(); } },
      { id: "nav-exp", group: "Navigate", label: "Experience: Career Timeline", hint: "/experience", keywords: "experience career chryselys flowspace iitm", run: () => { router.push("/experience"); closePalette(); } },
      { id: "nav-lab", group: "Navigate", label: "Lab: AI, Agents & Engineering", hint: "/lab", keywords: "lab fabric qagent jev fsm saas automation", run: () => { router.push("/lab"); triggerPulse("flame"); closePalette(); } },
      { id: "nav-creative", group: "Navigate", label: "Creative: Games & Hardware Studio", hint: "/creative", keywords: "creative raycast openfoci git koi spritestack games", run: () => { router.push("/creative"); triggerPulse("amber"); closePalette(); } },
      { id: "nav-links", group: "Navigate", label: "Links: Bio & QR Hub", hint: "/links", keywords: "links bio qr linktree social", run: () => { router.push("/links"); closePalette(); } },
      { id: "nav-about", group: "Navigate", label: "About: Profile & Principles", hint: "/about", keywords: "about bio portrait now", run: () => { router.push("/about"); closePalette(); } },
      { id: "nav-resume", group: "Navigate", label: "Resume: Single-Source Dossier", hint: "/resume", keywords: "resume cv ats pdf", run: () => { router.push("/resume"); closePalette(); } },
      { id: "nav-contact", group: "Navigate", label: "Contact: Direct Message & QR", hint: "/contact", keywords: "contact email qr barcode live", run: () => { router.push("/contact"); closePalette(); } },
      { id: "nav-explore", group: "Navigate", label: "Explore: 5-Vibe Design & Element Comparison", hint: "/explore", keywords: "explore vibe theme coastal deep tide sea mist twilight cove driftwood linen ember wood", run: () => { router.push("/explore"); closePalette(); } },
      { id: "nav-styleguide", group: "Navigate", label: "Styleguide: Design System Workbench", hint: "/styleguide", keywords: "styleguide design system ui primitives specimens dev", run: () => { router.push("/styleguide"); closePalette(); } },
    ];

    const caseItems: CommandItem[] = CASE_STUDIES.map((cs) => ({
      id: `case-${cs.slug}`,
      group: "Case Study",
      label: `${cs.code} · ${cs.title}`,
      hint: `/work/${cs.slug}`,
      keywords: `${cs.title} ${cs.category} ${cs.stack.join(" ")}`,
      run: () => {
        router.push(`/work/${cs.slug}`);
        closePalette();
      },
    }));

    const actions: CommandItem[] = [
      {
        id: "act-contact-live",
        group: "Action",
        label: "Open Contact Live Sheet",
        hint: "Live",
        keywords: "contact live message ping",
        run: () => {
          setContactOpen(true);
          closePalette();
        },
      },
      {
        id: "act-theme",
        group: "Action",
        label: "Toggle Theme (Twilight Cove / Sea Mist)",
        hint: "Vibe",
        keywords: "theme vibe dark light ember sand coastal tide mist cove linen mode",
        run: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        id: "act-bloom",
        group: "Action",
        label: "Open Vibe Studio (Presets, Surfaces & Elements)",
        hint: "Studio",
        keywords: "bloom flower palash coastal aura curator vibe studio",
        run: () => {
          setCuratorOpen(true);
          triggerPulse("amber");
          closePalette();
        },
      },
      {
        id: "act-email",
        group: "Action",
        label: copiedEmail ? `Copied ${IDENTITY.email}` : `Copy Email (${IDENTITY.email})`,
        hint: "Clipboard",
        keywords: "copy email mail contact",
        run: async () => {
          try {
            await navigator.clipboard.writeText(IDENTITY.email);
            setCopiedEmail(true);
            triggerPulse("teal");
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            // Ignore
          }
          closePalette();
        },
      },
      {
        id: "act-pdf",
        group: "Action",
        label: "Download Resume PDF",
        hint: "PDF",
        keywords: "download pdf resume ats",
        run: () => {
          triggerPulse("teal");
          const link = document.createElement("a");
          link.href = assetPath("/Palash_Johri_Resume.pdf");
          link.download = "Palash_Johri_Resume.pdf";
          link.click();
          closePalette();
        },
      },
    ];

    return [...navItems, ...caseItems, ...actions];
  }, [router, toggleTheme, triggerPulse, setCuratorOpen, setContactOpen, copiedEmail, closePalette]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q) ||
        i.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  return (
    <AnimatePresence>
      {paletteOpen && (
        <div
          key="cmd-palette-portal"
          className="no-print fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduce ? undefined : { opacity: 0 }}
            transition={{ duration: shouldReduce ? 0 : 0.18 }}
            onClick={closePalette}
            aria-hidden="true"
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cmd-palette-title"
            initial={shouldReduce ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduce ? undefined : { opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: shouldReduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl border border-[var(--border-strong)] rounded-[var(--card-radius)] overflow-hidden bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)]">
              <h2
                id="cmd-palette-title"
                className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]"
              >
                COMMAND PALETTE · ⌘K
              </h2>
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="p-1 min-w-[28px] min-h-[28px] rounded border border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--grid)] bg-[var(--surface)]">
              <Search className="w-4 h-4 text-[var(--flame)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                aria-label="Search routes, case studies, or actions"
                placeholder="Jump to route, case study, theme, or bloom..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSelectedIndex((i) =>
                      filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
                    );
                  } else if (e.key === "Enter" && filtered[safeIndex]) {
                    e.preventDefault();
                    filtered[safeIndex].run();
                  }
                }}
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[var(--grid)]">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono-tech text-xs text-[var(--muted)]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`w-full text-left px-4 py-2.5 min-h-[44px] flex items-center justify-between gap-3 transition-colors ${
                        active ? "bg-[var(--elevated)]" : "bg-[var(--surface)] hover:bg-[var(--inset)]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono-tech text-[9px] uppercase tracking-wider px-1.5 py-0.5 border border-[var(--grid)] bg-[var(--inset)] text-[var(--amber)] shrink-0">
                          {item.group}
                        </span>
                        <span className="text-sm text-[var(--ink)] truncate">{item.label}</span>
                      </div>

                      <span className="font-mono-tech text-[11px] text-[var(--muted)] inline-flex items-center gap-1 shrink-0">
                        {item.id === "act-theme" ? (
                          theme === "dark" ? (
                            <Sun className="w-3.5 h-3.5 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
                          ) : (
                            <Moon className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                          )
                        ) : item.id === "act-bloom" ? (
                          <Flower2 className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                        ) : item.id === "act-email" ? (
                          <Copy className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
                        ) : item.id === "act-pdf" ? (
                          <Download className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
                        )}
                        <span>{item.hint}</span>
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 border-t border-[var(--grid)] bg-[var(--inset)] flex items-center justify-between font-mono-tech text-[10px] text-[var(--muted)]">
              <span>↑↓ Navigate · ↵ Execute</span>
              <span>ESC Dismiss</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
