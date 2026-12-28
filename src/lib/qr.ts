/**
 * Minimal pure-TypeScript QR Code generator (Byte mode, EC Level L, Versions 1–4).
 * Zero external dependencies. Produces a real, scannable boolean matrix.
 */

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
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly: Uint8Array = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(data.length + ecCount);
  res.set(data, 0);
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

interface VersionSpec {
  version: number;
  size: number;
  dataCodewords: number;
  ecCodewords: number;
  alignment: number[];
}

// Single-block Level L specs for versions 1..4 (up to 78 UTF-8 bytes)
const VERSIONS: VersionSpec[] = [
  { version: 1, size: 21, dataCodewords: 19, ecCodewords: 7, alignment: [] },
  { version: 2, size: 25, dataCodewords: 34, ecCodewords: 10, alignment: [6, 18] },
  { version: 3, size: 29, dataCodewords: 55, ecCodewords: 15, alignment: [6, 22] },
  { version: 4, size: 33, dataCodewords: 80, ecCodewords: 20, alignment: [6, 26] },
];

function encodeByteData(bytes: Uint8Array, spec: VersionSpec): Uint8Array {
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, 8); // Length for versions 1–9
  for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

  const maxBits = spec.dataCodewords * 8;
  const terminator = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < terminator; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = new Uint8Array(spec.dataCodewords);
  let idx = 0;
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    codewords[idx++] = b;
  }

  let pad = 0;
  while (idx < spec.dataCodewords) {
    codewords[idx++] = pad % 2 === 0 ? 0xec : 0x11;
    pad++;
  }

  const ec = rsComputeEc(codewords, spec.ecCodewords);
  const full = new Uint8Array(codewords.length + ec.length);
  full.set(codewords, 0);
  full.set(ec, codewords.length);
  return full;
}

const FORMAT_BITS_MASK_0_L = 0x77c4; // Level L (01), mask 0 (000), BCH + XOR 0x5412

export function generateQrMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text);
  const spec =
    VERSIONS.find((v) => bytes.length + 2 <= v.dataCodewords) ??
    VERSIONS[VERSIONS.length - 1];
  const clampedBytes =
    bytes.length + 2 <= spec.dataCodewords
      ? bytes
      : bytes.slice(0, spec.dataCodewords - 2);

  const size = spec.size;
  const matrix: number[][] = Array.from({ length: size }, () =>
    Array(size).fill(-1)
  );
  const isReserved: boolean[][] = Array.from({ length: size }, () =>
    Array(size).fill(false)
  );

  const setModule = (r: number, c: number, val: number) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      matrix[r][c] = val;
      isReserved[r][c] = true;
    }
  };

  // Finder patterns + separators
  const drawFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setModule(top + r, left + c, inside && (border || center) ? 1 : 0);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Alignment pattern (skip overlaps with finders)
  if (spec.alignment.length >= 2) {
    const pos = spec.alignment[spec.alignment.length - 1];
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const onBorder = Math.abs(r) === 2 || Math.abs(c) === 2;
        const isCenter = r === 0 && c === 0;
        setModule(pos + r, pos + c, onBorder || isCenter ? 1 : 0);
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setModule(6, i, i % 2 === 0 ? 1 : 0);
    setModule(i, 6, i % 2 === 0 ? 1 : 0);
  }

  // Dark module
  setModule(size - 8, 8, 1);

  // Reserve format info areas
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isReserved[8][i] = true;
      isReserved[i][8] = true;
    }
  }
  for (let i = 0; i < 8; i++) {
    isReserved[8][size - 1 - i] = true;
    if (i < 7) isReserved[size - 1 - i][8] = true;
  }

  // Place data bits (zigzag upward/downward right-to-left) with mask 0: (r + c) % 2 === 0
  const data = encodeByteData(clampedBytes, spec);
  let bitIdx = 0;
  const totalBits = data.length * 8;
  let upward = true;

  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right--;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let colOffset = 0; colOffset < 2; colOffset++) {
        const c = right - colOffset;
        if (isReserved[r][c]) continue;
        let bit = 0;
        if (bitIdx < totalBits) {
          const byte = data[bitIdx >>> 3];
          bit = (byte >>> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
        }
        if ((r + c) % 2 === 0) bit ^= 1;
        matrix[r][c] = bit;
      }
    }
    upward = !upward;
  }

  // Write format info (mask 0, level L)
  const writeFormatBit = (r: number, c: number, bitIndex: number) => {
    matrix[r][c] = (FORMAT_BITS_MASK_0_L >>> bitIndex) & 1;
  };
  for (let i = 0; i <= 5; i++) writeFormatBit(8, i, i);
  writeFormatBit(8, 7, 6);
  writeFormatBit(8, 8, 7);
  writeFormatBit(7, 8, 8);
  for (let i = 9; i < 15; i++) writeFormatBit(14 - i, 8, i);
  for (let i = 0; i < 8; i++) writeFormatBit(8, size - 1 - i, i);
  for (let i = 8; i < 15; i++) writeFormatBit(size - 15 + i, 8, i);

  return matrix.map((row) => row.map((cell) => cell === 1));
}
