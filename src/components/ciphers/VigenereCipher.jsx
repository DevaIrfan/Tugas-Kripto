import React, { useState } from 'react';
import Card from '../ui/Card';
import ResultBox from '../ui/ResultBox';
import ErrorMsg from '../ui/ErrorMsg';
import CipherInfo from '../ui/CipherInfo';
import { vigenere } from '../../utils/vigenere';

export default function VigenereCipher() {
  const [text, setText]     = useState('');
  const [key, setKey]       = useState('');
  const [result, setResult] = useState('');
  const [keyStream, setKS]  = useState('');
  const [error, setError]   = useState('');

  const process = (mode) => {
    setError('');
    if (!text.trim()) return setError('Isi kolom pesan terlebih dahulu.');
    const out = vigenere(text, key, mode);
    if (out.error) return setError(out.error);
    setResult(out.result);
    setKS(out.keyStream.substring(0, 80) + (out.keyStream.length > 80 ? '…' : ''));
  };
  const clear = () => { setText(''); setKey(''); setResult(''); setKS(''); setError(''); };

  return (
    <div>
      <CipherInfo>
        <strong>Vigenere Cipher</strong> — Setiap huruf pesan digeser sejumlah nilai huruf kunci (A=0, Z=25).
        Kunci diulang sepanjang pesan. Enkripsi: <code>C = (P + K) mod 26</code>.
        Karakter non-alfabet tidak diubah.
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
              <label className="field-label">Kata Kunci</label>
              <input className="paper-input" placeholder="Contoh: ENIGMA"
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
          <div className="space-y-4">
            <ResultBox label="Hasil Sandi" value={result} />
            <ResultBox label="Aliran Kunci (preview)" value={keyStream} dimColor />
          </div>
        </Card>
      </div>
    </div>
  );
}
