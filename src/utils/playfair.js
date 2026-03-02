/**
 * Playfair Cipher — 26-letter alphabet, I/J merged
 */

function buildMatrix(key) {
  const cleaned = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  const seen    = new Set();
  const matrix  = [];
  for (const ch of cleaned + 'ABCDEFGHIKLMNOPQRSTUVWXYZ') {
    if (!seen.has(ch)) { seen.add(ch); matrix.push(ch); }
  }
  return matrix;
}

function pos(matrix, ch) {
  const i = matrix.indexOf(ch);
  return [Math.floor(i / 5), i % 5];
}

function prepareText(text) {
  const clean = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  let prepared = '';
  let i = 0;
  while (i < clean.length) {
    prepared += clean[i];
    if (i + 1 < clean.length) {
      if (clean[i] === clean[i + 1]) prepared += 'X';
      else { prepared += clean[i + 1]; i++; }
    }
    i++;
  }
  if (prepared.length % 2 !== 0) prepared += 'X';
  return prepared;
}

export function playfair(text, key, mode) {
  if (!key.trim()) return { result: '', matrix: [], error: 'Kunci tidak boleh kosong.' };

  const matrix   = buildMatrix(key);
  const prepared = mode === 'encrypt'
    ? prepareText(text)
    : text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');

  let result = '';
  const shift = mode === 'encrypt' ? 1 : 4; // +1 or -1 (mod 5 with +4)

  for (let i = 0; i < prepared.length; i += 2) {
    const a = prepared[i];
    const b = prepared[i + 1] || 'X';
    const [ra, ca] = pos(matrix, a);
    const [rb, cb] = pos(matrix, b);

    if (ra === rb) {
      result += matrix[ra * 5 + (ca + shift) % 5];
      result += matrix[rb * 5 + (cb + shift) % 5];
    } else if (ca === cb) {
      result += matrix[((ra + shift) % 5) * 5 + ca];
      result += matrix[((rb + shift) % 5) * 5 + cb];
    } else {
      result += matrix[ra * 5 + cb];
      result += matrix[rb * 5 + ca];
    }
  }

  return { result, matrix, error: null };
}
