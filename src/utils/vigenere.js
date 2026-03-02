import { mod, isAlpha } from './cipherUtils';

/**
 * Vigenere Cipher — standard 26-letter alphabet
 * @param {string} text   - plaintext or ciphertext
 * @param {string} key    - keyword (alpha only)
 * @param {'encrypt'|'decrypt'} mode
 * @returns {{ result: string, keyStream: string, error: string|null }}
 */
export function vigenere(text, key, mode) {
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!cleanKey) return { result: '', keyStream: '', error: 'Kunci tidak boleh kosong.' };

  let result   = '';
  let keyStream = '';
  let ki       = 0;

  for (const ch of text) {
    if (isAlpha(ch)) {
      const upper = ch.toUpperCase();
      const p     = upper.charCodeAt(0) - 65;
      const k     = cleanKey[ki % cleanKey.length].charCodeAt(0) - 65;
      keyStream  += cleanKey[ki % cleanKey.length];
      const enc   = mode === 'encrypt' ? mod(p + k, 26) : mod(p - k, 26);
      const res   = String.fromCharCode(enc + 65);
      result     += ch === upper ? res : res.toLowerCase();
      ki++;
    } else {
      result += ch;
    }
  }

  return { result, keyStream, error: null };
}
