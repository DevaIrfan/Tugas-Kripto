import React from 'react';

export default function Card({ title, children, className = '' }) {
  return (
    <div className={`document-paper punch-holes p-5 ${className}`}>
      {title && (
        <div className="section-title">
          <span>{title}</span>
        </div>
      )}
      {children}
    </div>
  );
}
