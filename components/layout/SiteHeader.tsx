"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { useSite } from "@/components/providers/SiteProviders";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/lab", label: "Lab" },
  { href: "/creative", label: "Creative" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

function isActiveRoute(pathname: string, href: string): boolean {
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (href === "/") return cleanPath === "/";
  return cleanPath === href || cleanPath.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const { theme, toggleTheme, pulse, setPaletteOpen } = useSite();
  const isDark = theme === "dark";
  const nextLabel = isDark ? "Mist" : "Cove";
  const nextTitle = isDark
    ? "Switch to Sea Mist (Light mode)"
    : "Switch to Twilight Cove (Dark mode)";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeBurstKey, setThemeBurstKey] = useState(0);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const handleToggleTheme = () => {
    toggleTheme();
    setThemeBurstKey((k) => k + 1);
  };

  const pulseColor =
    pulse.tone === "teal"
      ? "var(--teal)"
      : pulse.tone === "amber"
      ? "var(--amber)"
      : "var(--flame)";

  return (
    <header className="no-print sticky top-0 z-30 w-full border-b border-[var(--grid)] bg-[var(--header-bg)] backdrop-blur-md">
      {/* Top-Edge Radial Light Burst (GPU-composited transform + opacity only) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {pulse.key > 0 && !shouldReduce && (
          <motion.span
            key={pulse.key}
            initial={{ opacity: 0.9, scaleX: 0.18 }}
            animate={{ opacity: 0, scaleX: 1.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] origin-center z-40"
            style={{
              background: `radial-gradient(ellipse at center, ${pulseColor} 0%, transparent 72%)`,
              boxShadow: `0 0 22px 2px ${pulseColor}`,
            }}
          />
        )}
      </div>

      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 h-16 flex items-center justify-between gap-3">
        {/* Monogram & Domain */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono-tech text-xs font-bold tracking-wider uppercase shrink-0"
          >
            <span className="text-[var(--flame)]">{IDENTITY.monogram}</span>
            <span className="text-[var(--ink)]">{IDENTITY.name}</span>
          </Link>
          <span className="hidden xl:inline-block font-mono-tech text-[10px] uppercase tracking-widest px-1.5 py-0.5 border border-[var(--grid)] bg-[var(--surface)] text-[var(--muted)]">
            {IDENTITY.domain}
          </span>
        </div>

        {/* Desktop Floating Nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center border border-[var(--grid)] bg-[var(--surface)] p-0.5"
        >
          {NAV_LINKS.map((item) => {
            const active = isActiveRoute(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1.5 min-h-[32px] flex items-center transition-colors ${
                  active
                    ? "text-[var(--ink)] font-semibold"
                    : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--elevated)]/70"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={shouldReduce ? undefined : "nav-active-pill"}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-[var(--elevated)] border-b-2 border-[var(--flame)] -z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette ⌘K"
            className="tactile-btn font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 min-h-[36px] border border-[var(--grid)] bg-[var(--surface)] hover:bg-[var(--elevated)] hover:border-[var(--flame)] text-[var(--muted)] hover:text-[var(--ink)] flex items-center gap-1.5"
          >
            <Command className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline" aria-hidden="true">⌘K</span>
          </button>

          <button
            type="button"
            onClick={handleToggleTheme}
            title={nextTitle}
            aria-label={nextTitle}
            className="relative overflow-hidden tactile-btn font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1.5 min-h-[36px] rounded-[var(--btn-radius)] border border-[var(--glass-border)] bg-[var(--surface)] hover:bg-[var(--elevated)] hover:border-[var(--border-strong)] text-[var(--ink)] flex items-center gap-1.5"
          >
            {themeBurstKey > 0 && !shouldReduce && (
              <motion.span
                key={themeBurstKey}
                initial={{ scale: 0.2, opacity: 0.55 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{ backgroundColor: "var(--flame)" }}
                aria-hidden="true"
              />
            )}
            {isDark ? (
              <Sun className="relative z-10 w-3.5 h-3.5 text-[var(--amber)]" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="relative z-10 w-3.5 h-3.5 text-[var(--ocean)]" strokeWidth={1.75} aria-hidden="true" />
            )}
            <span className="relative z-10 hidden sm:inline">{nextLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden relative p-2 min-w-[38px] min-h-[38px] rounded-[var(--btn-radius)] border border-[var(--glass-border)] bg-[var(--surface)] text-[var(--ink)] flex items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close-icon"
                  initial={shouldReduce ? false : { opacity: 0, rotate: -60, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={shouldReduce ? undefined : { opacity: 0, rotate: 60, scale: 0.85 }}
                  transition={{ duration: shouldReduce ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu-icon"
                  initial={shouldReduce ? false : { opacity: 0, rotate: 60, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={shouldReduce ? undefined : { opacity: 0, rotate: -60, scale: 0.85 }}
                  transition={{ duration: shouldReduce ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <Menu className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer + Subtle Backdrop Fade */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Dismiss navigation menu"
              initial={shouldReduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduce ? undefined : { opacity: 0 }}
              transition={{ duration: shouldReduce ? 0 : 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-black/30 backdrop-blur-[2px] z-20"
            />
            <motion.nav
              key="mobile-drawer"
              aria-label="Mobile"
              initial={shouldReduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={shouldReduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: shouldReduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden relative z-30 overflow-hidden border-t border-[var(--grid)] bg-[var(--surface)] shadow-xl"
            >
              <div className="px-4 py-3 grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((item, idx) => {
                  const active = isActiveRoute(pathname, item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={shouldReduce ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: shouldReduce ? 0 : 0.2,
                        delay: shouldReduce ? 0 : idx * 0.03,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`font-mono-tech text-xs uppercase tracking-wider px-3 py-2.5 min-h-[42px] rounded-[var(--btn-radius)] border flex items-center justify-between transition-colors ${
                          active
                            ? "border-[var(--flame)] bg-[var(--elevated)] text-[var(--ink)] font-bold"
                            : "border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--flame)]" aria-hidden="true" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* GPU-composited Scroll Progress Rail */}
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[var(--flame)] via-[var(--amber)] to-[var(--teal)]"
        />
      )}

      {/* Layered Progressive Backdrop-Blur Veil beneath SiteHeader */}
      <div
        aria-hidden="true"
        className="header-progressive-blur pointer-events-none absolute top-full left-0 right-0 h-9"
      />
    </header>
  );
}
