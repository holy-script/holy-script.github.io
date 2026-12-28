"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Maximize2,
  Play,
  RotateCcw,
  Square,
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import { trackIntent } from "@/lib/analytics";

export interface LabSpec {
  label: string;
  value: string;
}

export interface LabControl {
  key: string;
  action: string;
}

interface LabEmbedCardProps {
  code: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  previewSrc: string;
  previewAlt: string;
  animatedSrc?: string;
  embedUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  repoLabel?: string;
  specs: LabSpec[];
  controls?: LabControl[];
  iframeAllow?: string;
}

export function LabEmbedCard({
  code,
  badge,
  title,
  subtitle,
  description,
  previewSrc,
  previewAlt,
  animatedSrc,
  embedUrl,
  liveUrl,
  repoUrl,
  repoLabel = "GitHub",
  specs,
  controls,
  iframeAllow = "fullscreen; pointer-lock; autoplay",
}: LabEmbedCardProps) {
  const [launched, setLaunched] = useState(false);
  const [playingGif, setPlayingGif] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const frameWrapRef = useRef<HTMLDivElement | null>(null);

  const handleFullscreen = () => {
    const el = frameWrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => undefined);
    }
  };

  const canEmbed = Boolean(embedUrl);
  const hasAnimatedPreview = Boolean(animatedSrc) && !canEmbed;
  const externalHref = liveUrl || embedUrl;

  return (
    <article className="border border-[var(--grid)] bg-[var(--surface)] flex flex-col justify-between overflow-hidden">
      {/* Header Bar */}
      <div className="px-4 py-2.5 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
          {code} {"//"} {subtitle}
        </span>
        <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[var(--grid)] bg-[var(--surface)] text-[var(--teal)]">
          {launched ? "LIVE SANDBOX MOUNTED" : badge}
        </span>
      </div>

      {/* Preview / Lazy Sandboxed Iframe */}
      <div
        ref={frameWrapRef}
        className="relative w-full aspect-[16/10] bg-[var(--bg)] border-b border-[var(--grid)] overflow-hidden"
      >
        {launched && embedUrl ? (
          <iframe
            key={reloadNonce}
            src={embedUrl}
            title={`${title} live interactive build`}
            loading="lazy"
            allow={iframeAllow}
            sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms allow-popups"
            className="w-full h-full border-0 bg-[var(--bg)]"
          />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath(playingGif && animatedSrc ? animatedSrc : previewSrc)}
              alt={previewAlt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,15,13,0.78)] via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
              {canEmbed ? (
                <button
                  type="button"
                  onClick={() => {
                    trackIntent("lab_demo_interact", { demo: code, action: "launch" });
                    setLaunched(true);
                  }}
                  className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[40px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.75} aria-hidden="true" />
                  <span>Launch Interactive Build</span>
                </button>
              ) : hasAnimatedPreview ? (
                <button
                  type="button"
                  onClick={() => {
                    trackIntent("lab_demo_interact", { demo: code, action: playingGif ? "pause_gif" : "play_gif" });
                    setPlayingGif((p) => !p);
                  }}
                  className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[40px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-2"
                >
                  {playingGif ? (
                    <>
                      <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                      <span>Pause Koi Loop</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Play Koi Animation</span>
                    </>
                  )}
                </button>
              ) : externalHref ? (
                <a
                  href={externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn font-mono-tech text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[40px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-2"
                >
                  <span>Open Live Deployment</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : null}

              <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 bg-[rgba(20,15,13,0.82)] text-[#f8f2ec] border border-[rgba(255,196,152,0.22)]">
                {canEmbed
                  ? "CLICK TO MOUNT • 0 IDLE MEMORY"
                  : hasAnimatedPreview
                  ? playingGif
                    ? "ANIMATED GIF ACTIVE"
                    : "STATIC POSTER • TAP TO PLAY"
                  : "SOURCE PREVIEW"}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Active Iframe Control Strip */}
      {launched && embedUrl && (
        <div className="px-4 py-2 border-b border-[var(--grid)] bg-[var(--inset)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleFullscreen}
              className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[30px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1"
            >
              <Maximize2 className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              <span>Fullscreen</span>
            </button>
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[30px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--amber)] text-[var(--ink)] inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              <span>Reload</span>
            </button>
            <a
              href={embedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1.5 min-h-[30px] border border-[var(--grid)] bg-[var(--surface)] hover:border-[var(--teal)] text-[var(--teal)] inline-flex items-center gap-1"
            >
              <span>Pop Out</span>
              <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => setLaunched(false)}
            className="font-mono-tech text-[10px] font-bold uppercase tracking-wider px-2.5 py-1.5 min-h-[30px] border border-[var(--flame)] bg-[var(--surface)] text-[var(--flame)] hover:bg-[var(--elevated)] inline-flex items-center gap-1"
          >
            <Square className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
            <span>Unload</span>
          </button>
        </div>
      )}

      {/* Details & Real Architectural Specs */}
      <div className="p-5 sm:p-6 flex flex-col gap-4 flex-1 justify-between">
        <div className="space-y-2">
          <h2 className="font-display text-2xl text-[var(--ink)]">{title}</h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed">{description}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="border border-[var(--grid)] bg-[var(--inset)] p-2.5"
            >
              <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--muted)]">
                {spec.label}
              </div>
              <div className="font-mono-tech text-xs font-semibold text-[var(--ink)] mt-0.5">
                {spec.value}
              </div>
            </div>
          ))}
        </div>

        {controls && controls.length > 0 && (
          <div className="border-t border-[var(--grid)] pt-3">
            <div className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--amber)] mb-2">
              CONTROLS
            </div>
            <div className="flex flex-wrap gap-1.5">
              {controls.map((c) => (
                <span
                  key={c.key}
                  className="font-mono-tech text-[10px] px-2 py-1 border border-[var(--grid)] bg-[var(--inset)] text-[var(--muted)]"
                >
                  <strong className="text-[var(--ink)]">{c.key}</strong> {c.action}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--grid)]">
          <div className="flex flex-wrap gap-2">
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 min-h-[34px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--teal)] inline-flex items-center gap-1"
              >
                <span>{repoLabel}</span>
                <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
            {externalHref && (
              <a
                href={externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 min-h-[34px] border border-[var(--border-strong)] bg-[var(--surface)] hover:border-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1"
              >
                <span>Live URL</span>
                <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
