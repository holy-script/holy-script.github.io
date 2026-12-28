"use client";

import { useMemo, useRef } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";
import { assetPath } from "@/lib/assets";
import { LINKS_URL } from "@/lib/site";
import { trackIntent } from "@/lib/analytics";

interface HolyScriptBarcodeProps {
  url?: string;
  showSvgExport?: boolean;
}

const QR_BG = "#f4ece0";     // Warm linen high-contrast quiet zone
const QR_DARK = "#140f0d";   // Ember Wood dark modules (scans in both Dark & Light themes)
const QR_FINDER = "#cc3d10"; // Palash Vermilion finder cores

function isFinderCore(r: number, c: number, size: number): boolean {
  const inTopLeft = r >= 2 && r <= 4 && c >= 2 && c <= 4;
  const inTopRight = r >= 2 && r <= 4 && c >= size - 5 && c <= size - 3;
  const inBottomLeft = r >= size - 5 && r <= size - 3 && c >= 2 && c <= 4;
  return inTopLeft || inTopRight || inBottomLeft;
}

/**
 * High-contrast scannable QR card encoding the live /links/ hub URL.
 * Always renders literal hex colors (zero CSS variables) so SVG exports are standalone-valid
 * and mobile cameras decode reliably in both Dark and Light themes.
 */
export function HolyScriptBarcode({
  url = LINKS_URL,
  showSvgExport = true,
}: HolyScriptBarcodeProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const { size, modules } = useMemo(() => {
    const qr = QRCode.create(url, { errorCorrectionLevel: "M" });
    const count = qr.modules.size;
    const rows: boolean[][] = [];
    for (let r = 0; r < count; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < count; c++) {
        row.push(Boolean(qr.modules.get(r, c)));
      }
      rows.push(row);
    }
    return { size: count, modules: rows };
  }, [url]);

  const quiet = 4;
  const total = size + quiet * 2;
  const displayUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const handleDownloadSvg = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    let raw = serializer.serializeToString(svg);
    if (!raw.includes('xmlns="http://www.w3.org/2000/svg"')) {
      raw = raw.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    }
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
        <div
          className="shrink-0 border border-[var(--border-strong)] p-1"
          style={{ backgroundColor: QR_BG }}
        >
          <svg
            ref={svgRef}
            xmlns="http://www.w3.org/2000/svg"
            data-qr-svg="true"
            width="120"
            height="120"
            viewBox={`0 0 ${total} ${total}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label={`Scannable QR code linking to ${url}`}
          >
            <rect x="0" y="0" width={total} height={total} fill={QR_BG} />
            {modules.map((row, r) =>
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
                    fill={accent ? QR_FINDER : QR_DARK}
                  />
                );
              })
            )}
          </svg>
        </div>

        <div className="min-w-0 flex flex-col gap-1">
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
            Scan for Links Hub
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink)] break-all">
            {displayUrl}
          </span>
          <span className="font-mono-tech text-[11px] text-[var(--muted)] leading-snug">
            Error-corrected QR · 4-module quiet zone · Standalone SVG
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
            <span>Download SVG</span>
          </button>
        )}
        <a
          href={assetPath("/Palash_Johri_Resume.pdf")}
          download="Palash_Johri_Resume.pdf"
          data-analytics-handled="true"
          onClick={() => trackIntent("resume_download", { source: "qr_card" })}
          className="tactile-btn font-mono-tech text-[10px] font-bold uppercase tracking-wider px-3 py-2 min-h-[36px] bg-[var(--flame)] hover:bg-[var(--flame-hover)] text-[var(--on-flame)] border border-[var(--flame)] inline-flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Resume PDF</span>
        </a>
      </div>
    </div>
  );
}
