#!/usr/bin/env python3
"""
Generate serene, editorial coastal UI accent elements via Gemini Image API
and cleanly remove pure white backgrounds into true transparent WebP cutouts.

Reads GEMINI_API_KEY / GOOGLE_API_KEY from environment or read-only fallback
at /Users/holyscript/Desktop/projects/fabric/.env. Never writes or logs keys.
"""

from __future__ import annotations

import argparse
import base64
import collections
import io
import os
import sys
import time
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import numpy as np
import requests
from PIL import Image, ImageDraw, ImageFilter

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = REPO_ROOT / "public" / "assets" / "coastal"
FALLBACK_ENV = Path("/Users/holyscript/Desktop/projects/fabric/.env")

# Preferred models in order of availability & speed/quality
MODEL_CANDIDATES = [
    "gemini-2.5-flash-image",
    "gemini-3.1-flash-image-preview",
    "gemini-3.1-flash-image",
    "gemini-3-pro-image-preview",
]

ASSETS: List[Dict[str, str]] = [
    {
        "name": "sea-glass-stack",
        "aspect": "1:1",
        "mode": "cutout",
        "prompt": (
            "Editorial still-life studio photograph of three frosted translucent sea-glass pebbles "
            "in cool aqua, seafoam green, and pale ocean blue stacked gracefully beside a single "
            "slim brushed brass ring, completely isolated and centered on a pure solid flat white "
            "#FFFFFF studio background with generous white margin on all sides. Soft diffused "
            "natural coastal daylight, ultra-clean edges, no shadows extending to frame edges, "
            "no text, no props, minimalist luxury coastal aesthetic."
        ),
    },
    {
        "name": "eucalyptus-oats",
        "aspect": "3:4",
        "mode": "cutout",
        "prompt": (
            "Editorial botanical studio photograph of a single graceful sprig of cool misty "
            "blue-green coastal eucalyptus leaves intertwined with delicate silvery-beige sea-oat "
            "stems, curving gently diagonally, completely isolated and centered on a pure solid flat "
            "white #FFFFFF studio background with generous white margin on all sides. Soft diffused "
            "daylight, crisp botanical silhouette, no cast shadow touching edges, no vase, no text."
        ),
    },
    {
        "name": "nautilus-porcelain",
        "aspect": "1:1",
        "mode": "cutout",
        "prompt": (
            "Editorial studio photograph of a smooth matte porcelain nautilus seashell with a "
            "subtle pearlescent pale sky-blue and warm ivory sheen, angled gracefully in three-quarter "
            "view, completely isolated and centered on a pure solid flat white #FFFFFF studio "
            "background with generous white margin on all sides. Soft coastal daylight, refined "
            "minimalist object photography, clean crisp outer contour, no text, no sand, no props."
        ),
    },
    {
        "name": "palm-frond",
        "aspect": "3:4",
        "mode": "cutout",
        "prompt": (
            "Editorial botanical studio photograph of a graceful arching tropical coastal palm frond "
            "in cool misty sage green and deep ocean blue-green tones, clean slender leaflets, "
            "completely isolated on a pure solid flat white #FFFFFF studio background with generous "
            "white margin on all sides. Soft diffused daylight, crisp clean silhouette, no shadows "
            "on background, no pot, no text."
        ),
    },
    {
        "name": "driftwood-arc",
        "aspect": "16:9",
        "mode": "cutout",
        "prompt": (
            "Editorial studio photograph of a single sculptural smooth sun-bleached silver-grey "
            "coastal driftwood branch gently curving in a horizontal arc, weathered organic grain, "
            "completely isolated and centered on a pure solid flat white #FFFFFF studio background "
            "with generous white margin on all sides. Soft diffused daylight, crisp silhouette, "
            "no heavy shadow, no sand, no text."
        ),
    },
    {
        "name": "palash-coastal-bouquet",
        "aspect": "3:4",
        "mode": "cutout",
        "prompt": (
            "Editorial botanical studio photograph of one vibrant burnt-orange Palash (Butea "
            "monosperma) flame flower blossom paired harmoniously with two cool blue-green coastal "
            "eucalyptus stems and delicate muted sea-lavender sprigs, tied loosely as a minimal "
            "floating botanical study, completely isolated and centered on a pure solid flat white "
            "#FFFFFF studio background with generous white margin on all sides. Complementary "
            "warm orange against cool misty teal-green foliage, soft diffused daylight, crisp edges, "
            "no vase, no text."
        ),
    },
    {
        "name": "scallop-pearl",
        "aspect": "1:1",
        "mode": "cutout",
        "prompt": (
            "Editorial studio photograph of a single ribbed scallop seashell open slightly to show "
            "iridescent mother-of-pearl sheen in cool ivory, pale sky blue, and faint seafoam tints, "
            "completely isolated and centered on a pure solid flat white #FFFFFF studio background "
            "with generous white margin on all sides. Soft diffused coastal daylight, crisp clean "
            "shell edges, no sand, no props, no text."
        ),
    },
    {
        "name": "tide-mist-wash",
        "aspect": "1:1",
        "mode": "wash",
        "prompt": (
            "Minimalist painterly abstract watercolor wash of deep coastal indigo, translucent "
            "sea-glass aqua, and soft misty teal pigment blooming softly outward with feathered "
            "organic wet-on-wet edges, completely surrounded by pure solid flat white #FFFFFF "
            "margins on all four sides. Airy, serene, calm ocean atmosphere, zero text, zero "
            "objects, zero borders, pure editorial watercolor texture."
        ),
    },
    {
        "name": "caustic-ribbon",
        "aspect": "16:9",
        "mode": "ribbon",
        "prompt": (
            "Wide horizontal abstract editorial artwork of sunlit ocean water caustics and soft "
            "translucent seafoam aqua and coastal teal light ripples flowing gently across the "
            "middle horizontal band, fading smoothly into pure solid flat white #FFFFFF above and "
            "below. Calm minimalist coastal atmosphere, delicate crystalline light refraction lines, "
            "no horizon line, no beach, no text, no sharp frame borders."
        ),
    },
    {
        "name": "palash-sea-sprig",
        "aspect": "1:1",
        "mode": "cutout",
        "prompt": (
            "Editorial botanical studio photograph of vibrant burnt-orange Palash (Butea monosperma) "
            "flame blossoms resting beside a small frosted aqua sea-glass pebble and cool blue-green "
            "coastal eucalyptus leaves, compact balanced cluster filling the center on pure solid "
            "#FFFFFF with generous white margin, soft coastal daylight, crisp edges, no text."
        ),
    },
    {
        "name": "palash-twilight-bloom",
        "aspect": "1:1",
        "mode": "cutout",
        "prompt": (
            "Editorial botanical studio photograph of a lush horizontal-leaning cluster of sunlit "
            "vermilion-orange Palash flowers with misty sage coastal foliage stems, rich petal "
            "detail, isolated centered on pure solid #FFFFFF with generous white margin, soft "
            "daylight, crisp contour, no vase, no text."
        ),
    },
    {
        "name": "salt-linen-wash",
        "aspect": "1:1",
        "mode": "wash",
        "prompt": (
            "Minimalist editorial abstract watercolor and cold-pressed linen paper texture wash in "
            "muted warm sand-stone, pale sage mist, and soft driftwood grey-teal blooming softly "
            "with feathered wet-on-wet organic edges, completely surrounded by pure #FFFFFF margins "
            "on all sides. Subtle organic paper texture for a calm light-mode website backdrop, "
            "zero objects, zero text, zero borders."
        ),
    },
    {
        "name": "twilight-indigo-wash",
        "aspect": "1:1",
        "mode": "wash",
        "prompt": (
            "Minimalist painterly abstract atmospheric watercolor mist wash of deep ocean twilight "
            "indigo, muted sea-glass cyan, and a faint whisper of warm sunset coral-amber blooming "
            "softly with feathered organic edges, surrounded by pure #FFFFFF margins on all sides. "
            "Calm editorial texture for a dark blue-hour website backdrop, zero objects, zero text, "
            "zero borders."
        ),
    },
]


def load_api_key() -> str:
    for var in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        val = os.environ.get(var, "").strip()
        if val:
            return val
    if FALLBACK_ENV.exists():
        for line in FALLBACK_ENV.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            if k in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
                val = v.strip().strip('"').strip("'")
                if val:
                    return val
    raise RuntimeError("No GEMINI_API_KEY or GOOGLE_API_KEY found in env or fallback .env")


def generate_image_bytes(api_key: str, prompt: str, aspect: str, model: str) -> bytes:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    payload = {
        "contents": [
            {
                "parts": [
                    {
                        "text": f"{prompt} Aspect ratio {aspect}."
                    }
                ]
            }
        ],
        "generationConfig": {
            "responseModalities": ["IMAGE", "TEXT"],
        },
    }
    resp = requests.post(url, json=payload, timeout=90)
    if resp.status_code != 200:
        raise RuntimeError(f"HTTP {resp.status_code} from {model}: {resp.text[:300]}")
    data = resp.json()
    for cand in data.get("candidates", []):
        for part in cand.get("content", {}).get("parts", []):
            inline = part.get("inlineData") or part.get("inline_data")
            if inline and inline.get("data"):
                return base64.b64decode(inline["data"])
    raise RuntimeError(f"No image returned by {model}: {str(data)[:300]}")


def remove_white_bg_cutout(img: Image.Image) -> Image.Image:
    """
    Flood-fill background removal from all border pixels for pure-white studio photos,
    followed by soft alpha edge feathering, gentle erosion, and white-halo de-fringing.
    """
    rgba = img.convert("RGBA")
    arr = np.array(rgba, dtype=np.float32)
    h, w, _ = arr.shape
    rgb = arr[:, :, :3]

    # Compute distance to pure white (255, 255, 255) and saturation/chroma
    dist_white = np.sqrt(np.sum((255.0 - rgb) ** 2, axis=2))
    chroma = np.max(rgb, axis=2) - np.min(rgb, axis=2)

    # Background candidate pixels: very close to white and low chroma
    bg_candidate = (dist_white < 52.0) & (chroma < 26.0)

    # BFS flood-fill from image perimeter
    visited = np.zeros((h, w), dtype=bool)
    queue: collections.deque[Tuple[int, int]] = collections.deque()

    for x in range(w):
        if bg_candidate[0, x]:
            visited[0, x] = True
            queue.append((0, x))
        if bg_candidate[h - 1, x]:
            visited[h - 1, x] = True
            queue.append((h - 1, x))
    for y in range(h):
        if bg_candidate[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            queue.append((y, 0))
        if bg_candidate[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            queue.append((y, w - 1))

    while queue:
        cy, cx = queue.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and bg_candidate[ny, nx]:
                visited[ny, nx] = True
                queue.append((ny, nx))

    # Also knock out trapped pure-white holes inside branches/fronds (e.g. palm leaflets)
    # where pixel is extremely white and neutral
    inner_holes = (dist_white < 20.0) & (chroma < 10.0)
    is_bg = visited | inner_holes

    # Base binary mask -> alpha
    alpha = np.where(is_bg, 0.0, 255.0).astype(np.float32)

    # Smooth transition ramp along edges for pixels near white
    edge_img = Image.fromarray(alpha.astype(np.uint8), mode="L")
    # Slight shrink (MinFilter) then Gaussian blur removes bright white fringe
    dilated_bg = edge_img.filter(ImageFilter.MinFilter(3))
    feathered = dilated_bg.filter(ImageFilter.GaussianBlur(radius=1.0))
    alpha_f = np.array(feathered, dtype=np.float32)

    # For semi-transparent edge pixels, softly pull RGB away from pure white (de-fringe)
    soft_zone = (alpha_f > 0) & (alpha_f < 245) & (dist_white < 120.0) & (chroma < 32.0)
    # Darken/unblend white contamination proportionally
    a_norm = np.clip(alpha_f / 255.0, 0.08, 1.0)
    out_rgb = rgb.copy()
    for c in range(3):
        unblended = (rgb[:, :, c] - 255.0 * (1.0 - a_norm)) / a_norm
        out_rgb[:, :, c] = np.where(soft_zone, np.clip(unblended, 0.0, 255.0), rgb[:, :, c])

    # Completely zero out pixels with very tiny alpha
    alpha_f = np.where(alpha_f < 10.0, 0.0, alpha_f)

    out = np.dstack([
        np.clip(out_rgb, 0, 255).astype(np.uint8),
        np.clip(alpha_f, 0, 255).astype(np.uint8),
    ])
    res = Image.fromarray(out, mode="RGBA")
    bbox = res.getbbox()
    if bbox:
        pad = 12
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(w, bbox[2] + pad)
        y1 = min(h, bbox[3] + pad)
        res = res.crop((x0, y0, x1, y1))
    return res


def remove_white_bg_translucent(img: Image.Image, ribbon: bool = False) -> Image.Image:
    """
    Convert watercolor washes / water caustics on white into smooth alpha-blended
    overlays where luminance distance from white directly drives opacity.
    """
    rgba = img.convert("RGBA")
    arr = np.array(rgba, dtype=np.float32)
    h, w, _ = arr.shape
    rgb = arr[:, :, :3]

    # Luminance-based alpha: pure white becomes transparent, darker/saturated pigment becomes opaque
    lum = 0.2126 * rgb[:, :, 0] + 0.7152 * rgb[:, :, 1] + 0.0722 * rgb[:, :, 2]
    chroma = np.max(rgb, axis=2) - np.min(rgb, axis=2)

    strength = np.maximum(255.0 - lum, chroma * 1.45)
    # Smooth threshold curve to drop near-white paper grain
    t = np.clip((strength - 16.0) / 115.0, 0.0, 1.0)
    alpha = (t ** 1.15) * 255.0

    # Gentle radial/edge feather so no hard border ever shows
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    if ribbon:
        # Smoothly fade left/right edges (10%) and top/bottom edges (18%)
        fx = np.minimum(xx / (w * 0.12), (w - 1 - xx) / (w * 0.12))
        fy = np.minimum(yy / (h * 0.22), (h - 1 - yy) / (h * 0.22))
        mask = np.clip(fx, 0.0, 1.0) * np.clip(fy, 0.0, 1.0)
        alpha = alpha * (mask ** 1.2)
    else:
        nx = (xx - w / 2.0) / (w * 0.48)
        ny = (yy - h / 2.0) / (h * 0.48)
        r = np.sqrt(nx * nx + ny * ny)
        mask = np.clip((1.0 - r) / 0.35, 0.0, 1.0)
        alpha = alpha * mask

    # De-white RGB for clean dark-background rendering
    a_norm = np.clip(alpha / 255.0, 0.18, 1.0)
    out_rgb = np.empty_like(rgb)
    for c in range(3):
        un = (rgb[:, :, c] - 255.0 * (1.0 - a_norm)) / a_norm
        out_rgb[:, :, c] = np.clip(un, 0.0, 255.0)

    out = np.dstack([
        out_rgb.astype(np.uint8),
        np.clip(alpha, 0, 255).astype(np.uint8),
    ])
    res = Image.fromarray(out, mode="RGBA")
    if not ribbon:
        bbox = res.getbbox()
        if bbox:
            pad = 16
            res = res.crop((
                max(0, bbox[0] - pad),
                max(0, bbox[1] - pad),
                min(w, bbox[2] + pad),
                min(h, bbox[3] + pad),
            ))
    return res


def resize_and_save_webp(img: Image.Image, out_path: Path, max_dim: int = 960, quality: int = 86) -> int:
    w, h = img.size
    if max(w, h) > max_dim:
        scale = max_dim / float(max(w, h))
        img = img.resize((int(round(w * scale)), int(round(h * scale))), Image.Resampling.LANCZOS)
    img.save(out_path, format="WEBP", quality=quality, method=6)
    size_bytes = out_path.stat().st_size
    if size_bytes > 140 * 1024 and quality > 68:
        img.save(out_path, format="WEBP", quality=76, method=6)
        size_bytes = out_path.stat().st_size
    return size_bytes


def build_contact_sheet(paths: List[Path], out_path: Path) -> None:
    """Composite all cutouts over both Deep Tide (#09141b) and Sea Mist (#edf4f6)."""
    cell_w, cell_h = 260, 240
    cols = 3
    rows = (len(paths) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cell_w * 2, rows * cell_h + 24), (20, 28, 34))
    draw = ImageDraw.Draw(sheet)

    dark_bg = (9, 20, 27)     # #09141b Deep Tide
    light_bg = (237, 244, 246)  # #edf4f6 Sea Mist

    for idx, p in enumerate(paths):
        r = idx // cols
        c = idx % cols
        x0 = c * (cell_w * 2)
        y0 = r * cell_h

        # Left half dark, right half light
        draw.rectangle([x0, y0, x0 + cell_w, y0 + cell_h], fill=dark_bg)
        draw.rectangle([x0 + cell_w, y0, x0 + cell_w * 2, y0 + cell_h], fill=light_bg)

        im = Image.open(p).convert("RGBA")
        im.thumbnail((cell_w - 28, cell_h - 42), Image.Resampling.LANCZOS)
        iw, ih = im.size
        ox = (cell_w - iw) // 2
        oy = (cell_h - 24 - ih) // 2 + 8

        sheet.paste(im, (x0 + ox, y0 + oy), im)
        sheet.paste(im, (x0 + cell_w + ox, y0 + oy), im)

        label = f"{p.stem} ({p.stat().st_size // 1024} KB)"
        draw.text((x0 + 10, y0 + cell_h - 20), label, fill=(210, 232, 240))
        draw.text((x0 + cell_w + 10, y0 + cell_h - 20), label, fill=(20, 48, 60))

    draw.text((12, rows * cell_h + 5), "LEFT: Deep Tide (#09141b)  |  RIGHT: Sea Mist (#edf4f6)", fill=(200, 224, 232))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, format="PNG")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", nargs="*", help="Only generate specific asset names")
    parser.add_argument("--model", default="", help="Override model name")
    parser.add_argument("--contact-sheet", default="/tmp/coastal-audit.png")
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    api_key = load_api_key()
    models = [args.model] if args.model else MODEL_CANDIDATES

    selected = ASSETS
    if args.only:
        only_set = set(args.only)
        selected = [a for a in ASSETS if a["name"] in only_set]

    active_model: Optional[str] = None
    for spec in selected:
        name = spec["name"]
        out_path = OUT_DIR / f"{name}.webp"
        raw_bytes: Optional[bytes] = None
        last_err: Optional[Exception] = None

        try_models = [active_model] if active_model else models
        for m in try_models:
            if not m:
                continue
            try:
                print(f"[coastal] generating {name} via {m}...", flush=True)
                raw_bytes = generate_image_bytes(api_key, spec["prompt"], spec["aspect"], m)
                active_model = m
                break
            except Exception as exc:
                last_err = exc
                print(f"[coastal] model {m} failed for {name}: {exc}", flush=True)
                time.sleep(1.0)

        if raw_bytes is None:
            print(f"[coastal] FAILED to generate {name}: {last_err}", file=sys.stderr)
            return 1

        raw_img = Image.open(io.BytesIO(raw_bytes))
        if spec["mode"] == "cutout":
            processed = remove_white_bg_cutout(raw_img)
        elif spec["mode"] == "wash":
            processed = remove_white_bg_translucent(raw_img, ribbon=False)
        else:
            processed = remove_white_bg_translucent(raw_img, ribbon=True)

        size_bytes = resize_and_save_webp(processed, out_path)
        w, h = Image.open(out_path).size
        print(f"[coastal] saved {out_path.name}: {w}x{h}, {size_bytes / 1024:.1f} KB", flush=True)
        time.sleep(0.4)

    all_paths = [OUT_DIR / f"{a['name']}.webp" for a in ASSETS if (OUT_DIR / f"{a['name']}.webp").exists()]
    if all_paths:
        sheet_path = Path(args.contact_sheet)
        build_contact_sheet(all_paths, sheet_path)
        print(f"[coastal] contact sheet saved to {sheet_path}", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
