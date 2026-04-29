export function generateBriefText(values, category, slot) {
  const lines = [];
  const add = (label, val) => { if (val && val.trim()) lines.push(`${label}: ${val.trim()}`); };

  lines.push(`— CATALOGUE SLOT —`);
  lines.push(`Category: ${category.name} (${category.icon})`);
  lines.push(`Slot: ${slot.tempo} — ${slot.mood}`);
  lines.push(`Reference vibe: ${slot.reference}`);
  lines.push(`Photo context: ${slot.notes}`);
  lines.push(`CV signals this song maps to: ${category.cvSignals.join('; ')}`);

  lines.push(`\n— SONG IDENTITY —`);
  add("Language", values.language);
  add("Song title idea", values.titleIdea);

  lines.push(`\n— LYRIC CRAFT —`);
  add("Emotional arc", values.emotionalArc);
  add("Rhyme approach", values.rhyme);
  add("Imagery density", values.imageryDensity);
  add("Show vs tell", values.showTell);
  add("Hook style", values.hookStyle);
  add("Hindi register", values.register);
  add("Sound texture", values.soundTexture);

  lines.push(`\n— MUSICAL STYLE —`);
  add("Tempo", slot.tempo);
  add("Vocal", (values.vocal || []).join(', '));
  add("Reference artists", values.reference);

  lines.push(`\n— STRUCTURE —`);
  add("Duration", values.duration);
  add("Structure", values.songStructure);

  if (values.moments?.trim()) {
    lines.push(`\n— KEY IMAGERY / MOMENTS —`);
    lines.push(values.moments.trim());
  }

  if (values.additionalNotes?.trim()) {
    lines.push(`\n— ADDITIONAL NOTES —`);
    lines.push(values.additionalNotes.trim());
  }

  return lines.join('\n');
}

export function generateLyricPrompt(briefText, category, slot) {
  return `You are a professional Hindi lyricist. Write song lyrics for a specific slot in a music catalogue.

CONTEXT: This song will play as background music for AI-generated memory videos. The photo-matching engine detects these visual signals: ${category.cvSignals.slice(0, 3).join(', ')}. The lyrics should evoke imagery that COMPLEMENTS these visual scenes without literally describing them.

${briefText}

CRAFT INSTRUCTIONS:
- Follow the emotional arc exactly — the song must travel, not stay flat
- Match the rhyme approach — don't default to AABB if free/unforced is specified
- Follow the imagery density — if sparse, leave space between images
- Respect the show/tell ratio — if 95% show, never say the emotion, only paint the scene
- Match the sound texture — choose words whose phonetic sounds match the specified texture
- The hook/chorus must follow the specified hook style
- Write in the specified Hindi register — don't mix registers
- IMPORTANT: The lyrics will play OVER photos of ${slot.notes.toLowerCase()}. Write so the words complement these visuals without clashing.

FORMAT:
- Section tags: [Verse 1], [Chorus], [Verse 2], [Bridge], [Outro]
- Devanagari script
- After lyrics: brief note on which imagery you anchored each verse to and why it complements the visual signals

Make every line visual and grounded. No generic filler. No greeting-card language.`;
}

// ChatGPT responds best to: persona + context, step-by-step task breakdown,
// explicit do/don't pairs, chain-of-thought scaffolding, self-evaluation.
export function generateChatGPTPrompt(briefText, category, slot, values) {
  const mood = values.emotionalArc || 'unspecified';
  const rhyme = values.rhyme || 'unspecified';
  const imagery = values.imageryDensity || 'unspecified';
  const showTell = values.showTell || 'unspecified';
  const sound = values.soundTexture || 'unspecified';
  const hook = values.hookStyle || 'unspecified';
  const register = values.register || 'unspecified';

  return `# System
You are Prasoon Joshi meets Gulzar — a master Hindi lyricist who writes for emotion, not for vocabulary. You think in images, not adjectives. You've been hired to write one song for a music catalogue that will play over AI-generated photo memory videos for Indian users.

# Context
This song belongs to the "${category.name}" category. It will play as background audio over user photos containing these visual elements: ${category.cvSignals.slice(0, 4).join(', ')}.

The lyrics should COMPLEMENT these visuals, not describe them literally. If the user is looking at a temple photo, don't write "mandir ki seediyan" — write about what the devotee FEELS standing there.

# Song specification
${briefText}

# Your task (follow this order)

**Step 1 — Emotional arc mapping**
Before writing any lyrics, outline the emotional journey in 3 sentences:
- Where does the emotion START? (${mood.split('→')[0]?.trim() || 'opening state'})
- Where does it PEAK?
- Where does it LAND? (${mood.split('→').pop()?.trim() || 'closing state'})

**Step 2 — Anchor imagery**
List 3-4 specific images you'll build verses around. Each must be:
- Visual (something a camera could capture)
- Culturally grounded in India
- NOT a cliché (no "zindagi", no "sapne", no "raahein" unless earned)

**Step 3 — Write the lyrics**
Full song in Devanagari with these constraints:

RHYME: ${rhyme}
IMAGERY DENSITY: ${imagery}
SHOW vs TELL: ${showTell}
HOOK STYLE: ${hook}
HINDI REGISTER: ${register}
SOUND TEXTURE: ${sound}

Format: [Verse 1], [Chorus], [Verse 2], [Bridge], [Outro]

**Step 4 — Self-check**
After writing, evaluate your own lyrics:
1. Does every verse advance the emotional arc, or do any feel static?
2. Count "show" vs "tell" lines — does the ratio match the spec?
3. Is there any line that could appear in a generic greeting card? Rewrite it.
4. Read the chorus aloud — is it singable in one breath? If not, trim.
5. Does the sound texture match? Are you using the right consonant/vowel sounds?

If any check fails, revise before presenting final version.

# Quality bar
- GOOD: "बरामदे में रखी चप्पल जोड़ी बताती है / कि आज घर में कोई मेहमान आया है"
- BAD: "ख़ुशियों का मौसम आया है / हर दिल में उजाला छाया है"

The good line is visual, specific, surprising. The bad line is abstract, predictable, greeting-card. Write only good lines.`;
}

// Gemini responds best to: structured tables, explicit constraints,
// role-based framing, clear output format specification.
export function generateGeminiPrompt(briefText, category, slot, values) {
  const mood = values.emotionalArc || 'unspecified';

  return `**Role:** You are an expert Hindi lyricist specializing in emotionally resonant, culturally grounded Indian music. Your style combines poetic precision with everyday authenticity.

**Task:** Write complete song lyrics in Hindi (Devanagari) for one slot in a photo-memory music catalogue.

**Context:**
- These lyrics play as background music over AI-generated memory videos
- Videos contain user photos matching these visual signals: ${category.cvSignals.slice(0, 4).join(', ')}
- Lyrics must complement these visuals emotionally without literally describing them

**Song specification:**
${briefText}

**Constraints (strict):**

| Parameter | Requirement |
|-----------|-------------|
| Emotional arc | ${mood} |
| Rhyme | ${values.rhyme || 'as appropriate'} |
| Imagery density | ${values.imageryDensity || 'as appropriate'} |
| Show vs tell | ${values.showTell || 'mostly show'} |
| Hook style | ${values.hookStyle || 'as appropriate'} |
| Register | ${values.register || 'Hindustani conversational'} |
| Sound texture | ${values.soundTexture || 'as appropriate'} |

**Quality rules:**
1. Every line must be visual — if you can't picture it, rewrite it
2. No greeting-card language: avoid "khushiyan", "sapne", "zindagi ki raahein" unless earned
3. Use specific Indian cultural details: objects, foods, rituals, sounds, smells
4. Chorus must be singable — max 12 syllables per line in the hook
5. Each verse anchors to one specific visual moment
6. Bridge must shift perspective, register, or time period — not just another verse

**Output format:**
1. First: 3-line "emotional map" showing the arc across sections
2. Full lyrics with tags: [Verse 1], [Chorus], [Verse 2], [Bridge], [Outro]
3. "Craft notes" section explaining:
   - Which images anchor each verse
   - How the rhyme scheme serves the mood
   - Why the hook works for the specified style

Write in Devanagari. Be specific. Be visual. Be surprising.`;
}

// Suno: strict 200 character limit on style prompt.
// Strategy: priority-ranked parts, most important first.
// We build the full list then trim from the bottom until under 200.
export function generateSunoPrompt(values, category, slot) {
  // Priority 1: Language + genre (essential — defines the song)
  const p1 = [];
  if (values.language) p1.push(values.language);
  if (category.id === 'devotional') p1.push('devotional bhajan');
  else if (category.id === 'celebration') p1.push('Bollywood festive pop');
  else if (category.id === 'travel') p1.push('acoustic folk-pop');
  else if (category.id === 'friendship') p1.push('buddy anthem pop');
  else if (category.id === 'motivational') p1.push('inspirational Bollywood');
  else p1.push('feel-good Hindi pop');

  // Priority 2: Mood + tempo (shapes the feel)
  const p2 = [];
  p2.push(slot.mood.toLowerCase());
  const tempoMatch = slot.tempo.match(/\((\d+)[–-](\d+)\s*BPM\)/);
  if (tempoMatch) p2.push(`${tempoMatch[1]}-${tempoMatch[2]} BPM`);

  // Priority 3: Vocal (important for generation quality)
  const p3 = [];
  const vocal = (values.vocal || []).join(', ');
  if (vocal) p3.push(vocal.toLowerCase());

  // Priority 4: Sound texture shorthand
  const p4 = [];
  const sound = values.soundTexture || '';
  const soundMatch = sound.match(/—\s*(.+)$/);
  if (soundMatch) p4.push(soundMatch[1].trim());

  // Priority 5: Hook style shorthand
  const p5 = [];
  const hookStyle = values.hookStyle || '';
  const hookMatch = hookStyle.match(/^([^(]+)/);
  if (hookMatch) p5.push(hookMatch[1].trim().toLowerCase());

  // Priority 6: Production tag
  const p6 = ['studio production'];

  // Assemble in priority order, trim to fit 200 chars
  const allParts = [...p1, ...p2, ...p3, ...p4, ...p5, ...p6];
  let result = allParts.join(', ');

  // Trim from the end until under 200
  while (result.length > 200 && allParts.length > 2) {
    allParts.pop();
    result = allParts.join(', ');
  }

  return result;
}

// Udio: allows ~1000 chars in the prompt, so we can include more detail.
export function generateUdioPrompt(values, category, slot) {
  const parts = [];
  if (values.language) parts.push(values.language);

  const tempoMatch = slot.tempo.match(/\((\d+)[–-](\d+)\s*BPM\)/);
  if (tempoMatch) parts.push(`tempo ${tempoMatch[1]}-${tempoMatch[2]} BPM`);

  parts.push(slot.mood.toLowerCase());

  if (category.id === 'devotional') parts.push('devotional bhajan, spiritual, meditative');
  else if (category.id === 'celebration') parts.push('Bollywood festive pop, celebratory, joyful');
  else if (category.id === 'travel') parts.push('acoustic folk-pop, wanderlust, open road');
  else if (category.id === 'friendship') parts.push('buddy anthem, camaraderie, nostalgia');
  else if (category.id === 'motivational') parts.push('inspirational Bollywood, triumphant, powerful');
  else parts.push('feel-good Hindi pop, warm, uplifting');

  const vocal = (values.vocal || []).join(', ');
  if (vocal) parts.push(vocal.toLowerCase());

  const sound = values.soundTexture || '';
  const soundMatch = sound.match(/—\s*(.+)$/);
  if (soundMatch) parts.push(soundMatch[1].trim());

  const hookStyle = values.hookStyle || '';
  const hookMatch = hookStyle.match(/^([^(]+)/);
  if (hookMatch) parts.push(hookMatch[1].trim().toLowerCase() + ' chorus');

  if (values.reference?.trim()) parts.push(`inspired by: ${values.reference.trim()}`);

  parts.push('professional studio production, warm mix, cinematic');
  return parts.join(', ');
}

