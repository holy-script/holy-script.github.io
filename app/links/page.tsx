/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  Download,
  FlaskConical,
  Gamepad2,
  Send,
  Terminal,
} from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { assetPath } from "@/lib/assets";
import { BloomAccent } from "@/components/bloom/BloomAccent";
import { AvailabilityBadge } from "@/components/contact/AvailabilityBadge";

export const metadata: Metadata = {
  title: "Links",
  description: "Quick Bento link hub for Palash Johri — Resume, Work, LinkedIn, GitHub, Telegram Ping, Lab & Creative Studio.",
};

const TILES = [
  {
    href: assetPath("/Palash_Johri_Resume.pdf"),
    label: "Resume PDF",
    sub: "Direct ATS download",
    icon: Download,
    external: false,
    download: "Palash_Johri_Resume.pdf",
    accent: "flame",
    span: "sm:col-span-2",
  },
  {
    href: "/work",
    label: "Selected Work",
    sub: "Enterprise AI & SaaS",
    icon: Briefcase,
    external: false,
    accent: "amber",
    span: "",
  },
  {
    href: "/contact",
    label: "Live Telegram Ping",
    sub: "Direct message",
    icon: Send,
    external: false,
    accent: "teal",
    span: "",
  },
  {
    href: IDENTITY.linkedinUrl,
    label: "LinkedIn",
    sub: IDENTITY.linkedinHandle,
    icon: ArrowUpRight,
    external: true,
    accent: "ink",
    span: "",
  },
  {
    href: IDENTITY.githubUrl,
    label: "GitHub",
    sub: IDENTITY.githubHandle,
    icon: Terminal,
    external: true,
    accent: "ink",
    span: "",
  },
  {
    href: "/lab",
    label: "Engineering Lab",
    sub: "Fabric MCP · QAgent · Jev",
    icon: FlaskConical,
    external: false,
    accent: "teal",
    span: "",
  },
  {
    href: "/creative",
    label: "Creative Studio",
    sub: "Raycast · OpenFOCI · Koi",
    icon: Gamepad2,
    external: false,
    accent: "amber",
    span: "",
  },
  {
    href: IDENTITY.devpostUrl,
    label: "Devpost",
    sub: "Hackathon builds",
    icon: Cpu,
    external: true,
    accent: "ink",
    span: "sm:col-span-2",
  },
];

export default function LinksPage() {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-6">
      {/* Header Identity Card */}
      <header className="relative surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md p-6 sm:p-8 flex flex-col items-center text-center gap-4">
        <BloomAccent slot="work" assetIdOverride="palash-05" className="w-14 sm:w-20 md:w-24 -top-3 -right-1 sm:-top-5 sm:-right-4" />
        <div className="w-24 h-24 rounded-xl border border-[var(--border-strong)] bg-[var(--inset)] overflow-hidden flex items-end justify-center">
          <img
            src={assetPath("/assets/portrait.webp")}
            alt="Palash Johri portrait"
            width={192}
            height={192}
            className="w-full h-full object-contain object-bottom"
          />
        </div>

        <div className="space-y-1">
          <h1 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">{IDENTITY.name}</h1>
          <p className="font-mono-tech text-xs text-[var(--flame)] font-semibold">
            {IDENTITY.roleTitle}
          </p>
          <p className="font-mono-tech text-[11px] text-[var(--muted)]">
            {IDENTITY.location}
          </p>
        </div>

        <AvailabilityBadge />
      </header>

      {/* Bento Link Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {TILES.map((tile) => {
          const Icon = tile.icon;
          const isPrimary = tile.accent === "flame";
          const content = (
            <div
              className={`h-full p-5 rounded-[var(--card-radius)] border flex items-center justify-between gap-4 transition-colors ${
                isPrimary
                  ? "border-[var(--flame)] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)]"
                  : "border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-md hover:border-[var(--border-strong)] hover:bg-[var(--elevated)]/70 text-[var(--ink)]"
              }`}
            >
              <div className="min-w-0">
                <div className="font-display text-xl truncate">{tile.label}</div>
                <div
                  className={`font-mono-tech text-[11px] mt-0.5 truncate ${
                    isPrimary ? "opacity-85" : "text-[var(--muted)]"
                  }`}
                >
                  {tile.sub}
                </div>
              </div>
              <Icon
                className={`w-5 h-5 shrink-0 ${
                  isPrimary
                    ? ""
                    : tile.accent === "teal"
                      ? "text-[var(--teal)]"
                      : tile.accent === "amber"
                        ? "text-[var(--amber)]"
                        : "text-[var(--flame)]"
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
          );

          if (tile.download) {
            return (
              <a
                key={tile.label}
                href={tile.href}
                download={tile.download}
                className={`block ${tile.span}`}
              >
                {content}
              </a>
            );
          }

          if (tile.external) {
            return (
              <a
                key={tile.label}
                href={tile.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block ${tile.span}`}
              >
                {content}
              </a>
            );
          }

          return (
            <Link key={tile.label} href={tile.href} className={`block ${tile.span}`}>
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
