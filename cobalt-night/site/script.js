(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Asset data ---------- */

  const ASSETS = [
    {
      id: 'lisbon',
      title: 'Lisbon, 19:42',
      file: 'lisbon_1942.jpg',
      ext: 'JPG',
      type: 'Photo',
      category: 'photos',
      date: '18 Oct 2025',
      dateShort: 'Oct 2025',
      size: '4.2 MB',
      ratio: '4 / 3',
      rw: 4,
      rh: 3,
      art: 'lisbon',
      foundUnder: 'Sunset in Lisbon · October',
      description: 'Golden hour over the Tejo, shot on the walk back from the studio. The sky did most of the work.',
      tags: ['Lisbon', 'Sunset', 'Golden hour', 'Travel'],
      search: 'sunset in lisbon golden hour tejo portugal travel photo october sky orange warm light walk river'
    },
    {
      id: 'invoice',
      title: 'Invoice 0142',
      file: 'invoice_0142.pdf',
      ext: 'PDF',
      type: 'Document',
      category: 'docs',
      date: '04 Mar 2026',
      dateShort: 'Mar 2026',
      size: '182 KB',
      ratio: '3 / 4',
      rw: 3,
      rh: 4,
      art: 'invoice',
      foundUnder: 'Invoice from March · Kestrel Studio',
      description: 'Paid in full by Kestrel Studio for the brand identity sprint, packaging artwork and launch photography.',
      tags: ['Invoice', 'Kestrel', 'March', 'Paid'],
      search: 'invoice 0142 kestrel studio march 2026 paid accounting billing brand identity sprint money'
    },
    {
      id: 'logo',
      title: 'Kestrel logo studies',
      file: 'kestrel_marks_v3.fig',
      ext: 'FIG',
      type: 'Design',
      category: 'design',
      date: '02 Nov 2025',
      dateShort: 'Nov 2025',
      size: '8.6 MB',
      ratio: '1 / 1',
      rw: 1,
      rh: 1,
      art: 'logo',
      foundUnder: 'Blue logo drafts · Round 3',
      description: 'Six routes for the Kestrel mark. Number five got a check and a quiet nod from the client.',
      tags: ['Logo', 'Kestrel', 'Blue', 'Round 3'],
      search: 'blue logo drafts kestrel mark identity studies round 3 vector fig brand explorations drafts cobalt'
    },
    {
      id: 'film',
      title: 'Kestrel, brand film',
      file: 'kestrel_film_final.mp4',
      ext: 'MP4',
      type: 'Video',
      category: 'media',
      date: '21 Nov 2025',
      dateShort: 'Nov 2025',
      size: '184 MB',
      ratio: '16 / 9',
      rw: 16,
      rh: 9,
      art: 'film',
      foundUnder: 'Brand film · The 90 second cut',
      description: 'A 90-second study in cobalt and cream for Kestrel Studio. Directed by Maya Okafor. Final colour, final sound.',
      tags: ['Film', 'Kestrel', 'Final', 'Motion'],
      search: 'the brand film kestrel video motion final blue studio launch 90 second cut directed maya okafor'
    },
    {
      id: 'voice',
      title: 'Launch ideas, voice memo',
      file: 'voice_launch-ideas.m4a',
      ext: 'M4A',
      type: 'Audio',
      category: 'media',
      date: '29 Oct 2025',
      dateShort: 'Oct 2025',
      size: '2.8 MB',
      ratio: '16 / 10',
      rw: 16,
      rh: 10,
      art: 'voice',
      foundUnder: 'Voice memo · Launch ideas',
      description: 'A three-minute walk-and-talk about the launch. Three good ideas, one keepable, recorded on the way to coffee.',
      tags: ['Audio', 'Ideas', 'Launch', 'October'],
      search: 'voice memo launch ideas audio recording notes october walk thoughts waveform launch-ideas'
    },
    {
      id: 'receipt',
      title: 'Café Boa, 12 March',
      file: 'receipt_cafe-boa.jpg',
      ext: 'JPG',
      type: 'Receipt',
      category: 'docs',
      date: '12 Mar 2026',
      dateShort: 'Mar 2026',
      size: '1.1 MB',
      ratio: '3 / 4',
      rw: 3,
      rh: 4,
      art: 'receipt',
      foundUnder: 'Café receipt · March expenses',
      description: 'Two galões, two pastéis and a bica at Café Boa in Porto. The pastéis were worth the receipt.',
      tags: ['Receipt', 'Café Boa', 'March', 'Porto'],
      search: 'cafe boa café receipt 12 march 2026 coffee lunch pastel porto scan expenses food'
    },
    {
      id: 'porto',
      title: 'Porto, blue hour',
      file: 'porto_blue-hour_0418.raw',
      ext: 'RAW',
      type: 'Photo',
      category: 'photos',
      date: '21 Oct 2025',
      dateShort: 'Oct 2025',
      size: '24.6 MB',
      ratio: '4 / 3',
      rw: 4,
      rh: 3,
      art: 'porto',
      foundUnder: 'Kestrel shoot · Blue hour',
      description: 'The moody one. Cobalt sky, café lights and a street that stayed empty just long enough.',
      tags: ['Porto', 'Blue hour', 'Kestrel shoot', 'Photo'],
      search: 'porto blue hour moody photo from the kestrel shoot architecture cobalt night october portugal streets building quiet cafe'
    },
    {
      id: 'moodboard',
      title: 'Terra material board',
      file: 'terra_moodboard.jpg',
      ext: 'JPG',
      type: 'Design',
      category: 'design',
      date: '14 Sep 2025',
      dateShort: 'Sep 2025',
      size: '3.4 MB',
      ratio: '4 / 3',
      rw: 4,
      rh: 3,
      art: 'moodboard',
      foundUnder: 'Terra collection · Palette',
      description: 'Clay, sand, moss and soot for the Terra collection. The palette that started the whole rebrand.',
      tags: ['Moodboard', 'Terra', 'Palette', 'Clay'],
      search: 'moodboard terra colour color palette materials clay sand moss soot interiors design warm swatches'
    },
    {
      id: 'msa',
      title: 'Kestrel MSA, signed',
      file: 'kestrel_msa_v4.pdf',
      ext: 'PDF',
      type: 'Contract',
      category: 'docs',
      date: '12 Mar 2026',
      dateShort: 'Mar 2026',
      size: '640 KB',
      ratio: '3 / 4',
      rw: 3,
      rh: 4,
      art: 'msa',
      foundUnder: 'Contract · Kestrel Studio',
      description: 'Signed master services agreement between Kestrel Studio and Atelier North. Countersigned on a Tuesday.',
      tags: ['Contract', 'Kestrel', 'Legal', 'Signed'],
      search: 'contract agreement msa master services kestrel studio legal signed pdf document parties atelier north'
    },
    {
      id: 'packaging',
      title: 'Kestrel carton dieline',
      file: 'kestrel_dieline_v2.svg',
      ext: 'SVG',
      type: 'Design',
      category: 'design',
      date: '19 Jan 2026',
      dateShort: 'Jan 2026',
      size: '96 KB',
      ratio: '4 / 3',
      rw: 4,
      rh: 3,
      art: 'packaging',
      foundUnder: 'Kestrel packaging · Final artwork',
      description: 'Final carton dieline for the Kestrel coffee kit. Print-ready, fold-tested, only slightly over-engineered.',
      tags: ['Packaging', 'Kestrel', 'Dieline', 'Vector'],
      search: 'packaging carton dieline kestrel box print vector blueprint production fold svg coffee kit'
    },
    {
      id: 'studio',
      title: 'Studio, Tuesday',
      file: 'studio_tuesday_07.jpg',
      ext: 'JPG',
      type: 'Photo',
      category: 'photos',
      date: '08 Aug 2026',
      dateShort: 'Aug 2026',
      size: '6.8 MB',
      ratio: '3 / 4',
      rw: 3,
      rh: 4,
      art: 'studio',
      foundUnder: 'Studio still life · Tuesday',
      description: 'A quiet still life on the studio table: one blue vase, one orange, and flowers that refused to behave.',
      tags: ['Studio', 'Still life', 'Blue', 'Orange'],
      search: 'studio tuesday still life photo vase flowers blue orange interior table art quiet august'
    },
    {
      id: 'notes',
      title: 'Q3 planning notes',
      file: 'q3_what-matters.md',
      ext: 'MD',
      type: 'Note',
      category: 'docs',
      date: '02 Jul 2026',
      dateShort: 'Jul 2026',
      size: '12 KB',
      ratio: '4 / 3',
      rw: 4,
      rh: 3,
      art: 'notes',
      foundUnder: 'Q3 planning · What matters',
      description: 'The short list for Q3: ship voice search, cut onboarding to under a minute, and take Fridays off.',
      tags: ['Q3', 'Notes', 'Roadmap', 'Planning'],
      search: 'q3 planning notes roadmap priorities strategy document markdown july voice search onboarding fridays what matters'
    }
  ];

  const ASSET_MAP = Object.fromEntries(ASSETS.map((asset) => [asset.id, asset]));

  const STOPWORDS = new Set(['the', 'a', 'an', 'of', 'from', 'my', 'and', 'with', 'that', 'this', 'for', 'to', 'about']);
  const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const tokenize = (value) => normalize(value).split(/[^a-z0-9]+/).filter((token) => token && !STOPWORDS.has(token));

  ASSETS.forEach((asset) => {
    asset.blob = normalize([
      asset.title,
      asset.file,
      asset.type,
      asset.ext,
      asset.date,
      asset.dateShort,
      asset.size,
      asset.description,
      asset.tags.join(' '),
      asset.search
    ].join(' '));
  });

  const escapeHtml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const matchesQuery = (asset, tokens) => tokens.every((token) => asset.blob.includes(token));

  /* ---------- Generative file artwork ---------- */

  let artSequence = 0;
  const artId = () => `void-art-${++artSequence}`;

  const SANS = 'Familjen Grotesk, sans-serif';
  const MONO = 'IBM Plex Mono, monospace';

  function artLisbon() {
    const u = artId();
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1c195d"/><stop offset=".32" stop-color="#633a94"/>
          <stop offset=".56" stop-color="#e15b4b"/><stop offset=".75" stop-color="#ff9b46"/><stop offset="1" stop-color="#ffd68a"/>
        </linearGradient>
        <radialGradient id="${u}sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fff1c4" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc15e" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a45" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${u}sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#391b5e"/><stop offset="1" stop-color="#100a26"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#${u}sky)"/>
      <circle cx="278" cy="152" r="96" fill="url(#${u}sun)"/>
      <circle cx="278" cy="152" r="33" fill="#ffe8b3"/>
      <path d="M0 154 C52 138 86 150 128 156 C170 162 204 146 256 154 C310 162 352 150 400 158 L400 194 L0 194 Z" fill="#4a2368" opacity=".85"/>
      <path d="M0 173 C64 161 112 169 168 177 C234 186 310 165 400 177 L400 210 L0 210 Z" fill="#2b154d"/>
      <g stroke="#1a1235" stroke-width="2" fill="none" stroke-linecap="round">
        <path d="M112 82 q6 -7 12 0 q6 -7 12 0"/><path d="M150 66 q5 -6 10 0 q5 -6 10 0"/>
      </g>
      <rect y="190" width="400" height="110" fill="url(#${u}sea)"/>
      <g fill="#ffc56b">
        <rect x="240" y="201" width="78" height="4" rx="2" opacity=".78"/>
        <rect x="224" y="213" width="108" height="4" rx="2" opacity=".55"/>
        <rect x="250" y="226" width="56" height="4" rx="2" opacity=".6"/>
        <rect x="266" y="239" width="34" height="3" rx="1.5" opacity=".45"/>
        <rect x="234" y="251" width="60" height="3" rx="1.5" opacity=".3"/>
      </g>
      <path d="M0 236 C70 224 140 232 210 242 C280 252 340 238 400 244 L400 300 L0 300 Z" fill="#120a25"/>
      <path d="M0 263 C84 249 178 265 260 269 C322 271 362 263 400 267 L400 300 L0 300 Z" fill="#080612"/>
    </svg>`;
  }

  function artPorto() {
    const u = artId();
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0c1555"/><stop offset=".55" stop-color="#203bd6"/><stop offset="1" stop-color="#6178ff"/>
        </linearGradient>
        <linearGradient id="${u}street" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#12173f"/><stop offset="1" stop-color="#07091a"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#${u}sky)"/>
      <circle cx="326" cy="52" r="15" fill="#f5ebd5" opacity=".92"/>
      <path d="M0 70 L164 48 L164 300 L0 300 Z" fill="#e9dfc8"/>
      <path d="M0 70 L164 48 L164 64 L0 88 Z" fill="#f4ecd9"/>
      <g fill="#243dd6">
        <path d="M22 140 v-18 a16 16 0 0 1 32 0 v18 z"/>
        <path d="M76 134 v-18 a16 16 0 0 1 32 0 v18 z"/>
        <path d="M126 128 v-18 a14 14 0 0 1 28 0 v18 z"/>
        <rect x="26" y="176" width="26" height="46" rx="2"/>
        <rect x="78" y="172" width="28" height="46" rx="2"/>
        <rect x="128" y="168" width="22" height="46" rx="2"/>
        <rect x="26" y="250" width="26" height="34" rx="2"/>
        <rect x="78" y="246" width="28" height="38" rx="2"/>
      </g>
      <g fill="#1b2a8f">
        <rect x="26" y="136" width="26" height="6"/><rect x="78" y="130" width="28" height="6"/><rect x="128" y="124" width="22" height="6"/>
      </g>
      <g stroke="#1b2a8f" stroke-width="2" opacity=".8">
        <path d="M14 232 H160"/><path d="M14 212 V236"/><path d="M160 208 V236"/><path d="M70 212 V236"/><path d="M100 210 V236"/>
      </g>
      <path d="M252 118 L400 138 L400 300 L252 300 Z" fill="#dcd1bb"/>
      <path d="M252 118 L400 138 L400 152 L252 132 Z" fill="#f0e6d2"/>
      <g fill="#2742d8">
        <rect x="274" y="160" width="30" height="46" rx="2"/>
        <rect x="322" y="166" width="30" height="46" rx="2"/>
        <rect x="370" y="172" width="24" height="46" rx="2"/>
        <rect x="274" y="234" width="30" height="52" rx="2"/>
        <rect x="322" y="240" width="30" height="56" rx="2"/>
      </g>
      <g fill="#fff6df" stroke="#1d2d9e" stroke-width="1.5">
        <rect x="274" y="160" width="13" height="20"/><rect x="291" y="160" width="13" height="20"/>
        <rect x="322" y="166" width="13" height="20"/><rect x="339" y="166" width="13" height="20"/>
      </g>
      <path d="M188 188 L237 183 L237 300 L188 300 Z" fill="#2a1a16"/>
      <path d="M184 150 L242 142 L242 184 L184 190 Z" fill="#ff6335"/>
      <text x="213" y="171" text-anchor="middle" font-family="${MONO}" font-size="9" font-weight="500" fill="#f8f1e2" letter-spacing="2" transform="rotate(-7 213 168)">CAFÉ</text>
      <rect x="198" y="220" width="30" height="62" rx="2" fill="#ffb347"/>
      <path d="M0 300 L0 262 C112 250 250 260 400 278 L400 300 Z" fill="url(#${u}street)"/>
      <ellipse cx="214" cy="284" rx="118" ry="10" fill="#ffb05c" opacity=".22"/>
      <g fill="#f4ecd9" opacity=".42">
        <rect x="262" y="288" width="44" height="2.5" rx="1.2"/><rect x="258" y="294" width="58" height="2" rx="1"/>
        <rect x="302" y="286" width="28" height="2" rx="1"/><rect x="18" y="292" width="58" height="2" rx="1"/>
      </g>
    </svg>`;
  }

  function artStudio() {
    const u = artId();
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${u}wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#efe4d0"/><stop offset="1" stop-color="#d9c9ae"/>
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#${u}wall)"/>
      <path d="M36 312 V162 a114 114 0 0 1 228 0 V312 Z" fill="#d5c3a6" opacity=".62"/>
      <rect y="308" width="300" height="92" fill="#c7b292"/>
      <path d="M0 308 H300" stroke="#a99172" stroke-width="2" opacity=".5"/>
      <ellipse cx="186" cy="330" rx="106" ry="18" fill="#8f7658" opacity=".28"/>
      <g fill="none" stroke="#1d1d22" stroke-width="3.2" stroke-linecap="round">
        <path d="M144 198 C124 160 112 128 102 104"/>
        <path d="M152 196 C158 148 164 106 176 82"/>
        <path d="M160 198 C180 164 196 142 212 130"/>
      </g>
      <g fill="#556345">
        <path d="M138 160 C118 156 110 136 124 134 C138 134 144 148 138 160 Z"/>
        <path d="M164 138 C178 122 196 128 190 142 C184 154 170 150 164 138 Z"/>
        <path d="M122 190 C104 184 100 168 112 166 C124 168 128 180 122 190 Z"/>
        <path d="M190 158 C204 158 212 172 200 178 C188 182 184 168 190 158 Z"/>
      </g>
      <g fill="#ff6335">
        <circle cx="102" cy="98" r="15"/><circle cx="88" cy="110" r="13"/><circle cx="113" cy="113" r="13"/><circle cx="96" cy="120" r="12"/>
      </g>
      <circle cx="102" cy="108" r="8" fill="#1d1d22"/>
      <g fill="#f6eddc">
        <circle cx="176" cy="68" r="12"/><circle cx="188" cy="80" r="12"/><circle cx="164" cy="82" r="12"/><circle cx="176" cy="92" r="12"/>
      </g>
      <circle cx="176" cy="81" r="7" fill="#ffb347"/>
      <circle cx="214" cy="128" r="10" fill="#2845ff"/>
      <circle cx="214" cy="128" r="4" fill="#dfff57"/>
      <path d="M112 300 C102 274 104 234 122 214 L128 190 H170 L176 214 C194 234 196 274 186 300 Z" fill="#2845ff"/>
      <path d="M124 218 C112 242 112 272 120 292" fill="none" stroke="#a9b6ff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M150 298 V194" stroke="#1b32d9" stroke-width="1.6" opacity=".4"/>
      <ellipse cx="232" cy="330" rx="42" ry="9" fill="#6f5a44" opacity=".34"/>
      <circle cx="232" cy="286" r="41" fill="#ff6335"/>
      <path d="M206 258 a41 41 0 0 1 34 -12" fill="none" stroke="#ffab8c" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <g transform="rotate(-7 50 357)">
        <rect x="26" y="326" width="48" height="62" rx="3" fill="#f5eddd"/>
        <rect x="34" y="338" width="28" height="4" rx="2" fill="#1d1d22" opacity=".7"/>
        <rect x="34" y="348" width="20" height="3" rx="1.5" fill="#2845ff"/>
      </g>
    </svg>`;
  }

  function artInvoice() {
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="300" height="400" fill="#f8f4e9"/>
      <text x="28" y="42" font-family="${MONO}" font-size="10" font-weight="500" letter-spacing="2.2" fill="#0e0e11">INVOICE</text>
      <text x="272" y="42" text-anchor="end" font-family="${MONO}" font-size="8" fill="#0e0e11" opacity=".6">04 MAR 2026</text>
      <text x="25" y="104" font-family="${SANS}" font-size="58" font-weight="600" letter-spacing="-2" fill="#0e0e11">0142</text>
      <path d="M28 124 H272" stroke="#0e0e11" stroke-width="1.5"/>
      <text x="28" y="150" font-family="${SANS}" font-size="15" font-weight="500" fill="#0e0e11">Kestrel Studio</text>
      <text x="28" y="166" font-family="${MONO}" font-size="7.5" fill="#0e0e11" opacity=".6">14 Rua das Flores, Porto</text>
      <text x="28" y="178" font-family="${MONO}" font-size="7.5" fill="#0e0e11" opacity=".6">hello@kestrel.studio</text>
      <text x="272" y="150" text-anchor="end" font-family="${MONO}" font-size="7" letter-spacing="1" fill="#0e0e11" opacity=".5">BILL TO</text>
      <text x="272" y="166" text-anchor="end" font-family="${SANS}" font-size="13" font-weight="500" fill="#0e0e11">Atelier North</text>
      <text x="272" y="180" text-anchor="end" font-family="${MONO}" font-size="7.5" fill="#0e0e11" opacity=".6">Lisbon</text>
      <path d="M28 200 H272" stroke="#0e0e11" opacity=".16"/>
      <g font-family="${SANS}" font-size="12.5" fill="#0e0e11">
        <text x="28" y="226">Brand identity sprint</text>
        <text x="28" y="260">Packaging artwork</text>
        <text x="28" y="294">Launch photography</text>
      </g>
      <g font-family="${MONO}" font-size="10" text-anchor="end" fill="#0e0e11">
        <text x="272" y="226">€4,800</text>
        <text x="272" y="260">€1,650</text>
        <text x="272" y="294">€2,400</text>
      </g>
      <g stroke="#0e0e11" opacity=".1">
        <path d="M28 240 H272"/><path d="M28 274 H272"/><path d="M28 308 H272"/>
      </g>
      <path d="M28 322 H272" stroke="#0e0e11" stroke-width="1.5"/>
      <text x="28" y="348" font-family="${MONO}" font-size="9" letter-spacing="1.4" fill="#0e0e11">TOTAL DUE</text>
      <text x="272" y="351" text-anchor="end" font-family="${SANS}" font-size="27" font-weight="600" letter-spacing="-.6" fill="#0e0e11">€8,850</text>
      <text x="28" y="379" font-family="${MONO}" font-size="7.5" fill="#0e0e11" opacity=".5">Payment received · Thank you</text>
      <g transform="rotate(-9 220 266)">
        <rect x="166" y="244" width="108" height="42" rx="8" fill="#f8f4e9" stroke="#ff5b2b" stroke-width="3"/>
        <text x="220" y="272" text-anchor="middle" font-family="${MONO}" font-size="20" font-weight="500" letter-spacing="3" fill="#ff5b2b">PAID</text>
      </g>
    </svg>`;
  }

  function artReceipt() {
    const bars = [];
    let x = 86;
    let index = 0;
    const widths = [2, 1, 1, 3, 1, 2, 1, 2, 3, 1, 1, 2];
    while (x < 208) {
      const width = widths[index % widths.length];
      const tall = index % 7 === 0 || index % 7 === 1;
      bars.push(`<rect x="${x}" y="${tall ? 268 : 272}" width="${width}" height="${tall ? 50 : 42}" fill="#0e0e11"/>`);
      x += width + 1.6;
      index += 1;
    }
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="300" height="400" fill="#2845ff"/>
      <circle cx="42" cy="48" r="76" fill="#3d57ff" opacity=".55"/>
      <circle cx="268" cy="340" r="92" fill="#1d35df" opacity=".7"/>
      <rect x="64" y="30" width="188" height="346" rx="6" fill="#0e0e11" opacity=".26"/>
      <path d="M56 22 H244 V356 L236 368 L220 356 L204 368 L188 356 L172 368 L156 356 L140 368 L124 356 L108 368 L92 356 L76 368 L60 356 H56 Z" fill="#f6f0e3"/>
      <text x="150" y="62" text-anchor="middle" font-family="${SANS}" font-size="23" font-weight="600" letter-spacing="-.4" fill="#0e0e11">CAFÉ BOA</text>
      <text x="150" y="78" text-anchor="middle" font-family="${MONO}" font-size="7" letter-spacing="1" fill="#0e0e11" opacity=".6">RUA DO ALMADA · PORTO</text>
      <path d="M76 93 H224" stroke="#0e0e11" stroke-width="1.2" stroke-dasharray="2 4" opacity=".5"/>
      <g font-family="${MONO}" font-size="9.5" fill="#0e0e11">
        <text x="76" y="116">GALÃO</text><text x="224" y="116" text-anchor="end">3,20</text>
        <text x="76" y="137">PASTEL DE NATA ×2</text><text x="224" y="137" text-anchor="end">3,20</text>
        <text x="76" y="158">BICA</text><text x="224" y="158" text-anchor="end">2,00</text>
        <text x="76" y="179">IMPERIAL ×2</text><text x="224" y="179" text-anchor="end">4,00</text>
      </g>
      <path d="M76 194 H224" stroke="#0e0e11" stroke-width="1.2" stroke-dasharray="2 4" opacity=".5"/>
      <text x="76" y="222" font-family="${MONO}" font-size="9.5" font-weight="500" letter-spacing="1" fill="#0e0e11">TOTAL</text>
      <text x="224" y="224" text-anchor="end" font-family="${SANS}" font-size="24" font-weight="600" fill="#0e0e11">€ 12,40</text>
      <text x="150" y="248" text-anchor="middle" font-family="${MONO}" font-size="7.2" letter-spacing=".7" fill="#0e0e11" opacity=".62">OBRIGADO · VOLTE SEMPRE</text>
      ${bars.join('')}
      <text x="150" y="334" text-anchor="middle" font-family="${MONO}" font-size="8" letter-spacing="1.2" fill="#0e0e11">2 604012 300142</text>
      <text x="150" y="349" text-anchor="middle" font-family="${MONO}" font-size="6.5" fill="#0e0e11" opacity=".5">NIF 509 118 204 · OBRIGADO</text>
    </svg>`;
  }

  function artMoodboard() {
    const swatches = [
      ['#a54a2f', '01 TERRACOTTA', '#A54A2F', false],
      ['#d79a72', '02 CLAY', '#D79A72', false],
      ['#e8d9c1', '03 SAND', '#E8D9C1', true],
      ['#57633f', '04 MOSS', '#57633F', false],
      ['#1b1b20', '05 SOOT', '#1B1B20', false]
    ];
    const xs = [26, 96, 166, 236, 306];
    const blocks = swatches.map(([fill, label, hex, outlined], index) => {
      const sx = xs[index];
      return `<rect x="${sx}" y="52" width="62" height="158" rx="5" fill="${fill}"${outlined ? ' stroke="#0e0e11" stroke-opacity=".16"' : ''}/>
        <text x="${sx}" y="230" font-family="${MONO}" font-size="8" font-weight="500" fill="#0e0e11">${label}</text>
        <text x="${sx}" y="246" font-family="${MONO}" font-size="7" fill="#0e0e11" opacity=".5">${hex}</text>`;
    }).join('');
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="300" fill="#ede5d5"/>
      <text x="26" y="34" font-family="${SANS}" font-size="20" font-weight="600" letter-spacing="-.4" fill="#0e0e11">TERRA</text>
      <text x="374" y="33" text-anchor="end" font-family="${MONO}" font-size="8" letter-spacing="1.4" fill="#0e0e11" opacity=".62">MATERIAL STUDY / 01—05</text>
      ${blocks}
      <path d="M26 264 H374" stroke="#0e0e11" opacity=".18"/>
      <text x="26" y="284" font-family="${SANS}" font-size="13.5" fill="#0e0e11">Raw, warm, quietly grounded.</text>
      <text x="374" y="284" text-anchor="end" font-family="${MONO}" font-size="7.5" fill="#0e0e11" opacity=".55">SPRING / 26</text>
    </svg>`;
  }

  function artMsa() {
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="300" height="400" fill="#f2ecdf"/>
      <text x="28" y="40" font-family="${MONO}" font-size="9" font-weight="500" letter-spacing="1.3" fill="#0e0e11">KESTREL STUDIO</text>
      <text x="272" y="40" text-anchor="end" font-family="${MONO}" font-size="7.5" letter-spacing="1" fill="#0e0e11" opacity=".55">CONFIDENTIAL</text>
      <rect x="28" y="62" width="20" height="20" rx="3" fill="#2845ff"/>
      <path d="M34 68 V76 M34 72 L40 68 M35 71 L41 76" stroke="#f2ecdf" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="24" y="176" font-family="${SANS}" font-size="86" font-weight="600" letter-spacing="-3" fill="#0e0e11">MSA</text>
      <text x="28" y="206" font-family="${SANS}" font-size="15" fill="#0e0e11" opacity=".78">Master Services Agreement</text>
      <path d="M28 224 H272" stroke="#0e0e11" stroke-width="1.5"/>
      <text x="28" y="248" font-family="${MONO}" font-size="8" letter-spacing="1" fill="#0e0e11" opacity=".55">BETWEEN</text>
      <text x="28" y="269" font-family="${SANS}" font-size="17" font-weight="500" fill="#0e0e11">Kestrel Studio, Lda.</text>
      <text x="28" y="296" font-family="${MONO}" font-size="8" letter-spacing="1" fill="#0e0e11" opacity=".55">AND</text>
      <text x="28" y="317" font-family="${SANS}" font-size="17" font-weight="500" fill="#0e0e11">Atelier North</text>
      <path d="M28 356 H184" stroke="#0e0e11" stroke-width="1"/>
      <path d="M36 348 C48 326 54 356 66 340 C76 327 82 350 96 344 C108 338 124 348 152 340" fill="none" stroke="#2845ff" stroke-width="2.6" stroke-linecap="round"/>
      <text x="28" y="374" font-family="${MONO}" font-size="8" fill="#0e0e11" opacity=".6">Signed 12.03.2026</text>
      <circle cx="236" cy="338" r="29" fill="none" stroke="#2845ff" stroke-width="2.4"/>
      <circle cx="236" cy="338" r="22" fill="none" stroke="#2845ff" stroke-width="1" stroke-dasharray="2 3"/>
      <text x="236" y="349" text-anchor="middle" font-family="${SANS}" font-size="34" font-weight="600" fill="#2845ff">K</text>
      <text x="272" y="374" text-anchor="end" font-family="${MONO}" font-size="6.5" fill="#0e0e11" opacity=".45">PAGE 1 / 8</text>
    </svg>`;
  }

  function artNotes() {
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="300" fill="#dfff57"/>
      <text x="26" y="36" font-family="${MONO}" font-size="9" font-weight="500" letter-spacing="1.5" fill="#0e0e11">Q3 PLANNING / JUL 2026</text>
      <g stroke="#ff5b2b" stroke-width="9" stroke-linecap="round" transform="translate(342 74)">
        <path d="M0 -26 V26"/><path d="M-22 -13 L22 13"/><path d="M-22 13 L22 -13"/>
      </g>
      <text x="24" y="94" font-family="${SANS}" font-size="45" font-weight="600" letter-spacing="-1.5" fill="#0e0e11">What matters</text>
      <text x="24" y="140" font-family="${SANS}" font-size="45" font-weight="600" letter-spacing="-1.5" fill="#0e0e11">this quarter.</text>
      <g>
        <rect x="26" y="173" width="18" height="18" rx="4" fill="#0e0e11"/>
        <path d="M30 182 l4 4 l8 -9" fill="none" stroke="#dfff57" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="56" y="188" font-family="${SANS}" font-size="16" font-weight="500" fill="#0e0e11">Ship voice search</text>
        <rect x="26" y="205" width="18" height="18" rx="4" fill="#0e0e11"/>
        <path d="M30 214 l4 4 l8 -9" fill="none" stroke="#dfff57" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="56" y="220" font-family="${SANS}" font-size="16" font-weight="500" fill="#0e0e11">Onboarding under 60 seconds</text>
        <rect x="26" y="237" width="18" height="18" rx="4" fill="none" stroke="#0e0e11" stroke-width="2"/>
        <text x="56" y="252" font-family="${SANS}" font-size="16" font-weight="500" fill="#0e0e11">Take Fridays off</text>
      </g>
      <path d="M26 272 H374" stroke="#0e0e11" opacity=".22"/>
      <text x="26" y="290" font-family="${MONO}" font-size="7.5" fill="#0e0e11" opacity=".62">3 THINGS · 2 DONE · 1 NON-NEGOTIABLE</text>
    </svg>`;
  }

  function artLogo() {
    return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="400" fill="#ede7da"/>
      <text x="26" y="37" font-family="${MONO}" font-size="9" font-weight="500" letter-spacing="1.5" fill="#0e0e11">KESTREL / IDENTITY</text>
      <text x="374" y="37" text-anchor="end" font-family="${MONO}" font-size="8" letter-spacing="1.2" fill="#0e0e11" opacity=".6">STUDIES 01—06</text>
      <g stroke="#0e0e11" stroke-opacity=".15" fill="none">
        <path d="M26 52 H374"/><path d="M26 196 H374"/><path d="M26 338 H374"/>
        <path d="M144 52 V338"/><path d="M256 52 V338"/>
      </g>
      <circle cx="85" cy="122" r="34" fill="#2845ff"/>
      <path d="M74 102 V142 M74 122 L96 102 M80 116 L98 142" fill="none" stroke="#ede7da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="184" cy="122" r="25" fill="#2845ff"/>
      <circle cx="217" cy="122" r="25" fill="none" stroke="#0e0e11" stroke-width="4"/>
      <g stroke="#2845ff" stroke-width="10" stroke-linecap="round" transform="translate(315 122)">
        <path d="M0 -34 V34"/><path d="M-30 -17 L30 17"/><path d="M-30 17 L30 -17"/>
      </g>
      <circle cx="85" cy="266" r="0" fill="#ff5b2b"/>
      <path d="M53 292 V262 a32 32 0 0 1 64 0 V292 Z" fill="#2845ff"/>
      <path d="M72 292 V264 a13 13 0 0 1 26 0 V292 Z" fill="#ede7da"/>
      <text x="198" y="297" text-anchor="middle" font-family="${SANS}" font-size="82" font-weight="600" letter-spacing="-3" fill="#0e0e11">K</text>
      <circle cx="242" cy="289" r="8" fill="#2845ff"/>
      <g fill="none" stroke-linecap="round" stroke-width="8">
        <path d="M282 247 q17 -16 34 0 t34 0" stroke="#2845ff"/>
        <path d="M282 266 q17 -16 34 0 t34 0" stroke="#2845ff"/>
        <path d="M282 285 q17 -16 34 0 t34 0" stroke="#ff5b2b"/>
      </g>
      <g font-family="${MONO}" font-size="7.2" fill="#0e0e11" opacity=".56" text-anchor="middle">
        <text x="85" y="180">01 / THE SAFE ONE</text>
        <text x="200" y="180">02 / ALMOST</text>
        <text x="315" y="180">03 / TOO LOUD?</text>
        <text x="85" y="320">04 / DOORWAY</text>
        <text x="200" y="320">05 / CLOSER</text>
        <text x="315" y="320">06 / SOFT</text>
      </g>
      <path d="M260 314 l6 6 l12 -15" fill="none" stroke="#ff5b2b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="26" y="364" font-family="${MONO}" font-size="8" font-weight="500" letter-spacing="1" fill="#0e0e11">ROUND 3 / TUESDAY REVIEW</text>
      <text x="374" y="364" text-anchor="end" font-family="${MONO}" font-size="8" letter-spacing="1" fill="#0e0e11" opacity=".55">KESTREL STUDIO</text>
    </svg>`;
  }

  function artPackaging() {
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="400" height="300" fill="#1f37e8"/>
      <text x="28" y="22" font-family="${MONO}" font-size="7.6" font-weight="500" letter-spacing="1.3" fill="#f4f0e6">KESTREL / CARTON 01</text>
      <text x="372" y="22" text-anchor="end" font-family="${MONO}" font-size="7.4" letter-spacing="1.1" fill="#f4f0e6" opacity=".72">DIELINE V2 · 1:1 · 3 MM BLEED</text>
      <rect x="52" y="36" width="298" height="222" rx="4" fill="none" stroke="#f4f0e6" stroke-opacity=".3" stroke-width="1" stroke-dasharray="2 5"/>
      <rect x="132" y="86" width="136" height="118" fill="#f4f0e6" fill-opacity=".07"/>
      <g fill="none" stroke="#f4f0e6" stroke-width="1.7" stroke-linejoin="round">
        <rect x="132" y="86" width="136" height="118"/>
        <rect x="86" y="86" width="46" height="118"/>
        <rect x="268" y="86" width="46" height="118"/>
        <path d="M132 86 L146 56 L146 46 Q146 40 152 40 L248 40 Q254 40 254 46 L254 56 L268 86"/>
        <path d="M132 204 L132 232 L166 232 L172 250 L228 250 L234 232 L268 232 L268 204"/>
        <path d="M86 86 L132 86 L132 66 L86 68 Z"/>
        <path d="M86 204 L132 204 L132 224 L86 222 Z"/>
        <path d="M268 86 L314 86 L314 68 L268 66 Z"/>
        <path d="M268 204 L314 204 L314 222 L268 224 Z"/>
        <path d="M314 94 L330 104 L330 186 L314 196 Z"/>
      </g>
      <g fill="none" stroke="#f4f0e6" stroke-width="1" stroke-dasharray="4 4" opacity=".75">
        <path d="M132 86 V204"/><path d="M268 86 V204"/>
        <path d="M86 86 H314"/><path d="M86 204 H314"/>
        <path d="M146 56 H254"/><path d="M132 232 H268"/>
        <path d="M132 224 L132 232"/><path d="M268 224 L268 232"/>
      </g>
      <g font-family="${MONO}" fill="#f4f0e6" text-anchor="middle">
        <text x="200" y="139" font-size="8.5" font-weight="500" letter-spacing="1.6">FRONT</text>
        <text x="200" y="154" font-size="7.2" opacity=".68">136 × 118 mm</text>
        <text x="200" y="71" font-size="6.8" letter-spacing="1.2" opacity=".8">TUCK TOP</text>
        <text x="200" y="243" font-size="6.6" letter-spacing="1.1" opacity=".82">BASE + TUCK</text>
        <text x="109" y="145" font-size="6.6" letter-spacing="1.1" opacity=".8" transform="rotate(-90 109 145)">SIDE / 46</text>
        <text x="291" y="145" font-size="6.6" letter-spacing="1.1" opacity=".8" transform="rotate(90 291 145)">SIDE / 46</text>
        <text x="322" y="145" font-size="5.4" letter-spacing=".8" opacity=".7" transform="rotate(90 322 145)">GLUE</text>
      </g>
      <g transform="translate(370 52)">
        <circle r="6" fill="none" stroke="#dfff57" stroke-width="1.4"/>
        <path d="M-10 0 H10 M0 -10 V10" stroke="#dfff57" stroke-width="1"/>
      </g>
      <text x="28" y="280" font-family="${MONO}" font-size="7" fill="#f4f0e6" opacity=".72">KESTREL STUDIO · PACKAGING</text>
      <text x="292" y="280" text-anchor="end" font-family="${MONO}" font-size="7" fill="#f4f0e6" opacity=".72">DASHED = FOLD</text>
      <g>
        <circle cx="316" cy="277" r="4.5" fill="#f4f0e6"/><circle cx="331" cy="277" r="4.5" fill="#ff6335"/><circle cx="346" cy="277" r="4.5" fill="#dfff57"/>
      </g>
    </svg>`;
  }

  function artFilm() {
    const u = artId();
    return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#080b26"/><stop offset=".55" stop-color="#1a31c9"/><stop offset="1" stop-color="#4d67ff"/>
        </linearGradient>
        <linearGradient id="${u}door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffd27a"/><stop offset=".55" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff4f2e"/>
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="url(#${u}sky)"/>
      <g fill="#f4f0e6">
        <circle cx="52" cy="62" r="2" opacity=".65"/><circle cx="84" cy="40" r="1.4" opacity=".5"/>
        <circle cx="328" cy="58" r="1.8" opacity=".6"/><circle cx="354" cy="86" r="1.2" opacity=".45"/>
        <circle cx="38" cy="112" r="1.2" opacity=".4"/>
      </g>
      <rect y="188" width="400" height="37" fill="#070a1d"/>
      <ellipse cx="200" cy="190" rx="104" ry="7" fill="#000" opacity=".35"/>
      <path d="M108 188 V102 A92 92 0 0 1 292 102 V188 Z" fill="#f1e8d5"/>
      <path d="M142 188 V124 A58 58 0 0 1 258 124 V188 Z" fill="url(#${u}door)"/>
      <circle cx="200" cy="144" r="22" fill="#ffe8a8" opacity=".95"/>
      <path d="M142 174 C164 162 184 176 200 170 C218 162 240 166 258 174 V188 H142 Z" fill="#221447"/>
      <circle cx="215" cy="162" r="5" fill="#160f33"/>
      <path d="M209 188 L211 167 H219 L223 188 Z" fill="#160f33"/>
      <path d="M144 188 H256 L334 225 H66 Z" fill="#ffb347" opacity=".18"/>
      <text x="24" y="26" font-family="${MONO}" font-size="7.6" font-weight="500" letter-spacing="1.4" fill="#f4f0e6" opacity=".78">KESTREL / A STUDY IN BLUE</text>
      <text x="376" y="26" text-anchor="end" font-family="${MONO}" font-size="7.6" letter-spacing="1" fill="#f4f0e6" opacity=".7">01:24</text>
    </svg>`;
  }

  function artVoice() {
    const heights = [12, 18, 26, 38, 52, 44, 30, 22, 34, 52, 68, 80, 64, 46, 36, 28, 40, 58, 76, 88, 72, 52, 38, 30, 24, 36, 50, 66, 82, 74, 56, 40, 30, 24, 36, 48, 60, 50, 38, 28, 20, 14, 10, 8];
    const bars = heights.map((height, index) => {
      const x = (30 + index * 7.55).toFixed(1);
      const y = (146 - height / 2).toFixed(1);
      const played = index < 15;
      return `<rect x="${x}" y="${y}" width="4" height="${height}" rx="2" fill="${played ? '#dfff57' : '#f4f0e6'}" opacity="${played ? 1 : 0.88}"/>`;
    }).join('');
    return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="voice-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1a2fcc"/><stop offset="1" stop-color="#2b48ff"/>
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#voice-bg)"/>
      <circle cx="34" cy="34" r="13" fill="none" stroke="#f4f0e6" stroke-opacity=".45"/>
      <path d="M31 27 L42 34 L31 41 Z" fill="#dfff57"/>
      <text x="56" y="38" font-family="${MONO}" font-size="8.5" font-weight="500" letter-spacing="1.1" fill="#f4f0e6">VOICE MEMO / LAUNCH IDEAS</text>
      <text x="372" y="38" text-anchor="end" font-family="${MONO}" font-size="8.5" fill="#f4f0e6" opacity=".8">02:41</text>
      ${bars}
      <path d="M28 212 H372" stroke="#f4f0e6" stroke-opacity=".28" stroke-width="1.2"/>
      <path d="M28 212 H160" stroke="#dfff57" stroke-width="1.8"/>
      <circle cx="160" cy="212" r="5.5" fill="#dfff57"/>
      <text x="28" y="234" font-family="${MONO}" font-size="8" fill="#f4f0e6" opacity=".72">0:54</text>
      <text x="372" y="234" text-anchor="end" font-family="${MONO}" font-size="8" fill="#f4f0e6" opacity=".72">-1:47</text>
    </svg>`;
  }

  const ART = {
    lisbon: artLisbon,
    porto: artPorto,
    studio: artStudio,
    invoice: artInvoice,
    receipt: artReceipt,
    moodboard: artMoodboard,
    msa: artMsa,
    notes: artNotes,
    logo: artLogo,
    packaging: artPackaging,
    film: artFilm,
    voice: artVoice
  };

  const artSvg = (asset) => ART[asset.art]();

  /* ---------- Hero: field, search and playback ---------- */

  const hero = $('.hero');
  const heroField = $('#hero-field');
  const heroForm = $('#hero-search');
  const heroInput = $('#hero-query');
  const heroGhost = $('#ghost-query');
  const heroStatus = $('#hero-status');
  const heroClear = $('#hero-clear');
  const heroHeroTries = $$('.hero-tries .suggest');
  const HERO_IDS = ['lisbon', 'invoice', 'voice', 'receipt', 'film', 'logo'];
  const HERO_QUERIES = ['sunset in Lisbon', 'invoice from March', 'blue logo drafts', 'the brand film'];

  heroField.innerHTML = HERO_IDS.map((id) => {
    const asset = ASSET_MAP[id];
    return `<button class="hero-card" type="button" data-asset="${asset.id}" style="--ratio: ${asset.ratio};" aria-label="Open ${escapeHtml(asset.title)}">
      <span class="hero-card__float">
        <span class="asset-frame">${artSvg(asset)}</span>
        <span class="asset-bar"><span class="asset-ext">${asset.ext}</span><span class="asset-file">${escapeHtml(asset.file)}</span></span>
      </span>
    </button>`;
  }).join('');

  const heroCards = () => $$('.hero-card', heroField);

  function setActiveSuggestion(buttons, query) {
    const normalized = normalize(query.trim());
    buttons.forEach((button) => {
      const value = normalize(button.dataset.query || button.dataset.demoQuery || '');
      button.classList.toggle('is-active', normalized.length > 0 && value === normalized);
    });
  }

  function applyHeroFilter(rawQuery, options = {}) {
    const query = rawQuery.trim();
    const tokens = tokenize(query);
    let matches = 0;
    heroCards().forEach((card) => {
      const asset = ASSET_MAP[card.dataset.asset];
      const match = tokens.length === 0 || matchesQuery(asset, tokens);
      if (tokens.length > 0 && match) matches += 1;
      card.classList.toggle('is-match', tokens.length > 0 && match);
      card.classList.toggle('is-dim', tokens.length > 0 && !match);
    });

    if (!query) {
      heroStatus.textContent = '6 pieces. Zero folders.';
      heroStatus.classList.remove('is-empty');
    } else if (matches === 0) {
      heroStatus.textContent = `Nothing here matches “${query}”.`;
      heroStatus.classList.add('is-empty');
    } else {
      heroStatus.textContent = `${matches} of 6 pieces match “${query}”.`;
      heroStatus.classList.remove('is-empty');
    }
    heroClear.hidden = !query || Boolean(options.auto);
    setActiveSuggestion(heroHeroTries, query);
  }

  const playback = {
    running: false,
    timer: null,
    phase: 'typing',
    index: 0,
    cursor: 0,
    ticks: 0,
    text: '',
    touched: false
  };

  function playbackTick() {
    if (!playback.running) return;
    if (document.activeElement === heroInput || heroInput.value.trim()) {
      stopPlayback();
      applyHeroFilter(heroInput.value);
      return;
    }
    const query = HERO_QUERIES[playback.index];

    if (playback.phase === 'typing') {
      playback.cursor = Math.min(playback.cursor + 1, query.length);
      playback.text = query.slice(0, playback.cursor);
      heroGhost.textContent = playback.text;
      heroForm.classList.add('has-ghost');
      applyHeroFilter(playback.text, { auto: true });
      if (playback.cursor >= query.length) {
        playback.phase = 'hold';
        playback.ticks = 0;
      }
    } else if (playback.phase === 'hold') {
      playback.ticks += 1;
      if (playback.ticks >= 17) {
        playback.phase = 'gap';
        playback.ticks = 0;
        heroGhost.textContent = '';
        heroForm.classList.remove('has-ghost');
        applyHeroFilter('', { auto: true });
      }
    } else if (playback.phase === 'gap') {
      playback.ticks += 1;
      if (playback.ticks >= 7) {
        playback.index = (playback.index + 1) % HERO_QUERIES.length;
        playback.cursor = 0;
        playback.text = '';
        playback.ticks = 0;
        playback.phase = 'typing';
      }
    }
  }

  function startPlayback() {
    if (reducedMotion || playback.running || playback.touched || heroInput.value.trim() || document.activeElement === heroInput) return;
    playback.running = true;
    playback.phase = 'typing';
    playback.index = 0;
    playback.cursor = 0;
    playback.ticks = 0;
    playback.text = '';
    heroStatus.setAttribute('aria-live', 'off');
    heroGhost.textContent = '';
    heroForm.classList.add('has-ghost');
    playback.timer = window.setInterval(playbackTick, 105);
  }

  function stopPlayback() {
    if (playback.timer) {
      window.clearInterval(playback.timer);
      playback.timer = null;
    }
    playback.running = false;
    heroGhost.textContent = '';
    heroForm.classList.remove('has-ghost');
    heroStatus.setAttribute('aria-live', 'polite');
  }

  function takeOverFromPlayback() {
    playback.touched = true;
    const ghostText = playback.running ? playback.text : '';
    stopPlayback();
    if (!heroInput.value.trim()) applyHeroFilter('');
    return ghostText;
  }

  heroInput.addEventListener('focus', () => {
    takeOverFromPlayback();
  });

  heroInput.addEventListener('input', () => {
    playback.touched = true;
    stopPlayback();
    applyHeroFilter(heroInput.value);
  });

  heroInput.addEventListener('search', () => {
    playback.touched = true;
    stopPlayback();
    applyHeroFilter(heroInput.value);
  });

  heroForm.addEventListener('submit', (event) => {
    event.preventDefault();
    playback.touched = true;
    const ghostText = playback.running ? playback.text : '';
    const query = heroInput.value.trim() || ghostText;
    stopPlayback();
    heroInput.value = query;
    applyHeroFilter(query);
  });

  heroClear.addEventListener('click', () => {
    playback.touched = true;
    stopPlayback();
    heroInput.value = '';
    applyHeroFilter('');
    heroInput.focus();
  });

  heroHeroTries.forEach((button) => {
    button.addEventListener('click', () => {
      playback.touched = true;
      stopPlayback();
      const query = button.dataset.query;
      heroInput.value = query;
      applyHeroFilter(query);
    });
  });

  heroField.addEventListener('click', () => {
    if (playback.running) takeOverFromPlayback();
  });

  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      hero.style.setProperty('--mx', x.toFixed(3));
      hero.style.setProperty('--my', y.toFixed(3));
    });
    hero.addEventListener('pointerleave', () => {
      hero.style.setProperty('--mx', '0');
      hero.style.setProperty('--my', '0');
    });
  }

  applyHeroFilter('');
  if (!reducedMotion) {
    window.setTimeout(() => {
      if (!playback.touched) startPlayback();
    }, 900);
  }

  /* ---------- Workspace demo ---------- */

  const mosaic = $('#mosaic');
  const demoInput = $('#demo-query');
  const demoForm = $('#demo-search');
  const demoClear = $('#demo-clear');
  const demoCount = $('#demo-count');
  const demoEmpty = $('#demo-empty');
  const demoEmptyCopy = $('#demo-empty-copy');
  const demoReset = $('#demo-reset');
  const demoTabs = $$('.demo-tab');
  const demoSuggestions = $$('.demo-suggestions .suggest');
  const CATEGORY_LABELS = { photos: 'photos', docs: 'documents', design: 'design files', media: 'audio and video' };
  const gallery = { query: '', filter: 'all' };

  mosaic.innerHTML = ASSETS.map((asset, index) => `<button class="asset-card" type="button" data-asset="${asset.id}" data-category="${asset.category}" style="--ratio: ${asset.ratio}; --i: ${index};" aria-label="Open ${escapeHtml(asset.title)}">
    <span class="asset-frame">${artSvg(asset)}<span class="asset-open">View <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></span>
    <span class="asset-info">
      <span class="asset-name">${escapeHtml(asset.title)}</span>
      <span class="asset-sub"><span>${escapeHtml(asset.type)} · ${escapeHtml(asset.dateShort)}</span><span>${escapeHtml(asset.size)}</span></span>
    </span>
  </button>`).join('');

  const galleryCards = () => $$('.asset-card', mosaic);

  function setDemoFilter(filter, updateTabs = true) {
    gallery.filter = filter;
    if (updateTabs) {
      demoTabs.forEach((tab) => {
        const active = tab.dataset.filter === filter;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-pressed', String(active));
      });
    }
  }

  function applyGallery(options = {}) {
    const query = gallery.query.trim();
    const tokens = tokenize(query);
    let visible = 0;

    galleryCards().forEach((card) => {
      const asset = ASSET_MAP[card.dataset.asset];
      const inCategory = gallery.filter === 'all' || asset.category === gallery.filter;
      const matches = tokens.length === 0 || matchesQuery(asset, tokens);
      const show = inCategory && matches;
      card.hidden = !show;
      card.classList.remove('is-in');
      if (show) {
        card.style.setProperty('--i', Math.min(visible, 10));
        visible += 1;
      }
    });

    mosaic.hidden = visible === 0;
    demoEmpty.hidden = visible !== 0;
    demoClear.hidden = !query;

    if (visible === 0) {
      const categoryText = gallery.filter === 'all' ? '' : ` in ${CATEGORY_LABELS[gallery.filter]}`;
      demoEmptyCopy.textContent = query
        ? `No file matches “${query}”${categoryText}. Try a place, a project, a colour or a feeling.`
        : `No files${categoryText} in here yet. Try another filter.`;
    }

    const isFiltered = query.length > 0 || gallery.filter !== 'all';
    demoCount.textContent = isFiltered
      ? `${visible} of ${ASSETS.length} files in view`
      : `${ASSETS.length} files in view`;

    setActiveSuggestion(demoSuggestions, query);

    if (!mosaic.hidden && options.animate !== false) {
      void mosaic.offsetWidth;
      galleryCards().forEach((card) => {
        if (!card.hidden) card.classList.add('is-in');
      });
    }
  }

  function setDemoQuery(query) {
    demoInput.value = query;
    gallery.query = query;
    setDemoFilter('all');
    applyGallery();
  }

  demoInput.addEventListener('input', () => {
    gallery.query = demoInput.value;
    applyGallery();
  });

  demoInput.addEventListener('search', () => {
    gallery.query = demoInput.value;
    applyGallery();
  });

  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    gallery.query = demoInput.value;
    applyGallery();
  });

  demoClear.addEventListener('click', () => {
    demoInput.value = '';
    gallery.query = '';
    applyGallery();
    demoInput.focus();
  });

  demoTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setDemoFilter(tab.dataset.filter);
      applyGallery();
    });
  });

  demoSuggestions.forEach((button) => {
    button.addEventListener('click', () => {
      setDemoQuery(button.dataset.demoQuery);
    });
  });

  demoReset.addEventListener('click', () => {
    demoInput.value = '';
    gallery.query = '';
    setDemoFilter('all');
    applyGallery();
    demoInput.focus();
  });

  $$('.footer-query').forEach((button) => {
    button.addEventListener('click', () => {
      setDemoQuery(button.dataset.footerQuery);
      const workspace = $('#workspace');
      workspace.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  setDemoFilter('all');
  applyGallery({ animate: false });
  window.requestAnimationFrame(() => {
    galleryCards().forEach((card) => {
      if (!card.hidden) card.classList.add('is-in');
    });
  });

  /* ---------- Step visual artwork and observers ---------- */

  $$('[data-art]').forEach((element) => {
    const asset = ASSET_MAP[element.dataset.art];
    if (!asset) return;
    if (element.classList.contains('drop-chip')) {
      element.insertAdjacentHTML('afterbegin', `<span class="art-fill drop-chip-art" style="aspect-ratio: 4 / 3;">${artSvg(asset)}</span>`);
    } else {
      element.innerHTML = `<span class="art-fill" style="aspect-ratio: ${asset.ratio};">${artSvg(asset)}</span>`;
    }
  });

  const stepVisuals = $$('.step-visual');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const stepObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-live', entry.isIntersecting);
      });
    }, { threshold: 0.35 });
    stepVisuals.forEach((visual) => stepObserver.observe(visual));
  }

  /* ---------- Lightbox dialog ---------- */

  const dialog = $('#asset-dialog');
  const dialogInner = $('#dialog-inner');
  let lastFocused = null;

  function openAsset(id) {
    const asset = ASSET_MAP[id];
    if (!asset) return;
    lastFocused = document.activeElement;

    dialogInner.innerHTML = `<button class="dialog-close" type="button" aria-label="Close file details">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
      <div class="dialog-art">
        <div class="art-box" style="--rw: ${asset.rw}; --rh: ${asset.rh}; aspect-ratio: ${asset.ratio};">${artSvg(asset)}</div>
      </div>
      <div class="dialog-info">
        <p class="dialog-type">${escapeHtml(asset.type)} · ${escapeHtml(asset.ext)} · ${escapeHtml(asset.size)}</p>
        <h2 class="dialog-title" id="dialog-title">${escapeHtml(asset.title)}</h2>
        <p class="dialog-desc">${escapeHtml(asset.description)}</p>
        <dl class="dialog-facts">
          <div class="dialog-fact"><dt>File</dt><dd>${escapeHtml(asset.file)}</dd></div>
          <div class="dialog-fact"><dt>Added</dt><dd>${escapeHtml(asset.date)}</dd></div>
          <div class="dialog-fact"><dt>Found under</dt><dd>${escapeHtml(asset.foundUnder)}</dd></div>
          <div class="dialog-fact"><dt>Folder path</dt><dd>None. As it should be.</dd></div>
        </dl>
        <div class="dialog-tags" aria-label="Tags">${asset.tags.map((tag) => `<span class="dialog-tag">${escapeHtml(tag)}</span>`).join('')}</div>
      </div>`;

    document.body.classList.add('dialog-open');
    if (!dialog.open) dialog.showModal();
    const closeButton = $('.dialog-close', dialogInner);
    if (closeButton) closeButton.focus();
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-asset]');
    if (!trigger) return;
    if (playback.running) stopPlayback();
    openAsset(trigger.dataset.asset);
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('.dialog-close')) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    dialogInner.innerHTML = '';
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
  });

  /* ---------- Header, mobile nav and active link ---------- */

  const header = $('#site-header');
  const menuToggle = $('#menu-toggle');
  const menuLabel = $('.menu-label', menuToggle);
  const navLinks = $$('.primary-nav a');

  function closeMenu() {
    header.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuLabel.textContent = 'Menu';
    document.body.classList.remove('menu-open');
  }

  menuToggle.addEventListener('click', () => {
    const open = !header.classList.contains('is-open');
    header.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open ? 'Close' : 'Menu';
    document.body.classList.toggle('menu-open', open);
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  });

  if ('IntersectionObserver' in window) {
    const navSections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    navSections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Signup form ---------- */

  const signup = $('#signup');
  const emailInput = $('#email');
  const signupRow = $('.signup-row', signup);
  const signupNote = $('#signup-note');
  const signupStatus = $('#signup-status');
  const signupButton = $('button[type="submit"]', signup);

  signup.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    signupRow.classList.remove('is-error', 'is-success');
    signupStatus.classList.remove('is-error', 'is-success');

    if (!valid) {
      signupRow.classList.add('is-error');
      signupStatus.classList.add('is-error');
      signupStatus.textContent = email
        ? 'That email looks a little lost. Try name@studio.com.'
        : 'Add an email and we’ll save your space.';
      emailInput.setAttribute('aria-invalid', 'true');
      emailInput.focus();
      return;
    }

    signupRow.classList.add('is-success');
    signupStatus.classList.add('is-success');
    signupStatus.textContent = 'You’re in. We saved you a quiet corner of the void.';
    emailInput.removeAttribute('aria-invalid');
    emailInput.readOnly = true;
    signupButton.disabled = true;
    signupButton.querySelector('span').textContent = 'Space reserved';
    signupNote.textContent = 'Five gigabytes, waiting for you. No folders included.';
  });

  emailInput.addEventListener('input', () => {
    if (!signupRow.classList.contains('is-error')) return;
    signupRow.classList.remove('is-error');
    signupStatus.classList.remove('is-error');
    signupStatus.textContent = '';
    emailInput.removeAttribute('aria-invalid');
  });
})();
