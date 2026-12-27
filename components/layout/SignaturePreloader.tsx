"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { IDENTITY } from "@/data/portfolio";
import { MathCurveGlyph } from "@/components/MathCurveGlyph";

const SESSION_KEY = "hs-intro-seen";

export function SignaturePreloader() {
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const skipIntro = params.get("no-intro") === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (skipIntro || reduced || seen) {
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || !overlayRef.current) return;

    const overlay = overlayRef.current;
    const mark = markRef.current;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      if (mark) {
        tl.fromTo(
          mark,
          { opacity: 0, y: 10, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "power2.out" }
        );
      }

      tl.to({}, { duration: 0.28 })
        .call(() => {
          overlay.style.pointerEvents = "none";
        })
        .to(overlay, {
          yPercent: -100,
          duration: 0.56,
          ease: "power4.inOut",
        });
    }, overlayRef);

    // Safety fallback so curtain never blocks interactivity even if JS stalls
    const safety = window.setTimeout(() => {
      if (overlayRef.current) overlayRef.current.style.pointerEvents = "none";
      setVisible(false);
    }, 1700);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      data-signature-preloader="true"
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-[#140f0d] text-[#f8f2ec] flex items-center justify-center border-b border-[rgba(255,179,120,0.22)]"
    >
      <div
        ref={markRef}
        className="flex items-center gap-3 font-mono-tech text-sm font-bold tracking-[0.2em] uppercase"
      >
        <MathCurveGlyph size={28} />
        <span className="text-[#ff531a]">{IDENTITY.monogram}</span>
        <span className="text-[#f8f2ec]/90 text-xs">{IDENTITY.name}</span>
      </div>
    </div>
  );
}
