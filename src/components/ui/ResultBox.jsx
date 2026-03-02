import React, { useState } from 'react';

export default function ResultBox({ label, value, dimColor = false }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    if (value && value !== '—') {
      navigator.clipboard.writeText(value).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      });
    }
  };
  return (
    <div>
      {label && (
        <div className="flex items-center justify-between mb-1">
          <span className="field-label" style={{marginBottom:0}}>▸ {label}</span>
          {value && value !== '—' && (
            <button className="copy-btn" onClick={handleCopy}>
              {copied ? '✓ Disalin' : 'Salin'}
            </button>
          )}
        </div>
      )}
      <div className={`result-tape ${dimColor ? 'dim-tape' : ''}`}>
        {value || <span className="italic opacity-30 text-sm">[ menunggu pesan... ]</span>}
      </div>
    </div>
  );
}
