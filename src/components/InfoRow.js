import React from 'react';

function InfoRow({ label, children }) {
  return (
    <div className="info">
      <strong>{label}:</strong> {children}
    </div>
  );
}

export default InfoRow;
