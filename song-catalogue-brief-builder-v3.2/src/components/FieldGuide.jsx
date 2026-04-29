import React from 'react';
import { RHYME_GUIDE, IMAGERY_DENSITY_GUIDE, HOOK_STYLE_GUIDE } from '../data/craftEngine';

export function FieldGuidePanel({ fieldKey, selected }) {
  const guides = { rhyme: RHYME_GUIDE, imageryDensity: IMAGERY_DENSITY_GUIDE, hookStyle: HOOK_STYLE_GUIDE };
  const guide = guides[fieldKey];
  if (!guide || !selected) return null;
  const data = guide[selected];
  if (!data) return null;
  return (
    <div style={{ background: '#faf9f6', borderRadius: '8px', padding: '10px 12px', marginTop: '8px', border: '1px solid #e8e5de' }}>
      <div style={{ fontSize: '12px', color: '#5c5a54', lineHeight: 1.6 }}>
        <p style={{ margin: '0 0 4px' }}>{data.description}</p>
        <p style={{ margin: '0 0 4px' }}><span style={{ color: '#1a6b4f', fontWeight: 500 }}>Best for:</span> {data.bestFor}</p>
        {data.risk && <p style={{ margin: 0, color: '#a07030', fontSize: '11px' }}>⚠ {data.risk}</p>}
      </div>
    </div>
  );
}
