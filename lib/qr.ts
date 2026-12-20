// Minimal deterministic QR Code generator (Byte mode, Version 2: 25x25, ECC Level M).
// Encodes ASCII/UTF-8 payloads up to 26 bytes cleanly with zero runtime dependencies.

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(deg: number): number[] {
  let poly = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array<number>(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data: number[], ecLen: number): number[] {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Array<number>(data.length + ecLen).fill(0);
  for (let i = 0; i < data.length; i++) res[i] = data[i];
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

// Version 2-M parameters: 25x25 modules, 28 data codewords, 16 EC codewords, 7 remainder bits
const SIZE = 25;
const DATA_CODEWORDS = 28;
const EC_CODEWORDS = 16;

function encodeBytesV2M(text: string): number[] {
  const bytes = Array.from(new TextEncoder().encode(text));
  if (bytes.length > 26) {
    throw new Error(`Payload too long for QR V2-M: ${bytes.length} > 26`);
  }

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  // Mode: Byte (0100), Length: 8 bits
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);

  // Terminator (up to 4 zero bits)
  const maxBits = DATA_CODEWORDS * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  pushBits(0, termLen);

  // Pad to byte boundary
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let cw = 0;
    for (let j = 0; j < 8; j++) cw = (cw << 1) | bits[i + j];
    codewords.push(cw);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (codewords.length < DATA_CODEWORDS) {
    codewords.push(padBytes[padIdx % 2]);
    padIdx++;
  }

  const ec = rsEncode(codewords, EC_CODEWORDS);
  return [...codewords, ...ec];
}

function placeFinder(grid: (boolean | null)[][], isFunc: boolean[][], r0: number, c0: number) {
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const r = r0 + dr;
      const c = c0 + dc;
      if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) continue;
      const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
      const isBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
      const isCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
      grid[r][c] = inOuter && (isBorder || isCore);
      isFunc[r][c] = true;
    }
  }
}

function placeAlignment(grid: (boolean | null)[][], isFunc: boolean[][], rCenter: number, cCenter: number) {
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const r = rCenter + dr;
      const c = cCenter + dc;
      const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
      grid[r][c] = dark;
      isFunc[r][c] = true;
    }
  }
}

// Precomputed BCH(15,5) format bits for ECC M (00) + mask 0..7, XORed with 0x5412
const FORMAT_INFO_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];

function applyFormat(grid: boolean[][], maskId: number) {
  const fmt = FORMAT_INFO_M[maskId];
  for (let i = 0; i < 15; i++) {
    const bit = ((fmt >> i) & 1) === 1;
    // Vertical along col 8 (top-left) and bottom-left
    if (i < 6) grid[i][8] = bit;
    else if (i < 8) grid[i + 1][8] = bit;
    else grid[SIZE - 15 + i][8] = bit;

    // Horizontal along row 8
    if (i < 8) grid[8][SIZE - 1 - i] = bit;
    else if (i === 8) grid[8][7] = bit;
    else grid[8][14 - i] = bit;
  }
}

function penaltyScore(grid: boolean[][]): number {
  let score = 0;
  for (let r = 0; r < SIZE; r++) {
    let run = 1;
    for (let c = 1; c < SIZE; c++) {
      if (grid[r][c] === grid[r][c - 1]) {
        run++;
        if (run === 5) score += 3;
        else if (run > 5) score += 1;
      } else {
        run = 1;
      }
    }
  }
  for (let c = 0; c < SIZE; c++) {
    let run = 1;
    for (let r = 1; r < SIZE; r++) {
      if (grid[r][c] === grid[r - 1][c]) {
        run++;
        if (run === 5) score += 3;
        else if (run > 5) score += 1;
      } else {
        run = 1;
      }
    }
  }
  for (let r = 0; r < SIZE - 1; r++) {
    for (let c = 0; c < SIZE - 1; c++) {
      const v = grid[r][c];
      if (grid[r][c + 1] === v && grid[r + 1][c] === v && grid[r + 1][c + 1] === v) {
        score += 3;
      }
    }
  }
  return score;
}

export function generateQrMatrix(text: string): boolean[][] {
  const allCodewords = encodeBytesV2M(text);
  const dataBits: boolean[] = [];
  for (const cw of allCodewords) {
    for (let i = 7; i >= 0; i--) dataBits.push(((cw >> i) & 1) === 1);
  }
  // Version 2 has 7 remainder bits
  for (let i = 0; i < 7; i++) dataBits.push(false);

  const base: (boolean | null)[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  const isFunc: boolean[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(false));

  placeFinder(base, isFunc, 0, 0);
  placeFinder(base, isFunc, 0, SIZE - 7);
  placeFinder(base, isFunc, SIZE - 7, 0);
  placeAlignment(base, isFunc, 18, 18);

  // Timing patterns
  for (let i = 8; i < SIZE - 8; i++) {
    const dark = i % 2 === 0;
    base[6][i] = dark;
    isFunc[6][i] = true;
    base[i][6] = dark;
    isFunc[i][6] = true;
  }

  // Dark module
  base[SIZE - 8][8] = true;
  isFunc[SIZE - 8][8] = true;

  // Reserve format info cells
  for (let i = 0; i < 9; i++) {
    if (!isFunc[8][i]) {
      base[8][i] = false;
      isFunc[8][i] = true;
    }
    if (!isFunc[i][8]) {
      base[i][8] = false;
      isFunc[i][8] = true;
    }
  }
  for (let i = SIZE - 8; i < SIZE; i++) {
    base[8][i] = false;
    isFunc[8][i] = true;
    base[i][8] = false;
    isFunc[i][8] = true;
  }

  // Place data bits in zig-zag order
  let bitIdx = 0;
  let upward = true;
  for (let right = SIZE - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < SIZE; step++) {
      const r = upward ? SIZE - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = right - dc;
        if (!isFunc[r][c]) {
          base[r][c] = dataBits[bitIdx++] ?? false;
        }
      }
    }
    upward = !upward;
  }

  const maskFns: Array<(r: number, c: number) => boolean> = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];

  let bestMask = 0;
  let bestScore = Infinity;
  let bestGrid: boolean[][] = [];

  for (let m = 0; m < maskFns.length; m++) {
    const fn = maskFns[m];
    const candidate = base.map((row, r) =>
      row.map((val, c) => {
        const b = Boolean(val);
        return isFunc[r][c] ? b : fn(r, c) ? !b : b;
      })
    );
    applyFormat(candidate, m);
    const score = penaltyScore(candidate);
    if (score < bestScore) {
      bestScore = score;
      bestMask = m;
      bestGrid = candidate;
    }
  }

  void bestMask;
  return bestGrid;
}
