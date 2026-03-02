import React, { useState, useEffect } from 'react';
import VigenereCipher  from './components/ciphers/VigenereCipher';
import AffineCipher    from './components/ciphers/AffineCipher';
import PlayfairCipher  from './components/ciphers/PlayfairCipher';
import HillCipher      from './components/ciphers/HillCipher';
import EnigmaCipher    from './components/ciphers/EnigmaCipher';

/* ─── Folder metadata ──────────────────────────────────────── */
const FILES = [
  {
    id: 'vigenere',
    code: 'FCU-001',
    title: 'Vigenere Cipher',
    subtitle: 'Sandi Kunci Berulang',
    classification: 'RAHASIA',
    pages: 4,
    color: '#c8a050',
    tabColor: '#d4b060',
    component: <VigenereCipher />,
  },
  {
    id: 'affine',
    code: 'FCU-002',
    title: 'Affine Cipher',
    subtitle: 'Transformasi Linear',
    classification: 'RAHASIA',
    pages: 3,
    color: '#b89848',
    tabColor: '#caa858',
    component: <AffineCipher />,
  },
  {
    id: 'playfair',
    code: 'FCU-003',
    title: 'Playfair Cipher',
    subtitle: 'Sandi Bigram 5×5',
    classification: 'SANGAT RAHASIA',
    pages: 5,
    color: '#c09040',
    tabColor: '#cca050',
    component: <PlayfairCipher />,
  },
  {
    id: 'hill',
    code: 'FCU-004',
    title: 'Hill Cipher',
    subtitle: 'Aljabar Matriks',
    classification: 'SANGAT RAHASIA',
    pages: 6,
    color: '#b89050',
    tabColor: '#c8a060',
    component: <HillCipher />,
  },
  {
    id: 'enigma',
    code: 'FCU-005',
    title: 'Enigma Machine',
    subtitle: 'Sistem Rotor Mekanik',
    classification: 'TOP SECRET',
    pages: 9,
    color: '#a88040',
    tabColor: '#b89050',
    component: <EnigmaCipher />,
  },
];

/* ─── Badge color per classification ──────────────────────── */
const classColor = {
  'RAHASIA':        { border: '#5a8a20', text: '#3a6010', bg: 'rgba(90,138,32,0.08)' },
  'SANGAT RAHASIA': { border: '#8a6010', text: '#6a4808', bg: 'rgba(138,96,16,0.1)'  },
  'TOP SECRET':     { border: '#8b1a1a', text: '#6b1010', bg: 'rgba(139,26,26,0.1)'  },
};

/* ─── Folder Card in drawer ────────────────────────────────── */
function FolderCard({ file, index, isOpen, onClick }) {
  const cls = classColor[file.classification];
  return (
    <div
      onClick={onClick}
      className={`folder-item anim-fade-slide anim-delay-${index} select-none`}
      style={{
        animationDelay: `${index * 0.06}s`,
        background: isOpen
          ? `linear-gradient(160deg, #e8d090 0%, #d4bc70 60%, #c0a850 100%)`
          : `linear-gradient(160deg, ${file.color} 0%, #b08840 60%, #9a7430 100%)`,
      }}
    >
      {/* Red diagonal stripe across top */}
      <div className="folder-stripe" />

      <div className="pt-6 pb-4 px-4">
        {/* Classification badge */}
        <div className="flex items-start justify-between mb-3">
          <span
            className="font-courier text-[0.55rem] tracking-[3px] px-2 py-0.5 border uppercase"
            style={{ borderColor: cls.border, color: cls.text, background: cls.bg }}
          >
            {file.classification}
          </span>
          <span className="font-courier text-[0.55rem] text-ink-faded opacity-60">{file.code}</span>
        </div>

        {/* Title */}
        <h3
          className="font-elite text-base leading-tight text-ink-dark mb-0.5"
          style={{ textShadow: '0 1px 0 rgba(255,255,255,0.3)' }}
        >
          {file.title}
        </h3>
        <p className="font-courier text-[0.65rem] text-ink-faded opacity-70">{file.subtitle}</p>

        {/* Bottom meta */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-ink-faded/20">
          <span className="font-courier text-[0.55rem] text-ink-faded opacity-50">
            {file.pages} halaman
          </span>
          <span className={`font-courier text-[0.6rem] transition-all duration-200 ${isOpen ? 'text-ink-olive font-bold' : 'text-ink-faded opacity-60'}`}>
            {isOpen ? '▲ terbuka' : '▼ buka'}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Open document view ────────────────────────────────────── */
function OpenDocument({ file, onClose }) {
  const cls = classColor[file.classification];
  return (
    <div className="anim-page-flip mt-6">
      {/* Document header bar */}
      <div
        className="flex items-center justify-between px-5 py-3 border-b"
        style={{
          background: 'linear-gradient(180deg, #e8d090 0%, #d4b870 100%)',
          borderColor: '#b09050',
          borderTop: '4px solid #6b4820',
          boxShadow: '0 3px 12px rgba(0,0,0,0.25)',
        }}
      >
        {/* Left: file info */}
        <div className="flex items-center gap-4">
          <div>
            <div className="font-courier text-[0.55rem] tracking-[3px] text-ink-faded opacity-60 uppercase">
              {file.code} / {file.pages} hal.
            </div>
            <h2 className="font-elite text-lg text-ink-dark leading-tight">{file.title}</h2>
            <div className="font-courier text-[0.62rem] text-ink-faded opacity-70">{file.subtitle}</div>
          </div>
        </div>

        {/* Center: classification + stamp */}
        <div className="hidden md:flex flex-col items-center gap-1">
          <div
            className="stamp-top-secret anim-stamp-slam"
            style={{ borderColor: cls.border, color: cls.text }}
          >
            {file.classification}
          </div>
        </div>

        {/* Right: close */}
        <button
          onClick={onClose}
          className="flex items-center gap-2 font-courier text-xs tracking-widest uppercase
                     text-ink-faded hover:text-ink-stamp transition-colors px-3 py-2
                     border border-ink-faded/30 hover:border-ink-stamp/50"
        >
          ✕ Tutup
        </button>
      </div>

      {/* Document body */}
      <div
        className="p-6"
        style={{
          background: 'linear-gradient(180deg, #efe3a8 0%, #e8d898 100%)',
          borderLeft: '3px solid #b09050',
          borderRight: '3px solid #b09050',
          borderBottom: '3px solid #b09050',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        }}
      >
        {/* Hole-punch margin line */}
        <div
          className="absolute left-8 top-0 bottom-0 w-px pointer-events-none"
          style={{ background: 'rgba(139,26,26,0.12)', position: 'relative', marginBottom: 16 }}
        >
          <div
            className="font-courier text-[0.55rem] tracking-[4px] text-ink-faded opacity-40 mb-4 uppercase"
            style={{ letterSpacing: '0.3em' }}
          >
            ▸ Panduan Lapangan Unit Sandi — {file.code} ◂
          </div>
        </div>

        {file.component}
      </div>
    </div>
  );
}

/* ─── Main App ──────────────────────────────────────────────── */
export default function App() {
  const [openFile, setOpenFile]       = useState(null);
  const [drawerVisible, setDrawer]    = useState(true);
  const [mounted, setMounted]         = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const toggleFile = (id) => {
    if (openFile === id) { setOpenFile(null); }
    else { setOpenFile(id); }
  };

  const activeFile = FILES.find(f => f.id === openFile);

  return (
    <div className="desk-surface min-h-screen">
      {/* Desk grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.6,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8">

        {/* ════════════════════════════════════════
            DESK NAMEPLATE / HEADER
        ════════════════════════════════════════ */}
        <header className="mb-8 anim-fade-slide">
          {/* nameplate plate */}
          <div
            className="relative mx-auto max-w-lg text-center px-8 py-5"
            style={{
              background: 'linear-gradient(180deg, #c8a858 0%, #b09040 40%, #a07830 100%)',
              border: '3px solid #6b4810',
              borderBottom: '5px solid #4a3008',
              boxShadow: '0 6px 24px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.15)',
            }}
          >
            {/* outer frame lines */}
            <div
              className="absolute inset-2 border pointer-events-none"
              style={{ borderColor: 'rgba(107,72,16,0.4)' }}
            />

            <div
              className="font-courier text-[0.55rem] tracking-[5px] uppercase mb-2 opacity-60"
              style={{ color: '#3a2008' }}
            >
              Divisi Intelijen Militer — Est. 1943
            </div>

            <h1
              className="font-rye tracking-[6px] text-4xl md:text-5xl"
              style={{
                color: '#1a0e04',
                textShadow: '0 2px 0 rgba(255,255,255,0.2), 0 -1px 0 rgba(0,0,0,0.3)',
              }}
            >
              TOP SECRET
            </h1>

            <div
              className="w-40 mx-auto my-2 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, #6b4810, transparent)' }}
            />

            <p
              className="font-courier text-[0.65rem] tracking-[3px] opacity-55 uppercase"
              style={{ color: '#3a2008' }}
            >
              Unit Sandi Lapangan — Kalkulator Kriptografi
            </p>

            {/* corner ornaments */}
            {['top-left','top-right','bottom-left','bottom-right'].map((pos,i) => (
              <span
                key={pos}
                className="absolute font-courier text-xs opacity-40"
                style={{
                  color: '#6b4810',
                  top:    pos.includes('top')    ? 6  : 'auto',
                  bottom: pos.includes('bottom') ? 6  : 'auto',
                  left:   pos.includes('left')   ? 8  : 'auto',
                  right:  pos.includes('right')  ? 8  : 'auto',
                }}
              >
                ✦
              </span>
            ))}
          </div>
        </header>

        {/* ════════════════════════════════════════
            DRAWER CONTAINER
        ════════════════════════════════════════ */}
        <div className="anim-drawer-open" style={{ animationDelay: '0.15s' }}>
          {/* Drawer pull handle */}
          <div
            className="flex items-center justify-between px-5 py-3 cursor-pointer select-none"
            style={{
              background: 'linear-gradient(180deg, #5a3818 0%, #3d2510 100%)',
              border: '2px solid #4a2e12',
              borderBottom: drawerVisible ? 'none' : '2px solid #4a2e12',
              boxShadow: '0 -3px 10px rgba(0,0,0,0.4)',
            }}
            onClick={() => setDrawer(v => !v)}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-16 h-1.5 rounded-sm"
                style={{ background: 'linear-gradient(90deg, #8a6030, #c8a858, #8a6030)', boxShadow: '0 1px 4px rgba(0,0,0,0.4)' }}
              />
              <span
                className="font-courier text-[0.6rem] tracking-[4px] uppercase"
                style={{ color: '#a08040' }}
              >
                Laci Arsip Rahasia
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-courier text-[0.55rem] tracking-[2px] opacity-50" style={{ color: '#a08040' }}>
                {FILES.length} berkas tersimpan
              </span>
              <span className="font-courier text-sm" style={{ color: '#a08040', transition: 'transform 0.3s', display: 'inline-block', transform: drawerVisible ? 'rotate(0deg)' : 'rotate(180deg)' }}>
                ▼
              </span>
            </div>
          </div>

          {/* Drawer body */}
          {drawerVisible && (
            <div
              className="drawer-box px-5 pt-5 pb-3"
            >
              {/* Inside drawer label */}
              <div
                className="font-courier text-[0.55rem] tracking-[4px] uppercase opacity-40 mb-4 text-center"
                style={{ color: '#c8a858', borderBottom: '1px solid rgba(200,168,88,0.1)', paddingBottom: 12 }}
              >
                ◈ Pilih berkas untuk dibuka ◈
              </div>

              {/* Folder grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pb-2">
                {FILES.map((file, i) => (
                  <FolderCard
                    key={file.id}
                    file={file}
                    index={i}
                    isOpen={openFile === file.id}
                    onClick={() => toggleFile(file.id)}
                  />
                ))}
              </div>

              {/* Drawer bottom strip */}
              <div
                className="mt-4 py-2 text-center font-courier text-[0.5rem] tracking-[4px] uppercase opacity-25"
                style={{ color: '#c8a858', borderTop: '1px solid rgba(200,168,88,0.1)' }}
              >
                Divisi Intelijen Militer — Dokumen Terlindungi
              </div>
            </div>
          )}
        </div>

        {/* ════════════════════════════════════════
            OPEN DOCUMENT
        ════════════════════════════════════════ */}
        {activeFile && <OpenDocument key={activeFile.id} file={activeFile} onClose={() => setOpenFile(null)} />}

        {/* Placeholder if nothing open */}
        {!activeFile && (
          <div
            className="mt-6 text-center py-12 anim-fade-slide"
            style={{ animationDelay: '0.3s' }}
          >
            <div
              className="inline-block font-courier text-[0.65rem] tracking-[4px] uppercase opacity-30"
              style={{ color: '#c8a858' }}
            >
              — Pilih berkas dari laci untuk mulai —
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            FOOTER
        ════════════════════════════════════════ */}
        <footer className="mt-10 pt-4 text-center space-y-1"
          style={{ borderTop: '1px solid rgba(107,72,16,0.2)' }}>
        
          <p className="font-courier text-[0.5rem] tracking-[2px] opacity-15" style={{ color: '#c8a858' }}>
            Dilarang disebarluaskan tanpa izin komando tertinggi
          </p>
        </footer>

      </div>
    </div>
  );
}
