import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import ResultBox from '../ui/ResultBox';
import ErrorMsg from '../ui/ErrorMsg';
import CipherInfo from '../ui/CipherInfo';
import { affine, gcd, modInverse } from '../../utils/affine';
import { mod } from '../../utils/cipherUtils';

export default function AffineCipher() {
  const [text, setText]     = useState('');
  const [a, setA]           = useState(7);
  const [b, setB]           = useState(10);
  const [result, setResult] = useState('');
  const [info, setInfo]     = useState({ valid: true, g: 1, inv: 9 });
  const [error, setError]   = useState('');

  useEffect(() => {
    const aMod = mod(a, 26);
    setInfo({ valid: gcd(aMod,26)===1, g: gcd(aMod,26), inv: modInverse(aMod,26) });
  }, [a]);

  const process = (mode) => {
    setError('');
    if (!text.trim()) return setError('Isi kolom pesan terlebih dahulu.');
    const out = affine(text, a, b, mode);
    if (out.error) return setError(out.error);
    setResult(out.result);
  };
  const clear = () => { setText(''); setResult(''); setError(''); };

  return (
    <div>
      <CipherInfo>
        <strong>Affine Cipher</strong> — Enkripsi: <code>E(x) = (a·x + b) mod 26</code>.
        Dekripsi: <code>D(y) = a⁻¹·(y − b) mod 26</code>.
        Nilai <strong>a</strong> wajib relatif prima dengan 26. Nilai sah: 1,3,5,7,9,11,15,17,19,21,23,25.
      </CipherInfo>
      <div className="grid grid-cols-1 gap-5">
        <Card title="Pesan Masuk">
          <div className="space-y-4">
            <div>
              <label className="field-label">Isi Pesan</label>
              <textarea className="paper-input" rows="4" placeholder="Tulis pesan rahasia di sini..."
                value={text} onChange={e => setText(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="field-label">Kunci A</label>
                <input type="number" min="1" max="25" className="paper-input"
                  value={a} onChange={e => setA(parseInt(e.target.value)||1)} />
                <p className={`font-courier text-xs mt-1 ${info.valid ? 'text-ink-olive' : 'text-ink-stamp'}`}>
                  {info.valid ? `✓ Valid | a⁻¹=${info.inv}` : `✗ gcd=${info.g} tidak sah`}
                </p>
              </div>
              <div>
                <label className="field-label">Kunci B (0–25)</label>
                <input type="number" min="0" max="25" className="paper-input"
                  value={b} onChange={e => setB(parseInt(e.target.value)||0)} />
              </div>
            </div>
            <div className="paper-divider" />
            <div className="flex gap-2">
              <button className="mil-btn btn-enc" onClick={() => process('encrypt')}>▲ Enkripsi</button>
              <button className="mil-btn btn-dec" onClick={() => process('decrypt')}>▼ Dekripsi</button>
              <button className="mil-btn btn-clr" onClick={clear}>✕</button>
            </div>
            <ErrorMsg message={error} />
          </div>
        </Card>
        <Card title="Pesan Keluar">
          <div className="space-y-4">
            <ResultBox label="Hasil Sandi" value={result} />
            <ResultBox label="Inverse Modular" dimColor
              value={info.valid ? `a⁻¹ = ${info.inv}  ←  ${a} × ${info.inv} ≡ 1 (mod 26)` : 'Inverse tidak ada'} />
          </div>
        </Card>
      </div>
    </div>
  );
}
