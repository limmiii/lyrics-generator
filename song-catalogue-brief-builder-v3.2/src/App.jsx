import React, { useState, useRef, useCallback } from 'react';
import { CATEGORIES, UNIVERSAL_FALLBACK } from './data/craftEngine';
import { CRAFT_FIELDS, MUSIC_FIELDS, LANGUAGE_OPTIONS, STRUCTURE_OPTIONS, DURATION_OPTIONS } from './data/fieldConfig';
import { generateBriefText, generateLyricPrompt, generateChatGPTPrompt, generateGeminiPrompt, generateSunoPrompt, generateUdioPrompt } from './data/briefGenerator';
import Chip from './components/Chip';
import { FieldGuidePanel } from './components/FieldGuide';
import OutputPanel from './components/OutputPanel';

const ALL_CATS = [...CATEGORIES, UNIVERSAL_FALLBACK];
const inputStyle = { width: '100%', padding: '9px 14px', border: '1px solid #e8e5de', borderRadius: '8px', fontSize: '13px', fontFamily: "'DM Sans', sans-serif", background: '#faf9f6', color: '#2c2b28', transition: 'border-color 0.15s' };

export default function App() {
  const [selectedCat, setSelectedCat] = useState(null);
  const [selectedSlotIdx, setSelectedSlotIdx] = useState(null);
  const [values, setValues] = useState({});
  const [generated, setGenerated] = useState(null);
  const outputRef = useRef(null);
  const formRef = useRef(null);

  const cat = selectedCat ? ALL_CATS.find(c => c.id === selectedCat) : null;
  const slot = cat && selectedSlotIdx !== null ? cat.slotBreakdown[selectedSlotIdx] : null;
  const defaults = cat?.craftDefaults || {};

  const selectCategory = (id) => {
    setSelectedCat(id);
    setSelectedSlotIdx(null);
    setValues({});
    setGenerated(null);
  };

  const selectSlot = (idx) => {
    setSelectedSlotIdx(idx);
    // Apply smart defaults from category
    const c = ALL_CATS.find(ct => ct.id === selectedCat);
    if (c?.craftDefaults) {
      setValues(prev => {
        const updated = { ...prev };
        Object.entries(c.craftDefaults).forEach(([k, v]) => {
          if (!updated[k]) updated[k] = v;
        });
        return updated;
      });
    }
    setGenerated(null);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  };

  const setChip = useCallback((key, val, multi) => {
    setValues(prev => {
      if (multi) {
        const arr = prev[key] || [];
        return { ...prev, [key]: arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val] };
      }
      return { ...prev, [key]: prev[key] === val ? null : val };
    });
  }, []);

  const setText = useCallback((key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  }, []);

  const handleGenerate = () => {
    const briefText = generateBriefText(values, cat, slot);
    const lyricPrompt = generateLyricPrompt(briefText, cat, slot);
    const chatgptPrompt = generateChatGPTPrompt(briefText, cat, slot, values);
    const geminiPrompt = generateGeminiPrompt(briefText, cat, slot, values);
    const sunoPrompt = generateSunoPrompt(values, cat, slot);
    const udioPrompt = generateUdioPrompt(values, cat, slot);
    setGenerated({ briefText, lyricPrompt, chatgptPrompt, geminiPrompt, sunoPrompt, udioPrompt });
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  };

  const totalSlots = ALL_CATS.reduce((s, c) => s + c.slots, 0);

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '24px 16px 64px' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1a6b4f 0%, #2d8f6f 50%, #1a5c43 100%)', borderRadius: '16px', padding: '32px 28px', marginBottom: '28px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-40px', right: '-20px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', marginBottom: '8px' }}>JioAIPhotos — Song-based Memories — Phase 1</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '28px', fontWeight: 700, color: '#fff', margin: '0 0 8px', lineHeight: 1.2 }}>Song catalogue brief builder</h1>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', margin: 0, maxWidth: '540px', lineHeight: 1.5 }}>
            {totalSlots} songs across {ALL_CATS.length} scene-driven categories. Each category maps to CV signals our image engine can reliably detect. Pick a category, pick a slot, craft the brief.
          </p>
        </div>
      </div>

      {/* ===== STEP 1: CATEGORY SELECTOR ===== */}
      <div style={{ marginBottom: '8px' }}>
        <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: '#8a8780', textTransform: 'uppercase', marginBottom: '12px' }}>Step 1 — Select category</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          {ALL_CATS.map(c => (
            <button key={c.id} onClick={() => selectCategory(c.id)} style={{
              padding: '16px', borderRadius: '12px', textAlign: 'left', cursor: 'pointer',
              border: selectedCat === c.id ? `2px solid ${c.color}` : '1px solid #e8e5de',
              background: selectedCat === c.id ? c.colorLight : '#fff',
              transition: 'all 0.2s',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '20px' }}>{c.icon}</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: c.color, background: c.colorLight, padding: '2px 8px', borderRadius: '100px' }}>{c.slots} songs</span>
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#2c2b28', marginBottom: '2px' }}>{c.name}</div>
              <div style={{ fontSize: '11px', color: '#8a8780' }}>Gallery share: {c.galleryShare}</div>
              <div style={{ fontSize: '11px', color: '#8a8780' }}>CV confidence: {c.confidence}</div>
            </button>
          ))}
        </div>
      </div>

      {/* ===== CATEGORY DETAIL ===== */}
      {cat && (
        <div style={{ margin: '24px 0', padding: '20px', background: cat.colorLight, border: `1px solid ${cat.color}30`, borderRadius: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ fontSize: '24px' }}>{cat.icon}</span>
            <div>
              <div style={{ fontSize: '16px', fontWeight: 600, color: '#2c2b28' }}>{cat.name}</div>
              <div style={{ fontSize: '12px', color: '#5c5a54' }}>{cat.slots} slots — {cat.galleryShare} of typical gallery</div>
            </div>
          </div>

          {/* CV signals */}
          <div style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: cat.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Visual signals our engine detects</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {cat.cvSignals.map((s, i) => (
                <span key={i} style={{ fontSize: '12px', padding: '4px 10px', borderRadius: '100px', background: '#fff', border: '1px solid #e8e5de', color: '#5c5a54' }}>{s}</span>
              ))}
            </div>
          </div>

          {/* Writing tips */}
          {cat.tips && (
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '11px', fontWeight: 600, color: cat.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Writing guidance</div>
              {cat.tips.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '4px', fontSize: '12px', lineHeight: 1.5 }}>
                  <span style={{ color: cat.color, fontWeight: 600, flexShrink: 0 }}>{i + 1}.</span>
                  <span style={{ color: '#5c5a54' }}>{t}</span>
                </div>
              ))}
            </div>
          )}

          {/* Pitfalls */}
          {cat.avoid && (
            <div>
              <div style={{ fontSize: '11px', fontWeight: 600, color: '#a07030', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Avoid</div>
              {cat.avoid.map((a, i) => (
                <div key={i} style={{ fontSize: '12px', color: '#8a6730', lineHeight: 1.5, marginBottom: '3px' }}>✕ {a}</div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===== STEP 2: SLOT SELECTOR ===== */}
      {cat && (
        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: '#8a8780', textTransform: 'uppercase', marginBottom: '12px' }}>Step 2 — Select slot ({cat.slots} songs needed)</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {cat.slotBreakdown.map((s, i) => (
              <button key={i} onClick={() => selectSlot(i)} style={{
                padding: '16px 20px', borderRadius: '12px', textAlign: 'left', cursor: 'pointer',
                border: selectedSlotIdx === i ? `2px solid ${cat.color}` : '1px solid #e8e5de',
                background: selectedSlotIdx === i ? cat.colorLight : '#fff',
                transition: 'all 0.2s', display: 'flex', gap: '16px', alignItems: 'flex-start',
              }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: selectedSlotIdx === i ? cat.color : '#e8e5de', color: selectedSlotIdx === i ? '#fff' : '#8a8780', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#2c2b28', marginBottom: '2px' }}>{s.tempo}</div>
                  <div style={{ fontSize: '12px', color: '#5c5a54', marginBottom: '4px' }}>Mood: {s.mood} — Ref: {s.reference}</div>
                  <div style={{ fontSize: '11px', color: '#8a8780', fontStyle: 'italic' }}>{s.notes}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===== STEP 3: CRAFT THE BRIEF ===== */}
      {slot && (
        <div ref={formRef}>
          <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: '#8a8780', textTransform: 'uppercase', marginBottom: '16px' }}>
            Step 3 — Craft the brief for {cat.name} Slot {selectedSlotIdx + 1}
          </div>

          {/* Slot context banner */}
          <div style={{ background: cat.colorLight, border: `1px solid ${cat.color}30`, borderRadius: '10px', padding: '14px 18px', marginBottom: '20px' }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#2c2b28' }}>{slot.tempo} — {slot.mood}</div>
            <div style={{ fontSize: '12px', color: '#5c5a54', marginTop: '2px' }}>Reference: {slot.reference}</div>
            <div style={{ fontSize: '11px', color: '#8a8780', marginTop: '2px' }}>This song plays over: {slot.notes}</div>
          </div>

          {/* Language */}
          <div style={{ background: '#fff', border: '1px solid #e8e5de', borderRadius: '14px', padding: '20px', marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#5c5a54', marginBottom: '10px' }}>Language</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {LANGUAGE_OPTIONS.map(l => (
                <Chip key={l} label={l} active={values.language === l} recommended={l === 'Hindi'} onClick={() => setText('language', values.language === l ? null : l)} />
              ))}
            </div>

            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#5c5a54', marginBottom: '10px', marginTop: '16px' }}>Song title idea (optional)</label>
            <input type="text" value={values.titleIdea || ''} onChange={e => setText('titleIdea', e.target.value)} placeholder="Working title..." style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#1a6b4f'} onBlur={e => e.target.style.borderColor = '#e8e5de'} />
          </div>

          {/* Craft fields */}
          <div style={{ background: '#fff', border: '1.5px solid #1a6b4f', borderRadius: '14px', padding: '20px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '15px', fontWeight: 600, color: '#2c2b28' }}>Lyric craft</span>
              <span style={{ fontSize: '10px', fontWeight: 600, color: '#1a6b4f', background: '#e8f5ef', padding: '2px 8px', borderRadius: '100px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>key section</span>
            </div>
            <p style={{ fontSize: '12px', color: '#1a6b4f', marginBottom: '20px' }}>Defaults pre-filled from category. Chips marked "rec" show recommendations — override any.</p>

            {CRAFT_FIELDS.map(field => (
              <div key={field.key} style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#5c5a54', marginBottom: '8px' }}>{field.label}</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {field.options.map(opt => (
                    <Chip key={opt} label={opt} active={values[field.key] === opt} recommended={defaults[field.key] === opt} onClick={() => setChip(field.key, opt, false)} />
                  ))}
                </div>
                {field.customPlaceholder && (
                  <input type="text" value={values[field.key + '_custom'] || ''} onChange={e => setText(field.key + '_custom', e.target.value)} placeholder={field.customPlaceholder} style={{ ...inputStyle, marginTop: '8px' }}
                    onFocus={e => e.target.style.borderColor = '#1a6b4f'} onBlur={e => e.target.style.borderColor = '#e8e5de'} />
                )}
                {field.hasGuide && values[field.key] && <FieldGuidePanel fieldKey={field.key} selected={values[field.key]} />}
              </div>
            ))}
          </div>

          {/* Imagery / moments */}
          <div style={{ background: '#fff', border: '1px solid #e8e5de', borderRadius: '14px', padding: '20px', marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#5c5a54', marginBottom: '8px' }}>Key imagery and moments to weave into lyrics</label>
            <textarea value={values.moments || ''} onChange={e => setText('moments', e.target.value)} rows={4}
              placeholder={`For ${cat.name.toLowerCase()}: describe 2-3 visual scenes that complement the photos this song will play over. Think about what the USER sees in their gallery when this category matches.`}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6, minHeight: '90px' }}
              onFocus={e => e.target.style.borderColor = '#1a6b4f'} onBlur={e => e.target.style.borderColor = '#e8e5de'} />
            <p style={{ fontSize: '11px', color: '#a8a5a0', marginTop: '4px', fontStyle: 'italic' }}>
              The lyrics will play OVER photos matching: {cat.cvSignals.slice(0, 3).join(', ')}. Write imagery that complements, not duplicates.
            </p>
          </div>

          {/* Music */}
          <div style={{ background: '#fff', border: '1px solid #e8e5de', borderRadius: '14px', padding: '20px', marginBottom: '16px' }}>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#2c2b28', marginBottom: '16px' }}>Musical style</div>
            {MUSIC_FIELDS.map(field => (
              <div key={field.key} style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#5c5a54', marginBottom: '8px' }}>
                  {field.label}
                  {field.multi && <span style={{ fontSize: '11px', color: '#a8a5a0', marginLeft: '6px' }}>(select multiple)</span>}
                </label>
                {field.type === 'chips' ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {field.options.map(opt => {
                      const isActive = field.multi ? (values[field.key] || []).includes(opt) : values[field.key] === opt;
                      return <Chip key={opt} label={opt} active={isActive} onClick={() => setChip(field.key, opt, field.multi)} />;
                    })}
                  </div>
                ) : (
                  <input type="text" value={values[field.key] || ''} onChange={e => setText(field.key, e.target.value)} placeholder={field.placeholder} style={inputStyle}
                    onFocus={e => e.target.style.borderColor = '#1a6b4f'} onBlur={e => e.target.style.borderColor = '#e8e5de'} />
                )}
              </div>
            ))}
          </div>

          {/* Structure */}
          <div style={{ background: '#fff', border: '1px solid #e8e5de', borderRadius: '14px', padding: '20px', marginBottom: '16px' }}>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#2c2b28', marginBottom: '16px' }}>Structure</div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#5c5a54', marginBottom: '8px' }}>Duration target</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {DURATION_OPTIONS.map(d => <Chip key={d} label={d} active={values.duration === d} recommended={d === '1–2 minutes (short song)'} onClick={() => setChip('duration', d, false)} />)}
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#5c5a54', marginBottom: '8px' }}>Song structure</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {STRUCTURE_OPTIONS.map(s => <Chip key={s} label={s} active={values.songStructure === s} onClick={() => setChip('songStructure', s, false)} />)}
              </div>
            </div>
          </div>

          {/* Additional notes */}
          <div style={{ background: '#fff', border: '1px solid #e8e5de', borderRadius: '14px', padding: '20px', marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#5c5a54', marginBottom: '8px' }}>Additional notes</label>
            <textarea value={values.additionalNotes || ''} onChange={e => setText('additionalNotes', e.target.value)} rows={3}
              placeholder="Words to avoid, specific instruments, cultural sensitivities, lines you already have in mind..."
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
              onFocus={e => e.target.style.borderColor = '#1a6b4f'} onBlur={e => e.target.style.borderColor = '#e8e5de'} />
          </div>

          {/* Generate */}
          <button onClick={handleGenerate} style={{
            width: '100%', padding: '16px', borderRadius: '12px', border: 'none',
            background: '#1a6b4f', color: '#fff', fontSize: '15px', fontWeight: 600,
            cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '0.02em',
          }}>
            Generate brief for {cat.name} — Slot {selectedSlotIdx + 1}
          </button>

          {generated && (
            <div ref={outputRef}>
              <OutputPanel briefText={generated.briefText} lyricPrompt={generated.lyricPrompt} chatgptPrompt={generated.chatgptPrompt} geminiPrompt={generated.geminiPrompt} sunoPrompt={generated.sunoPrompt} udioPrompt={generated.udioPrompt} />
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: '48px', paddingTop: '24px', borderTop: '1px solid #e8e5de', textAlign: 'center' }}>
        <p style={{ fontSize: '12px', color: '#a8a5a0' }}>Song Catalogue Brief Builder v3.0 — JioAIPhotos, Song-based Memories, Phase 1</p>
        <p style={{ fontSize: '11px', color: '#c8c5c0', marginTop: '4px' }}>{totalSlots} songs across {ALL_CATS.length} scene-driven categories. Craft-aware defaults. CV-signal-mapped.</p>
      </div>
    </div>
  );
}
