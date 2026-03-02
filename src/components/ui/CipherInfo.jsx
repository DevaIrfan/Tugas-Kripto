import React from 'react';
export default function CipherInfo({ children }) {
  return (
    <div className="intel-box mb-5">
      <span className="field-label block mb-1">◈ Catatan Intelijen</span>
      {children}
    </div>
  );
}
