# Butter Awning Design System

**Reference for:** a warm retro-grocer coffee-club identity. Sun-faded paper, bright butter yellow, tomato red, ink-brown typography and constructed packaging art. Feels like a neighbourhood shop that opened in 1974 and still letterpresses its own bags. Playful, tactile, unhurried.

**Use when:** the brand sells a daily ritual, food, drink, community or physical goods and should feel sunny, human and a little nostalgic.

**Do not use for:** B2B software, luxury minimalism, anything cold, futuristic or high-pressure.

---

## 1. Visual DNA

| Trait | Expression |
| --- | --- |
| Base temperature | Sun-warmed paper (`#F5EADA`) with cream surfaces (`#FFF6E6`), never white |
| Colour blocking | Large flat section fills alternate paper, butter yellow, tomato red and ink brown. Each colour world has its own ink or cream text |
| Accent strategy | Butter is the optimism, tomato is the appetite, ink is the roast. Olive, sage, peach are stage colours for product art only |
| Typography | One expressive grotesk at regular weight in very large sizes; friendly geometric sans for reading; medium weight for labels |
| Shape language | Pills for actions, 26–28px radii for media and stages, awnings/scallops for section edges, arch-shaped hero imagery |
| Tactility | Paper grain overlay, packaging crimp seals, dashed tear lines, slightly rotated cards, offset colour backing behind photos |
| Illustration | Product packaging built in CSS (bag shapes, crimp pattern, motifs), simple bean/star/sun SVGs. Photography is warm, close, natural-light |
| Motion | Soft editorial lifts, clip-path photo reveals, slow tab swaps, small parallax on arch/pack, gentle card straighten on hover. Nothing snappy or techy |
| Personality | Relaxed, witty, generous. It never rushes you |

The signature move is **flat colour staged as a shop display**: a product illustration (coffee bag) sits on a round glow in a coloured "shelf" panel, and each flavour swaps the shelf, glow and bag colours as if sliding a new package into the window.

---

## 2. Design Tokens

```css
:root {
  /* Type */
  --font-display: "Bricolage Grotesque", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.02em;
  --display-tracking-xl: -0.02em;
  --display-stretch: 96%;
  --text-weight: 400;
  --label-weight: 500;

  /* Core palette */
  --paper: #F5EADA;
  --paper-deep: #E9D9C0;
  --cream: #FFF6E6;
  --butter: #F1C453;
  --tomato: #C43B22;
  --tomato-deep: #A92F1B;
  --tomato-dark: #7A180A;
  --ink: #24150E;
  --ink-soft: #433026;
  --muted: #5F4C3E;

  /* Product / illustration accents */
  --olive: #7F8F57;
  --sage: #B7C29B;
  --peach: #E8B48F;
  --sand: #D9C9B6;

  /* Lines */
  --line: rgba(36, 21, 14, 0.16);
  --line-dark: rgba(255, 246, 230, 0.18);

  /* Space rhythm */
  --gutter: clamp(20px, 4.2vw, 56px);
  --section-space: clamp(76px, 9vw, 136px);

  /* Motion */
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### Colour worlds

| Surface | Background | Primary text | Secondary text | Notes |
| --- | --- | --- | --- | --- |
| Paper | `--paper` | `--ink` | `--muted` / `--ink-soft` | Default. Hairline `--line` dividers. |
| Butter | `--butter` | `--ink` | `#4A372A` | Retail / club energy. Cream cards pop strongly on it. |
| Tomato | `--tomato` | `--cream` | cream at 0.72–0.8 or `--cream` | Rich, warm, graphic. Butter is the accent colour on tomato. |
| Ink | `--ink` | `--cream` | `--sand` / cream at 0.7 | Roastery / night. Butter and cream accent. |

- All text is warm: no pure black, no pure white. The darkest text colour is `--ink`, the lightest is `--cream`.
- Butter is always paired with ink text. Tomato panels use cream text and butter highlights. Cream text on tomato passes AA at 4.9:1; do not shrink body text below 0.95rem there.
- Use at most one accent hue beyond the surface base per component. Error text uses `--tomato-dark` on light surfaces.
- Selection: ink background, butter text. Focus: 3px ink outline offset 3px on light; on tomato/ink use cream or butter for the ring via section-specific override.

---

## 3. Typography

**Pairing:** Bricolage Grotesque (display) + Figtree (text). Self-host latin woff2.

| Role | Family | Weight / width | Size | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero display | Bricolage Grotesque | 400, width 96% | `clamp(4.4rem, 19.4vw, 17.5rem)` | 0.80 | -0.02em |
| Section headline | Bricolage Grotesque | 400, width 96% | `clamp(2.8rem, 5.6vw, 5.5rem)` | 0.94–1 | -0.02em |
| Feature headline | Bricolage Grotesque | 400, width 96% | `clamp(2.7rem, 5.1vw, 5rem)` | 0.94 | -0.02em |
| Package name | Bricolage Grotesque | 700 (inside packaging art only) | container-relative cqw | 0.9 | -0.02em |
| Tab / card title | Bricolage Grotesque | 400, width 96% | `clamp(1.35rem, 2.3vw, 2.3rem)` | 1.02 | -0.02em |
| Tasting-note statement | Bricolage Grotesque | 400 | `clamp(2.05rem, 3.3vw, 3.35rem)` | 1.05 | -0.02em |
| Pull quote | Bricolage Grotesque | 400 | `clamp(1.55rem, 2.35vw, 2.35rem)` | 1.12 | -0.02em |
| Card / member headline | Bricolage Grotesque | 400, width 96% | `clamp(2.2rem, 4vw, 3.9rem)` | 0.95 | -0.02em |
| Timer / stat number | Bricolage Grotesque | 400, tabular | `clamp(3rem, 4.2vw, 3.85rem)` | 1.0 | -0.02em |
| Lead paragraph | Figtree | 400 | `clamp(1.03rem, 1.3vw, 1.28rem)` | 1.5–1.6 | 0 |
| Body | Figtree | 400 | 17px (1.0625rem) | 1.6 | 0 |
| Button | Figtree | 500 | 0.96–1rem | 1.1 | 0 |
| Label / legend / chip | Figtree | 500 | 0.84–1rem | 1.2–1.5 | 0 |
| Small note | Figtree | 400 | 0.88–0.92rem | 1.4–1.5 | 0 |
| Wordmark | Bricolage Grotesque | 700 | 1.02–1.08rem, uppercase | 1 | +0.01em to +0.015em |

**Rules**

- Page headlines are never bold. Bricolage Grotesque at 400 with tight, soft width is the voice. Bold 700 is reserved for the wordmark and lettering printed on packaging illustrations.
- No italic headings, no coloured words, no split-font headlines. One family, one weight, one colour per heading.
- Headlines are sentence case, usually ending in a period: "Pick your Sunday." "Sundays, delivered." "See you on Sunday."
- Avoid uppercase on the page except the brand wordmark and the physical package lettering (both are brand marks/illustration). Never uppercase mini-labels above headings.
- Body copy stays generous (1.5–1.6 line height). Small labels use weight 500, not bold.
- Numerals on timers/prices use tabular numerals where alignment matters.

---

## 4. Shape and Surface

| Token | Value | Use |
| --- | --- | --- |
| Pill | 999px | Buttons, menu toggle, wordmark avatar-like controls |
| Panel / media | 26–28px | Photography frames, product stages |
| Card | 24px | Cream member card, story dialog |
| Control | 10–12px | Radio options, inputs, step rows, menu items |
| Arch media | `999px 999px 26px 26px` | Signature image container; offset colour backing sits 18px right/down |
| Scallop edge | 22px tall, 44px repeat | Section top transitions. Drawn with `radial-gradient(circle 22px at 50% 100%, <next section colour> 98%, transparent 100%) 0 0 / 44px 100% repeat-x` on a `::before` at `top: -21px` |
| Dashed tear line | `1.5px dashed rgba(36,21,14,.3)` | Paper ticket / membership card details |
| Step bar | 2px ink rule on a tab strip | Underline tab selection |

**Shadows**

```css
--shadow-card: 0 34px 60px -34px rgba(36, 21, 14, 0.55),
               0 2px 0 rgba(36, 21, 14, 0.06);
--shadow-pack: 0 30px 46px -20px rgba(36, 21, 14, 0.55),
               inset 0 -10px 18px -14px rgba(0, 0, 0, 0.35);
--shadow-dialog: 0 40px 90px -30px rgba(0, 0, 0, 0.6);
```

- Borders are warm and soft: 1.5px labels/inputs at 36–42% ink, hairlines at 16% ink on light and 18% cream on dark.
- **Paper grain:** fixed full-page overlay using inline SVG `feTurbulence fractalNoise` at `baseFrequency .82`, 2 octaves, 180px tile, `opacity .055`, `mix-blend-mode: multiply`, `pointer-events: none`. It should be barely visible but make flat colours feel printed.
- **Rotations:** only two — a resting card tilt (`rotate(-1.6deg)` straightens and lifts 4px on hover) and product bag tilt (`rotate(-2.8deg)` at rest, floating ±1.8deg with pointer). Everything structural stays square.
- **Colour offset backing:** signature image frame gets a solid tomato or accent shape offset 18px right/bottom on the same arch radii.

---

## 5. Components

### Buttons and links

- Pill buttons, min-height 50px, padding 14px 24px, Figtree 500, 1rem, icon gap 10px, 1.5px transparent border.
- **Ink button:** ink fill, cream text. Hover shifts to `--tomato-deep` (cream text stays), arrow slides 4px right.
- **Butter button:** butter fill, ink text. Hover shifts to cream. Used on tomato surfaces.
- Active scales to 0.98. Transition 0.25s colour, 0.3–0.35s transform with `--ease`.
- **Arrow links:** text with 1.5px bottom rule at 38% ink, 500 weight, arrow nudges. On dark/tomato, rule uses cream at 40%.
- **Wordmark lockup:** circular sunrise mark (sun arc under horizon line inside a 2px circle, small rays) + "SUNDAY CLUB" uppercase Bricolage 700. Mark rotates 18deg on brand hover over 0.6s.

### Packaging illustration (signature object)

Constructed in HTML/CSS, never an image:

- Outer `.pack`: width relative to stage (~47%), aspect ratio 0.7, container-type inline-size so internals scale in `cqw`.
- **Crimp top:** 90% width, 5.4% height, top corners 5px, repeating vertical stripe gradient mixing bag colour with ink.
- **Bag body:** 94.6% height below crimp, 4px top corners, 20px bottom corners, gradient light sheen on left 14% + shadow on right, flat `--pack-bg`, `--pack-ink` lettering.
- Contents in order: tiny brand lockup + wordmark, vertical side text ("SMALL BATCH · ROASTED TUESDAYS") rotated along the left edge, two-line flavour name in uppercase Bricolage 700, a simple flat icon motif (sun, steam waves, awning, moon) in accent colour, weight and "WHOLE BEAN" footer separated by a hairline.
- Per-flavour variables: `--stage-bg`, `--stage-glow`, `--stage-detail`, `--stage-bean-line`, `--pack-bg`, `--pack-ink`, `--pack-accent`. Transitions 0.55s so swapping a flavour morphs the window display smoothly.
- Stage: 28px radius, centred circular glow at 66% width behind the bag, two tilted bean/star SVGs in opposite corners, soft pack shadow.

### Tabs (flavour selector)

- Horizontal strip, top 2px solid ink rule; each tab has no fill, bottom 2px transparent border.
- Tab name in Bricolage 400 1.35–2.3rem + price in Figtree 500 0.95rem pushed right.
- Hover: cream at 45% tint. Selected: ink text, 2px ink bottom rule. Inactive: muted/soft ink.
- No pills, no boxes. Keyboard arrows move between tabs.
- During swap, content fades/translate 170ms out, 280ms in with `--ease`; detail notes and description reserve min-height to avoid jumping.

### Timer and step list

- Circular ring: 240 viewBox, r=104, 6px stroke. Track cream at 26%, progress butter with round caps, rotated -90deg. Progress offset updates linearly (0.25s linear).
- Center: tabular Bricolage 04:00 in ~3.85rem with small Figtree 500 status line (0.84rem, max 16ch).
- Step list: rows of 8px 10px padding, radius 10px; leading zero counters (`01`, `02`) in Figtree 500 0.82rem at 72% opacity. Active row gets `--tomato-deep` fill, 500 weight, butter counter. Completed counters turn butter.
- Timer controls: butter pill + plain text "Reset" button with underline on hover.

### Cards (member ticket)

- Cream surface, 24px radius, padding 24–40px, layered shadow, resting -1.6deg rotation that straightens on hover.
- Top row: tiny brand lockup left, Figtree 500 descriptor right in muted.
- Large blend name in Bricolage 400 up to 3.9rem; meta line in Figtree 1rem ink-soft; dashed tear rule; price in Bricolage 400 up to 4.8rem with "per box" in 0.96rem muted beside the baseline; footnote 0.92rem muted under a hairline rule.
- Works as a live preview of selections; `aria-live="polite"`, rotate stays intact during updates.

### Forms

- Group labels: Figtree 500 1rem, margin-bottom 11px; no uppercase.
- **Segmented radio cards:** two-column grid gap 10px or flex-wrap rows. Each option is a label pill-ish rectangle radius 12px, padding 13px 16px, 1.5px border at 36% ink, 500 weight 0.98rem, flex space-between for price. Hover: ink border + 42% cream tint. Checked: ink fill, cream text (price cream). No animation beyond a gentle 0.9s pulse ring on selection. Focus ring 3px ink on the visual span.
- **Email input:** cream fill, 1.5px border at 42% ink, radius 12px, padding 15px 16px, Figtree 400 1rem, placeholder #7B6755. Focus: ink border + 3px ink 16% ring. Invalid: 2px `--tomato-dark` border, Figtree 500 0.92rem message underneath.
- Submit row: ink pill + short 0.9rem note in `#4A372A`.
- Success state replaces the form with a brand mark, Bricolage headline, and Figtree confirmation; receives focus for screen readers and includes the entered email in a `<strong>` at weight 500.

### Dialog (journal story)

- Native `<dialog>`, width min(980px, 100vw - 32px), max-height calc(100svh - 32px), radius 24px, paper background, deep shadow, backdrop `rgba(36,21,14,.66)`.
- Split photo/content panel; close button is a circular border button, 36px, top-right of text column.
- Photo uses object-fit cover; text column scrolls; focus trap is native, Escape and backdrop click close, focus returns to trigger.

### Footer

- Ink surface, cream text, butter accents for headings and the large closing line in Bricolage 400 up to 8.2rem.
- Column headings are small butter Figtree 500 labels (not uppercase capsules); links cream/paper, underlined on hover with butter.
- Bottom rule cream at 15%; tiny colophon row.

---

## 6. Imagery and Illustration

- Photography is warm, naturally lit, close-cropped and lifestyle-real: hands around a cup, kettle pouring, roaster drum, burlap sack, breakfast table. No studio white cutouts, no cool blue grading.
- Apply CSS `filter` sparingly; the palette warmth comes from colour choice, not heavy sepia.
- Images sit in rounded shapes: arch top for hero, 26px radius for rectangular photos, full-bleed bleed allowed inside rounded dialog.
- Photo reveal on scroll: wrapper stays visible; image inside starts `clip-path: inset(0 0 100% 0)` with `scale(1.04)`, then reveals to `inset(0)` over 1.05s while scale eases to 1 over 1.3s. Delay siblings by 80ms.
- Illustration is flat and iconic: sunrise mark, coffee bean silhouette with a curved crease, steam squiggles, scalloped awning, crescent moon and sparkles. Line weight 2–7px scaled to size, rounded caps, single colour.
- Scalloped edges create an awning/canopy feel between flat colour blocks.

---

## 7. Motion

| Motion | Recipe |
| --- | --- |
| Ease | `cubic-bezier(0.22, 1, 0.36, 1)` everywhere |
| Hero headline rise | Each word is clipped in its own overflow wrapper; inner span translates from 112% to 0 in 1.05s; second word delayed 0.12s |
| Hero media entrance | Fade + translateY(24px) 1.1s, 0.26s delay |
| Scroll reveals | opacity 0 + translateY(24px) → visible, 0.8s opacity / 0.9s transform, delay via `--delay` custom property (stagger 60–120ms) |
| Photo reveal | clip-path inset + scale as above |
| Hero pointer parallax | Pointer position maps to -1…1; photo shifts ±7px, tomato backing ±5px in opposite direction, transitions 0.7s ease |
| Pack tilt | Pointer maps to stage tilt ±7px/±6px and ±1.8deg rotation, 0.4s ease; resets on pointer leave |
| Tab swap | 170ms fade/translate out, render, 280ms fade in; stage colours transition 0.55s |
| Card hover | rotate(-1.6deg) → rotate(0) translateY(-4px), 0.5s |
| Timer progress | stroke-dashoffset 0.25s linear |
| Dialog | Native modal + backdrop, no scale animation; content resets scroll |
| Reduced motion | `scroll-behavior: auto`; reveals appear immediately; animations/transitions to 0.01ms; clip-paths reset; parallax disabled |

Motion is slow and gentle: long durations (0.4–1.3s), soft expo-out easing, small travel distances (18–24px). No bounce, no elastic, no fast snappy UI.

---

## 8. Voice

- Warm, relaxed, lightly amused. Speaks like a friend behind the counter.
- Short sentences; each headline is a small complete thought with a full stop.
- Uses concrete sensory words: cocoa nib, dried cherry, brown sugar, sunny chair, warm pot.
- Invites without pressure: "Stay at the table. Sunday can spare the time." "Skip, swap or cancel any time."
- Avoids hype, jargon, exclamation marks and em dashes. Contractions welcome.
- Price and product facts are stated plainly, with no decorative badges or micro-labels.

---

## 9. Do / Don't

**Do**
- Use flat warm colour fields as the stage; place cream or paper objects and photography on them.
- Keep display type Bricolage 400, huge, sentence case, tracking -0.02em.
- Use pill buttons, 24–28px media radii, arched hero containers and scalloped transitions.
- Let one illustration object (the coffee bag) carry the brand's craft: crimp, sheen, label hierarchy, motif.
- Add the subtle paper-grain overlay to every screen.
- Keep photography warm and human; use clip-path reveals and small parallax for life.
- Give focus clear 3px rings and respect reduced motion.

**Don't**
- Don't use pure white, grey or cool-toned shadows.
- Don't bold page headings or mix fonts/colours inside one heading.
- Don't use uppercase eyebrow labels, badges, stats strips or decorative tags.
- Don't fill large areas with tomato text at small sizes; keep cream body copy generous.
- Don't use sharp corners on media or cards, thick black borders or hard offset neo-brutalist shadows.
- Don't add fast easing, bouncing, spinning loaders or marquees.
- Don't put multiple rotated objects in the same cluster; tilt is special.
- Don't use stock photos with blue/cold office tones.
- Don't use em dashes in copy.
