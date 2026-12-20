"use client";

import { useMemo, useRef } from "react";
import { Download } from "lucide-react";
import { generateQrMatrix } from "@/lib/qr";
import { assetPath } from "@/lib/assets";

interface HolyScriptBarcodeProps {
  url?: string;
  showSvgExport?: boolean;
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
export function HolyScriptBarcode({
  url = "https://holyscript.tech",
  showSvgExport = true,
}: HolyScriptBarcodeProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const matrix = useMemo(() => generateQrMatrix(url), [url]);
  const size = matrix.length;
  const quiet = 3;
  const total = size + quiet * 2;

  const handleDownloadSvg = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const raw = serializer.serializeToString(svg);
    const blob = new Blob([raw], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = "holyscript-qr.svg";
    link.click();
    URL.revokeObjectURL(objectUrl);
  };

  return (
    <div className="border border-[var(--grid)] bg-[var(--surface)] p-4 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4 min-w-0">
        <div className="shrink-0 border border-[var(--border-strong)] bg-[var(--surface)] p-1.5">
          <svg
            ref={svgRef}
            width="84"
            height="84"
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
            BARKOD // HOLYSCRIPT.TECH
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink)]">
            Scannable QR Endpoint
          </span>
          <span className="font-mono-tech text-[11px] text-[var(--muted)] leading-snug">
            Version 2-M ECC · 3-module quiet zone · Theme-matched finder cores.
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {showSvgExport && (
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="tactile-btn font-mono-tech text-[10px] font-semibold uppercase tracking-wider px-3 py-2 min-h-[36px] border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--teal)] text-[var(--ink)] inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-[var(--teal)]" strokeWidth={1.75} aria-hidden="true" />
            <span>QR SVG</span>
          </button>
        )}
        <a
          href={assetPath("/Palash_Johri_Resume.pdf")}
          download="Palash_Johri_Resume.pdf"
          className="tactile-btn font-mono-tech text-[10px] font-bold uppercase tracking-wider px-3 py-2 min-h-[36px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>1P PDF</span>
        </a>
      </div>
    </div>
  );
}
