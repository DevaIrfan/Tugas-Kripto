import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import ResultBox from '../ui/ResultBox';
import ErrorMsg from '../ui/ErrorMsg';
import CipherInfo from '../ui/CipherInfo';
import { hill, DEFAULT_MATRIX } from '../../utils/hill';

export default function HillCipher() {
  const [text, setText]     = useState('');
  const [size, setSize]     = useState(2);
  const [matrix, setMatrix] = useState(DEFAULT_MATRIX[2]);
  const [result, setResult] = useState('');
  const [detInfo, setDI]    = useState('');
  const [error, setError]   = useState('');

  useEffect(() => { setMatrix(DEFAULT_MATRIX[size]); setResult(''); setDI(''); setError(''); }, [size]);

  const updateCell = (r,c,val) => {
    const m = matrix.map(row=>[...row]); m[r][c]=parseInt(val)||0; setMatrix(m);
  };

  const process = (mode) => {
    setError('');
    if (!text.trim()) return setError('Isi kolom pesan terlebih dahulu.');
    const out = hill(text, matrix, mode);
    if (out.det !== null)
      setDI(`det(K) = ${out.det} ≡ ${out.detMod} (mod 26)  |  gcd = ${out.gcdVal}  |  a⁻¹ = ${out.detInv!==-1?out.detInv:'TIDAK ADA'}`);
    if (out.error) return setError(out.error);
    setResult(out.result);
  };
  const clear = () => { setText(''); setResult(''); setDI(''); setError(''); };

  return (
    <div>
      <CipherInfo>
        <strong>Hill Cipher</strong> — Enkripsi aljabar linear. Blok n karakter dikalikan matriks n×n mod 26.
        Enkripsi: <code>C = K × P (mod 26)</code>. Dekripsi: <code>P = K⁻¹ × C (mod 26)</code>.
        Matriks harus invertible mod 26 (det harus relatif prima dengan 26).
      </CipherInfo>
      <div className="grid grid-cols-1 gap-5">
        <Card title="Pesan & Matriks Kunci">
          <div className="space-y-4">
            <div>
              <label className="field-label">Isi Pesan (alfabet)</label>
              <textarea className="paper-input" rows="4" placeholder="Tulis pesan rahasia di sini..."
                value={text} onChange={e => setText(e.target.value)} />
            </div>
            <div>
              <label className="field-label">Ukuran Matriks</label>
              <select className="paper-input" value={size} onChange={e=>setSize(parseInt(e.target.value))}>
                <option value={2}>Matriks 2 × 2</option>
                <option value={3}>Matriks 3 × 3</option>
              </select>
            </div>
            <div>
              <label className="field-label">Nilai Matriks Kunci (0–25)</label>
              <div className="space-y-1.5">
                {matrix.map((row,r)=>(
                  <div key={r} className="flex gap-2">
                    {row.map((val,c)=>(
                      <input key={c} type="number" min="0" max="25"
                        className="paper-input text-center flex-1 min-w-0 font-bold"
                        value={val} onChange={e=>updateCell(r,c,e.target.value)} />
                    ))}
                  </div>
                ))}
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
            <ResultBox label="Analisis Determinan" value={detInfo} dimColor />
          </div>
        </Card>
      </div>
    </div>
  );
}
