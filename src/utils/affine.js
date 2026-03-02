import { mod, gcd, modInverse, isAlpha } from './cipherUtils';

/**
 * Affine Cipher
 * Encrypt: E(x) = (a*x + b) mod 26
 * Decrypt: D(y) = a_inv * (y - b) mod 26
 */
export function affine(text, a, b, mode) {
  const aMod = mod(a, 26);
  if (gcd(aMod, 26) !== 1) {
    return { result: '', aInverse: null, error: `a=${a} tidak valid. gcd(${aMod}, 26) ≠ 1.` };
  }

  const aInv   = modInverse(aMod, 26);
  let   result = '';

  for (const ch of text) {
    if (isAlpha(ch)) {
      const p   = ch.toUpperCase().charCodeAt(0) - 65;
      const enc = mode === 'encrypt'
        ? mod(a * p + b, 26)
        : mod(aInv * (p - b), 26);
      const res = String.fromCharCode(enc + 65);
      result   += ch === ch.toUpperCase() ? res : res.toLowerCase();
    } else {
      result += ch;
    }
  }

  return { result, aInverse: aInv, error: null };
}

export { gcd, modInverse };
