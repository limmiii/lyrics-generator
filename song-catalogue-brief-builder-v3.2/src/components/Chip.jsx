import React from 'react';

export default function Chip({ label, active, recommended, onClick }) {
  const isRec = recommended && !active;
  return (
    <button onClick={onClick} style={{
      padding: '7px 16px', borderRadius: '100px',
      border: active ? '1.5px solid #1a6b4f' : isRec ? '1.5px dashed #8bb5a2' : '1px solid #d4d0c8',
      background: active ? '#e8f5ef' : isRec ? '#f0f9f4' : '#faf9f6',
      color: active ? '#1a6b4f' : isRec ? '#3d8b6b' : '#5c5a54',
      fontSize: '13px', fontWeight: active ? 600 : isRec ? 500 : 400,
      cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
      letterSpacing: '0.01em', whiteSpace: 'nowrap', position: 'relative',
    }}>
      {isRec && <span style={{ position: 'absolute', top: '-7px', right: '-4px', fontSize: '9px', background: '#1a6b4f', color: '#fff', padding: '1px 5px', borderRadius: '100px', fontWeight: 600 }}>rec</span>}
      {label}
    </button>
  );
}
