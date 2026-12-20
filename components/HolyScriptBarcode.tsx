"use client";

import { useMemo } from "react";
import { Download } from "lucide-react";
import { generateQrMatrix } from "@/lib/qr";
import { assetPath } from "@/lib/assets";

interface HolyScriptBarcodeProps {
  url?: string;
}

function isFinderCore(r: number, c: number, size: number): boolean {
  const inTopLeft = r >= 2 && r <= 4 && c >= 2 && c <= 4;
  const inTopRight = r >= 2 && r <= 4 && c >= size - 5 && c <= size - 3;
  const inBottomLeft = r >= size - 5 && r <= size - 3 && c >= 2 && c <= 4;
  return inTopLeft || inTopRight || inBottomLeft;
}

/**
 * Barkod.studio-inspired scannable QR signature encoding https://holyscript.tech
 * with Palash Vermilion finder cores and quiet zone preserved for reliable scanning.
 */
export function HolyScriptBarcode({ url = "https://holyscript.tech" }: HolyScriptBarcodeProps) {
  const matrix = useMemo(() => generateQrMatrix(url), [url]);
  const size = matrix.length;
  const quiet = 3;
  const total = size + quiet * 2;

  return (
    <div className="border border-[var(--grid)] bg-[var(--surface)] p-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="shrink-0 border border-[var(--grid-strong)] bg-[var(--surface)] p-1">
          <svg
            width="68"
            height="68"
            viewBox={`0 0 ${total} ${total}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label={`Scannable QR code linking to ${url}`}
          >
            <rect x="0" y="0" width={total} height={total} fill="var(--surface)" />
            {matrix.map((row, r) =>
              row.map((dark, c) => {
                if (!dark) return null;
                const accent = isFinderCore(r, c, size);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c + quiet}
                    y={r + quiet}
                    width={1}
                    height={1}
                    fill={accent ? "var(--flame)" : "var(--ink)"}
                  />
                );
              })
            )}
          </svg>
        </div>

        <div className="min-w-0 flex flex-col gap-1">
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            SCAN // HOLYSCRIPT.TECH
          </span>
          <span className="font-mono-tech text-[11px] text-[var(--muted)] leading-snug">
            Scannable QR endpoint &amp; direct ATS dossier.
          </span>
        </div>
      </div>

      <a
        href={assetPath("/Palash_Johri_Resume.pdf")}
        download="Palash_Johri_Resume.pdf"
        className="tactile-btn shrink-0 font-mono-tech text-[10px] font-bold uppercase tracking-wider px-2.5 py-2 min-h-[36px] border border-[var(--grid-strong)] bg-[var(--inset)] hover:border-[var(--flame)] hover:text-[var(--flame)] text-[var(--ink)] inline-flex items-center gap-1.5"
      >
        <Download className="w-3.5 h-3.5 text-[var(--flame)]" strokeWidth={1.75} aria-hidden="true" />
        <span>1P PDF</span>
      </a>
    </div>
  );
}
