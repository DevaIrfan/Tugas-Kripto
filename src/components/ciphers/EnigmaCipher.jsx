import React, { useState } from 'react';
import Card from '../ui/Card';
import ResultBox from '../ui/ResultBox';
import ErrorMsg from '../ui/ErrorMsg';
import CipherInfo from '../ui/CipherInfo';
import { enigma, ROTORS } from '../../utils/enigma';

const POSITIONS = Array.from({length:26},(_,i)=>String.fromCharCode(65+i));
const mk = (setter, field) => (val) => setter(prev=>({...prev,[field]:val}));

function RotorConfig({ label, rotorId, setRotorId, pos, setPos, ringSetting, setRingSetting }) {
  return (
    <div className="rotor-block space-y-2">
      <p className="field-label border-b border-paper-line pb-1" style={{opacity:0.8}}>{label}</p>
      <div>
        <label className="field-label" style={{fontSize:'0.55rem'}}>Rotor</label>
        <select className="paper-input text-sm" value={rotorId} onChange={e=>setRotorId(parseInt(e.target.value))}>
          {ROTORS.map(r=><option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="field-label" style={{fontSize:'0.55rem'}}>Posisi Awal</label>
          <select className="paper-input text-sm" value={pos} onChange={e=>setPos(parseInt(e.target.value))}>
            {POSITIONS.map((ch,i)=><option key={i} value={i}>{ch}</option>)}
          </select>
        </div>
        <div>
          <label className="field-label" style={{fontSize:'0.55rem'}}>Ring (1–26)</label>
          <input type="number" min="1" max="26" className="paper-input text-sm"
            value={ringSetting} onChange={e=>setRingSetting(Math.min(26,Math.max(1,parseInt(e.target.value)||1)))} />
        </div>
      </div>
    </div>
  );
}

export default function EnigmaCipher() {
  const [r0, setR0] = useState({id:0,pos:0,ring:1});
  const [r1, setR1] = useState({id:1,pos:0,ring:1});
  const [r2, setR2] = useState({id:2,pos:0,ring:1});
  const [reflector, setReflector] = useState('B');
  const [plugboard, setPlugboard] = useState('');
  const [text, setText]           = useState('');
  const [result, setResult]       = useState('');
  const [status, setStatus]       = useState('');
  const [error, setError]         = useState('');

  const process = () => {
    setError('');
    if (!text.trim()) return setError('Isi kolom pesan terlebih dahulu.');
    const out = enigma(text, [
      {rotorId:r0.id,pos:r0.pos,ringSetting:r0.ring},
      {rotorId:r1.id,pos:r1.pos,ringSetting:r1.ring},
      {rotorId:r2.id,pos:r2.pos,ringSetting:r2.ring},
    ], reflector, plugboard);
    if (out.error) return setError(out.error);
    setResult(out.result);
    const [a,b,c] = out.finalPositions;
    setStatus(`Kiri: ${a}  |  Tengah: ${b}  |  Kanan: ${c}`);
  };
  const clear = () => { setText(''); setResult(''); setStatus(''); setError(''); };

  return (
    <div>
      <CipherInfo>
        <strong>Mesin Enigma</strong> —  mesin penyandi yang dikembangkan dan digunakan pada awal hingga pertengahan abad ke-20 untuk melindungi komunikasi komersial.
      </CipherInfo>
      <div className="grid grid-cols-1 gap-5">
        <Card title="Konfigurasi Mesin Enigma">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <RotorConfig label="Rotor Kiri"   rotorId={r0.id} setRotorId={mk(setR0,'id')} pos={r0.pos} setPos={mk(setR0,'pos')} ringSetting={r0.ring} setRingSetting={mk(setR0,'ring')} />
              <RotorConfig label="Rotor Tengah" rotorId={r1.id} setRotorId={mk(setR1,'id')} pos={r1.pos} setPos={mk(setR1,'pos')} ringSetting={r1.ring} setRingSetting={mk(setR1,'ring')} />
              <RotorConfig label="Rotor Kanan"  rotorId={r2.id} setRotorId={mk(setR2,'id')} pos={r2.pos} setPos={mk(setR2,'pos')} ringSetting={r2.ring} setRingSetting={mk(setR2,'ring')} />
            </div>
            <div>
              <label className="field-label">Reflektor</label>
              <select className="paper-input" value={reflector} onChange={e=>setReflector(e.target.value)}>
                <option value="B">UKW-B (Reflektor B)</option>
                <option value="C">UKW-C (Reflektor C)</option>
              </select>
            </div>
            <div>
              <label className="field-label">Plugboard — pasangan huruf (contoh: AB CD EF)</label>
              <input className="paper-input tracking-widest" placeholder="AB CD EF GH..."
                value={plugboard} onChange={e=>setPlugboard(e.target.value.toUpperCase())} />
            </div>
            <div>
              <label className="field-label">Isi Pesan</label>
              <textarea className="paper-input" rows="3" placeholder="Tulis pesan rahasia di sini..."
                value={text} onChange={e=>setText(e.target.value)} />
            </div>
            <div className="paper-divider" />
            <div className="flex gap-2">
              <button className="mil-btn btn-neutral" onClick={process}>▲▼ Enkripsi / Dekripsi</button>
              <button className="mil-btn btn-clr" onClick={clear}>✕</button>
            </div>
            <ErrorMsg message={error} />
          </div>
        </Card>
        <Card title="Pesan Keluar">
          <div className="space-y-4">
            <div className="intel-box text-xs">
              ℹ Enigma bersifat simetris — gunakan konfigurasi identik untuk mendekripsi.
            </div>
            <ResultBox label="Hasil Sandi" value={result} />
            <ResultBox label="Posisi Rotor Akhir" value={status} dimColor />
          </div>
        </Card>
      </div>
    </div>
  );
}
