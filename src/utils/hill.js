import { mod, gcd, modInverse } from './cipherUtils';

// ─── Matrix helpers ────────────────────────────────────────────────────────────

function matVecMul(A, v) {
  return A.map(row => mod(row.reduce((s, a, j) => s + a * v[j], 0), 26));
}

function det2(m) {
  return m[0][0] * m[1][1] - m[0][1] * m[1][0];
}

function det3(m) {
  return (
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
  );
}

function inverse2(m) {
  const d    = det2(m);
  const dMod = mod(d, 26);
  const dInv = modInverse(dMod, 26);
  if (dInv === -1) return null;
  return [
    [mod(dInv * m[1][1],  26), mod(-dInv * m[0][1], 26)],
    [mod(-dInv * m[1][0], 26), mod(dInv * m[0][0],  26)],
  ];
}

function inverse3(m) {
  const d    = det3(m);
  const dMod = mod(d, 26);
  const dInv = modInverse(dMod, 26);
  if (dInv === -1) return null;

  const adj = [
    [
      mod(m[1][1]*m[2][2] - m[1][2]*m[2][1], 26),
      mod(-(m[0][1]*m[2][2] - m[0][2]*m[2][1]), 26),
      mod(m[0][1]*m[1][2] - m[0][2]*m[1][1], 26),
    ],
    [
      mod(-(m[1][0]*m[2][2] - m[1][2]*m[2][0]), 26),
      mod(m[0][0]*m[2][2] - m[0][2]*m[2][0], 26),
      mod(-(m[0][0]*m[1][2] - m[0][2]*m[1][0]), 26),
    ],
    [
      mod(m[1][0]*m[2][1] - m[1][1]*m[2][0], 26),
      mod(-(m[0][0]*m[2][1] - m[0][1]*m[2][0]), 26),
      mod(m[0][0]*m[1][1] - m[0][1]*m[1][0], 26),
    ],
  ];

  return adj.map(row => row.map(v => mod(dInv * v, 26)));
}

// ─── Public API ────────────────────────────────────────────────────────────────

export function hill(text, keyMatrix, mode) {
  const size = keyMatrix.length;
  const clean = text.toUpperCase().replace(/[^A-Z]/g, '');

  if (!clean) return { result: '', det: null, detMod: null, detInv: null, error: 'Teks kosong.' };

  const detRaw  = size === 2 ? det2(keyMatrix) : det3(keyMatrix);
  const detMod  = mod(detRaw, 26);
  const detInv  = modInverse(detMod, 26);
  const g       = gcd(detMod, 26);

  let workMatrix = keyMatrix;

  if (mode === 'decrypt') {
    const inv = size === 2 ? inverse2(keyMatrix) : inverse3(keyMatrix);
    if (!inv) {
      return {
        result: '', det: detRaw, detMod, detInv: -1, gcdVal: g,
        error: `Matriks tidak invertible mod 26 (det mod 26 = ${detMod}, gcd = ${g}).`,
      };
    }
    workMatrix = inv;
  }

  // Pad
  let padded = clean;
  while (padded.length % size !== 0) padded += 'X';

  let result = '';
  for (let i = 0; i < padded.length; i += size) {
    const block = Array.from(padded.slice(i, i + size)).map(c => c.charCodeAt(0) - 65);
    const enc   = matVecMul(workMatrix, block);
    result     += enc.map(v => String.fromCharCode(v + 65)).join('');
  }

  return { result, det: detRaw, detMod, detInv, gcdVal: g, error: null };
}

export const DEFAULT_MATRIX = {
  2: [[3, 3], [2, 5]],
  3: [[6, 24, 1], [13, 16, 10], [20, 17, 15]],
};
