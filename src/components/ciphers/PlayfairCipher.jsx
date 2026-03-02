import React, { useState } from 'react';
import Card from '../ui/Card';
import ResultBox from '../ui/ResultBox';
import ErrorMsg from '../ui/ErrorMsg';
import CipherInfo from '../ui/CipherInfo';
import { playfair } from '../../utils/playfair';

function MatrixDisplay({ matrix }) {
  if (!matrix || !matrix.length)
    return <span className="font-courier text-xs italic opacity-40">[ matriks akan muncul setelah proses ]</span>;
  return (
    <div className="inline-block border border-paper-dark/40 p-2 bg-paper-white/50">
      {Array.from({length:5},(_,r) => (
        <div key={r} className="flex">
          {matrix.slice(r*5,r*5+5).map((ch,c) => (
            <div key={c} className="matrix-cell">{ch}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function PlayfairCipher() {
  const [text, setText]     = useState('');
  const [key, setKey]       = useState('');
  const [result, setResult] = useState('');
  const [matrix, setMatrix] = useState([]);
  const [error, setError]   = useState('');

  const process = (mode) => {
    setError('');
    if (!text.trim()) return setError('Isi kolom pesan terlebih dahulu.');
    const out = playfair(text, key, mode);
    if (out.error) return setError(out.error);
    setResult(out.result); setMatrix(out.matrix);
  };
  const clear = () => { setText(''); setKey(''); setResult(''); setMatrix([]); setError(''); };

  return (
    <div>
      <CipherInfo>
        <strong>Playfair Cipher</strong> — Enkripsi bigram dengan matriks 5×5. Huruf I dan J digabung.
        Aturan: (1) Baris sama → geser kanan/kiri, (2) Kolom sama → geser bawah/atas,
        (3) Kotak → tukar kolom. Huruf ganda disisipkan X.
      </CipherInfo>
      <div className="grid grid-cols-1 gap-5">
        <Card title="Pesan Masuk">
          <div className="space-y-4">
            <div>
              <label className="field-label">Isi Pesan</label>
              <textarea className="paper-input" rows="4" placeholder="Tulis pesan rahasia di sini..."
                value={text} onChange={e => setText(e.target.value)} />
            </div>
            <div>
              <label className="field-label">Kata Kunci (I = J)</label>
              <input className="paper-input" placeholder="Contoh: MONARCHY"
                value={key} onChange={e => setKey(e.target.value.toUpperCase().replace(/[^A-Z]/g,''))} />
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
          <div className="space-y-5">
            <ResultBox label="Hasil Sandi" value={result} />
            <div>
              <div className="section-title"><span>Matriks Kunci 5×5</span></div>
              <MatrixDisplay matrix={matrix} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
