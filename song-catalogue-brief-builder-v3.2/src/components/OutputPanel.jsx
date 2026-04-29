import React, { useState } from 'react';

function CopyBtn({ label, text }) {
  const [c, setC] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); }
    setC(true); setTimeout(() => setC(false), 2000);
  };
  return <button onClick={copy} style={{ padding: '6px 14px', borderRadius: '100px', border: c ? '1.5px solid #1a6b4f' : '1px solid #d4d0c8', background: c ? '#e8f5ef' : '#fff', color: c ? '#1a6b4f' : '#5c5a54', fontSize: '12px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>{c ? 'Copied!' : label}</button>;
}

function CharCounter({ text, limit }) {
  const len = text.length;
  const over = len > limit;
  return (
    <span style={{
      fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '100px',
      background: over ? '#FEF2F2' : '#f0f9f4',
      color: over ? '#DC2626' : '#1a6b4f',
      whiteSpace: 'nowrap',
    }}>
      {len} / {limit} chars{over ? ' \u2014 OVER LIMIT' : ''}
    </span>
  );
}

export default function OutputPanel({ briefText, lyricPrompt, chatgptPrompt, geminiPrompt, sunoPrompt, udioPrompt }) {
  const [tab, setTab] = useState('brief');
  const tabs = [
    { id: 'brief', label: 'Song brief', color: '#5c5a54', desc: 'Share with lyricists or keep as documentation', content: briefText },
    { id: 'claude', label: 'Claude', color: '#D97706', desc: 'Optimized for Claude \u2014 direct craft instructions, minimal scaffolding', content: lyricPrompt },
    { id: 'chatgpt', label: 'ChatGPT', color: '#10A37F', desc: 'Optimized for ChatGPT \u2014 persona framing, chain-of-thought, self-evaluation', content: chatgptPrompt },
    { id: 'gemini', label: 'Gemini', color: '#4285F4', desc: 'Optimized for Gemini \u2014 structured tables, explicit constraints', content: geminiPrompt },
    { id: 'suno', label: 'Suno', color: '#8B5CF6', desc: 'Style prompt for Suno \u2014 max 200 characters. Paste in the style/genre field.', content: sunoPrompt, charLimit: 200 },
    { id: 'udio', label: 'Udio', color: '#EC4899', desc: 'Style prompt for Udio \u2014 allows longer prompts (~1000 chars). More detail included.', content: udioPrompt, charLimit: 1000 },
  ];
  const active = tabs.find(t => t.id === tab);
  return (
    <div style={{ marginTop: '24px', border: '1px solid #e8e5de', borderRadius: '14px', overflow: 'hidden' }}>
      {/* Tab bar */}
      <div style={{ background: '#faf9f6', padding: '14px 20px', borderBottom: '1px solid #e8e5de' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '6px 14px', borderRadius: '100px',
              border: tab === t.id ? '1.5px solid ' + t.color : '1px solid transparent',
              background: tab === t.id ? t.color + '12' : 'transparent',
              color: tab === t.id ? t.color : '#8a8780',
              fontSize: '12px', fontWeight: tab === t.id ? 600 : 400,
              cursor: 'pointer', transition: 'all 0.15s',
            }}>
              {t.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '12px', color: '#8a8780', flex: 1, minWidth: '200px' }}>{active.desc}</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {active.charLimit && <CharCounter text={active.content} limit={active.charLimit} />}
            <CopyBtn label="Copy" text={active.content} />
          </div>
        </div>
      </div>

      {/* Content */}
      <pre style={{ padding: '20px', margin: 0, fontSize: '13px', fontFamily: "'DM Mono', monospace", lineHeight: 1.7, color: '#2c2b28', whiteSpace: 'pre-wrap', wordBreak: 'break-word', background: '#fff', maxHeight: '600px', overflowY: 'auto' }}>{active.content}</pre>

      {/* Model tips */}
      {(tab === 'claude' || tab === 'chatgpt' || tab === 'gemini' || tab === 'suno' || tab === 'udio') && (
        <div style={{ padding: '14px 20px', borderTop: '1px solid #f0ede6', background: '#faf9f6' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: active.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
            Tips for {active.label}
          </div>
          {tab === 'claude' && (
            <div style={{ fontSize: '12px', color: '#5c5a54', lineHeight: 1.6 }}>
              <p style={{ margin: '0 0 4px' }}>Claude follows craft constraints tightly. If output is too safe, add "Be bold \u2014 surprise me with unexpected imagery" to notes.</p>
              <p style={{ margin: '0 0 4px' }}>For iteration: paste lyrics back and say "Verse 2 is too generic. Rewrite with more visual specificity."</p>
              <p style={{ margin: 0 }}>Claude handles Hindi Devanagari well. Specify "no English words" if you want pure Hindi.</p>
            </div>
          )}
          {tab === 'chatgpt' && (
            <div style={{ fontSize: '12px', color: '#5c5a54', lineHeight: 1.6 }}>
              <p style={{ margin: '0 0 4px' }}>This prompt uses ChatGPT's strength: step-by-step reasoning. It maps the arc, picks images, writes, then self-checks.</p>
              <p style={{ margin: '0 0 4px' }}>If output is generic: "Your Step 4 self-check passed too easily. Line X is greeting-card language. Rewrite."</p>
              <p style={{ margin: 0 }}>Use GPT-4o for best Hindi output. GPT-4o-mini defaults to simpler vocabulary.</p>
            </div>
          )}
          {tab === 'gemini' && (
            <div style={{ fontSize: '12px', color: '#5c5a54', lineHeight: 1.6 }}>
              <p style={{ margin: '0 0 4px' }}>Gemini responds well to the table format. The "craft notes" output forces it to explain choices, improving quality.</p>
              <p style={{ margin: '0 0 4px' }}>For iteration: "The bridge doesn't shift register. Rewrite the bridge in colloquial Hindi keeping verses in Shuddh Hindi."</p>
              <p style={{ margin: 0 }}>Use Gemini 2.5 Pro for best creative Hindi. Flash models may oversimplify.</p>
            </div>
          )}
          {tab === 'suno' && (
            <div style={{ fontSize: '12px', color: '#5c5a54', lineHeight: 1.6 }}>
              <p style={{ margin: '0 0 4px' }}>Suno's style prompt has a hard 200-character limit. This prompt is priority-ranked: language and genre first, then mood, tempo, vocal, and texture. If it goes over, lower-priority parts are trimmed automatically.</p>
              <p style={{ margin: '0 0 4px' }}>Paste the full lyrics (from Claude/ChatGPT tab) in the "Custom lyrics" field separately. This prompt goes in the "Style of music" field only.</p>
              <p style={{ margin: '0 0 4px' }}>Generate 4-5 takes with the same prompt + lyrics. Suno's voice casting varies a lot between generations.</p>
              <p style={{ margin: 0 }}>If the voice sounds wrong, add "clear diction" or "no autotune" to the prompt and try again.</p>
            </div>
          )}
          {tab === 'udio' && (
            <div style={{ fontSize: '12px', color: '#5c5a54', lineHeight: 1.6 }}>
              <p style={{ margin: '0 0 4px' }}>Udio allows longer prompts (~1000 chars), so this version includes more descriptive detail \u2014 genre nuance, mood adjectives, and production notes.</p>
              <p style={{ margin: '0 0 4px' }}>Paste lyrics separately in Udio's lyrics field. This prompt goes in the style/description field.</p>
              <p style={{ margin: '0 0 4px' }}>Udio tends to produce more sonically adventurous results than Suno. Good for folk-fusion and experimental tracks.</p>
              <p style={{ margin: 0 }}>Use "extend" to complete songs that cut off. Udio's extension is usually more coherent than Suno's.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
