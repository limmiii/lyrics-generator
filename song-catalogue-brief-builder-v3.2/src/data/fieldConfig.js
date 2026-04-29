export const CRAFT_FIELDS = [
  {
    key: "emotionalArc",
    label: "Emotional arc — where does the feeling travel?",
    type: "chips",
    options: [
      "High energy start → communal peak → warm resolve",
      "Quiet longing → intimate confession → peaceful acceptance",
      "Warm memory → realization of loss → gentle gratitude",
      "Seeking / questioning → surrender → inner peace",
      "Mischief / setup → escalation → punchline / payoff",
      "Numbness / stillness → breaking point → catharsis / release",
      "Struggle / darkness → turning point → rising / flight",
      "Gentle observation → deepening stillness → acceptance",
    ],
    customPlaceholder: "Or describe your own arc...",
  },
  {
    key: "rhyme",
    label: "Rhyme approach",
    type: "chips",
    hasGuide: true,
    options: [
      "End rhyme + internal rhyme (filmi, singalong)",
      "Near-rhyme / consonance (poetic, not predictable)",
      "Free / unforced — emotional authenticity over musicality",
      "End rhyme (traditional, structured — matches bhajan convention)",
    ],
  },
  {
    key: "imageryDensity",
    label: "Imagery density — how many images per verse?",
    type: "chips",
    hasGuide: true,
    options: [
      "One image per couplet (Gulzar style — sparse, breathing)",
      "Cascading images (Javed Akhtar style)",
      "One central metaphor sustained (Prasoon Joshi style)",
    ],
  },
  {
    key: "showTell",
    label: "Show vs. tell ratio",
    type: "chips",
    options: [
      "95% show — never state the emotion, only paint the scene",
      "80% show, 20% tell — mostly scenes, one direct statement allowed",
      "60% show, 40% tell — balanced (good for devotional, inspirational)",
    ],
  },
  {
    key: "hookStyle",
    label: "Hook / chorus style",
    type: "chips",
    hasGuide: true,
    options: [
      "Call-and-response (crowd singalong)",
      "Repetition with shifting meaning",
      "Single sticky phrase that recontextualizes",
      "Mantra-like repetition (meditative loop)",
      "Anthem / declaration (fist-pump energy)",
    ],
  },
  {
    key: "register",
    label: "Hindi register",
    type: "chips",
    options: [
      "Shuddh Hindi (literary, poetic)",
      "Hindustani (natural, conversational)",
      "Colloquial small-town",
      "Urdu-inflected (Lucknowi, poetic)",
    ],
  },
  {
    key: "soundTexture",
    label: "Sound texture — phonetic feel",
    type: "chips",
    options: [
      "Open vowels (aa, ee) + plosives (ta, da, pa) — energy and joy",
      "Soft nasals (na, ma) + sibilants (sh, sa) — intimacy and whisper",
      "Long vowels (aa, oo) + nasals (na, ma) — warmth and ache",
      "Nasals (na, ma, Om) + long vowels — meditative resonance",
      "Hard retroflex (ṭa, ḍa) + short vowels — punchy and grounded",
      "Open vowels (aa, o) + strong consonants (ra, ga, ja) — power and resolve",
      "Soft nasals (na, ma) + long vowels (aa, oo) — lullaby quality",
    ],
  },
];

export const MUSIC_FIELDS = [
  {
    key: "vocal",
    label: "Vocal style",
    type: "chips",
    multi: true,
    options: [
      "Warm mature female (40s)", "Young female (20s)",
      "Warm mature male (40s)", "Young male (20s–30s)",
      "Duet (male + female)", "Children choir backing", "Folk / Raw vocal",
    ],
  },
  {
    key: "reference",
    label: "Reference artists (for vibe, not copying)",
    type: "text",
    placeholder: "e.g., Gulzar's imagery, Prateek Kuhad warmth, Arijit's emotion...",
  },
];

export const LANGUAGE_OPTIONS = ["Hindi", "English", "Hinglish", "Punjabi", "Marathi", "Tamil", "Telugu", "Bengali", "Gujarati"];

export const STRUCTURE_OPTIONS = [
  "Verse–Chorus–Verse–Chorus–Bridge–Chorus",
  "Verse–Chorus–Verse–Chorus (simple)",
  "Chorus-first (hook-led)",
  "Free-form / Poetic",
];

export const DURATION_OPTIONS = [
  "15 seconds (hook only)",
  "30 seconds (verse + chorus)",
  "1–2 minutes (short song)",
  "3–4 minutes (full song)",
];
