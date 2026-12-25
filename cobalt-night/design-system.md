# Cobalt Night Design System

**Reference for:** an electric, editorial-tech identity for a visual search workspace. Night-ink surfaces with a cobalt aurora, bone paper daylight sections, oversized regular-weight grotesk type, mono annotations and floating file specimens. Direct, visual and a little provocative. "Every file you've saved, finally in sight."

**Use when:** the product is a creative tool, AI search, file/asset workspace, media library or developer-adjacent app that should feel confident, fast and design-forward.

**Do not use for:** wellness, hospitality, luxury retail or slow editorial brands.

---

## 1. Visual DNA

| Trait | Expression |
| --- | --- |
| Base temperature | Two rooms: night ink `#0e0e11` with deep cobalt light, and warm bone paper `#f4f0e6`. Never neutral grey or pure white |
| Colour blocking | Ink → bone → electric blue (`#2845ff`) → bone → tangerine (`#ff6335`) → ink → lime (`#dfff57`) → ink. Saturated colour arrives as whole surfaces, not gradients |
| Accent strategy | Lime is the "action / found it" colour; blue is the depth and intelligence colour; tangerine is one loud interruption; mono chips carry technical texture |
| Typography | One humanist grotesk (Familjen Grotesk) at regular weight, very large and tightly tracked; IBM Plex Mono for tags, counts, captions and index-like notes |
| Shape language | Pills for header, buttons, search fields, chips; soft 14–16px cards for file specimens; 20–24px fields/dialogs; tiny 4px extension tags; one 6px "paper document" sheet |
| Depth | Deep soft black shadows on ink (floating cards), subtle lifted shadows on paper, a rare hard offset ink shadow on lime form states |
| Signature motifs | Dot grid fading with a mask; cobalt radial glow rising from below; giant bone wordmark; floating specimen cards with slight rotation; blue circle mark with a lime dot; capsule search bar with ghost-typed query and blinking caret |
| Imagery | Flat vector "asset art": landscapes with suns and waves, waveforms, film frames, logos, receipts, invoices, documents. No stock photography |
| Motion | Dimensional and springy: cards bob and parallax with the pointer, chips drop into slots, results settle in with overshoot, dialogs pop from 0.97 scale. Precise caret blink for typing |
| Personality | Sharp, candid, visually confident, zero fluff. Like a design engineer who removes one more step |

VOID works by **contrast of rooms**: dark, glowing, weightless space where files float and get found; bright bone paper where the argument is laid out plainly; one full cobalt room for the method; one tangerine shout; one lime doorway to sign up.

---

## 2. Design Tokens

```css
:root {
  /* Typography */
  --font-display: "Familjen Grotesk", system-ui, sans-serif;
  --font-text: "Familjen Grotesk", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;
  --display-weight: 400;
  --display-heavy: 600;          /* only for the giant VOID wordmark */
  --display-tracking: -0.02em;
  --display-tracking-xl: -0.02em;
  --text-weight: 400;
  --label-weight: 500;

  /* Night and paper */
  --ink: #0e0e11;
  --ink-soft: #1a1b22;
  --bone: #f4f0e6;
  --bone-light: #fbf8ef;
  --bone-deep: #e7e0d2;

  /* Electric accents */
  --blue: #2845ff;
  --blue-hover: #3e58ff;
  --blue-glow: rgba(40, 69, 255, 0.52);
  --tangerine: #ff6335;
  --lime: #dfff57;

  /* Text and lines */
  --muted-light: rgba(14, 14, 17, 0.64);
  --muted-dark: rgba(244, 240, 230, 0.68);
  --line-light: rgba(14, 14, 17, 0.14);
  --line-dark: rgba(244, 240, 230, 0.16);

  /* Rhythm */
  --content-max: 1280px;
  --section-space: clamp(84px, 10vw, 144px);

  /* Shape */
  --r-tag: 4px;
  --r-sheet: 6px;
  --r-field: 20px;
  --r-card: 14px;
  --r-frame: 16px;
  --r-signup: 18px;
  --r-dialog: 24px;
  --r-pill: 999px;

  /* Motion */
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-spring: cubic-bezier(0.2, 0.8, 0.2, 1.1);
  --ease-bob: cubic-bezier(0.45, 0.05, 0.55, 0.95);
}
```

### Colour worlds

| World | Background | Text | Secondary text | Accent |
| --- | --- | --- | --- | --- |
| Night / hero / security / footer | `--ink` `#0e0e11` | `--bone` | `rgba(244,240,230,.72)` | lime for focus and step numbers, blue glow, coral mark |
| Daylight | `--bone` `#f4f0e6` | `--ink` | `--muted-light` (64%) | blue for links/hover/active states, lime for CTA |
| Cobalt room | `--blue` `#2845ff` | `--bone` | bone at 0.78 | lime step numbers, bone cards |
| Tangerine interruption | `--tangerine` `#ff6335` | `--ink` | ink at 0.72 | ink avatar with lime initials |
| Lime doorway | `--lime` `#dfff57` | `--ink` | ink at 0.74 | ink button, blue hover |

- Never put pure white or black anywhere. Dark text is `--ink`, light text is `--bone`.
- Lime is the highest-priority action/found colour. Use it for one primary button or one full-bleed closing surface per screen, plus selection/focus on dark.
- Blue is both a full surface colour and an interactive light: hovers, active tab underline, link hover, matching outlines, caret.
- Tangerine appears as one full band and a few tiny brand marks; do not mix tangerine and lime in the same component except inside the logo mark.
- Selection: blue background, bone text. Focus ring: 2px blue on paper, 2px lime on ink/blue/dark surfaces, 2px ink on lime.

---

## 3. Typography

**Pairing:** Familjen Grotesk (display + text) + IBM Plex Mono (technical annotation).

| Role | Family | Weight | Size | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Hero headline | Familjen Grotesk | 400 | `clamp(2.55rem, 6vw, 5.65rem)` | 0.97 | -0.02em |
| Display section headline | Familjen Grotesk | 400 | `clamp(2.55rem, 5.5vw, 5.2rem)` | 0.98 | -0.02em |
| Step / statement headline | Familjen Grotesk | 400 | `clamp(2.4rem, 4.4vw, 4.1rem)` | 1.0 | -0.02em |
| Large quote | Familjen Grotesk | 400 | `clamp(1.9rem, 3.9vw, 3.7rem)` | 1.08 | -0.02em |
| Closing display | Familjen Grotesk | 400 | `clamp(3rem, 7.4vw, 7rem)` | 0.92 | -0.02em |
| Giant wordmark | Familjen Grotesk | 600 | `clamp(8rem, 29.5vw, 31rem)` footer `clamp(6rem, 28vw, 27rem)` | 0.72 | -0.02em |
| Card / asset title | Familjen Grotesk | 500 | 1.0–1.06rem | 1.25 | -0.01em |
| Lead / section intro | Familjen Grotesk | 400 | `clamp(1.05rem, 1.3vw, 1.15rem)` | 1.55–1.62 | 0 |
| Body | Familjen Grotesk | 400 | 16px base (paragraphs often 1.08–1.12rem) | 1.5–1.62 | 0 |
| Button / nav / tab | Familjen Grotesk | 500 | 0.95–1rem | 1.0–1.2 | -0.005em to 0 |
| Compare table statement | Familjen Grotesk | 400 / 500 (VOID column) | `clamp(1.05rem, 1.45vw, 1.32rem)` | 1.38 | -0.01em |
| Mono labels / suggestions / counts | IBM Plex Mono | 400–500 | 0.56–0.76rem | 1.2–1.5 | 0.01–0.1em; uppercase index labels use 0.09–0.1em |
| Mono buttons / tags | IBM Plex Mono | 500 | 0.65–0.75rem | 1 | 0.02em |

**Rules**

- Page headlines are Familjen Grotesk 400 only. No bold heading weights, no italics, no mixed-colour words. Confident scale replaces weight.
- Weight 600 is reserved for the VOID wordmark artwork and the footer wordmark.
- Use sentence case for headlines; a period at the end is encouraged ("Three moves. Then never file anything again.").
- Uppercase tiny mono is allowed for functional index labels (TRY, table headers, footer column names, extension tags) with 0.09–0.1em tracking. Never use uppercase body headings.
- IBM Plex Mono carries technical flavour: suggestions, counts, filenames, captions, keyboard-like notes, step numbers, footer colophon. Never set paragraphs in mono.
- Short labels and chips can be mono at 0.65–0.75rem; buttons remain Familjen Grotesk 500.
- Limit line length for lead copy to 32–40ch; long lines kill the punch.

---

## 4. Shape, Texture and Depth

### Radii

- Pills (999px): header capsule, all buttons, search field shell, suggestion chips, small overlay buttons, avatars.
- 14px: floating specimen cards and their inner float.
- 16px: asset frames in galleries.
- 20px: large search field, dialog artwork inner tiles.
- 18px: signup field shell.
- 24px: dialog inner container.
- 6px: privacy paper sheet (it should read as a document, intentionally sharper).
- 4px: file extension tags inside mono bars.

### Shadows and rings

```css
--shadow-float: 0 24px 50px rgba(0, 0, 0, 0.44);
--shadow-float-focus: 0 0 0 2px var(--ink), 0 0 0 5px var(--lime), 0 26px 60px rgba(0, 0, 0, 0.52);
--shadow-header: 0 12px 34px rgba(0, 0, 0, 0.18);
--shadow-card-hover: 0 22px 44px rgba(14, 14, 17, 0.18);
--shadow-dialog: 0 40px 100px rgba(0, 0, 0, 0.5);
--shadow-hard: 5px 6px 0 var(--ink);          /* lime form only */
```

- On ink surfaces, cards cast deep black shadows and feel suspended. On bone, shadows are restrained and only appear on hover.
- Borders are hairlines: cream at 15–16% on ink; ink at 14% on bone. Interactive fields use 1.5px solid ink.
- **Hard offset shadow is a rare joke**: only signup input focus/success on lime (5px 6px 0 ink). Never use it on buttons or cards elsewhere.

### Signature textures

1. **Dot grid:** radial dots of cream at 7.5% opacity, 1px, 32px grid on ink, masked to fade toward the bottom. On blue section visuals and dialog artwork, dots are cream at 10% on 24px grid. On paper, none.
2. **Cobalt aurora:** one huge elliptical radial glow below hero content, `rgba(40,69,255,.52)` centre → `.17` at 42% → transparent at 68%, width 130%, aspect 1.9, bottom -24%.
3. **Grain:** subtle `feTurbulence` noise at 5.5% opacity over dark hero only, 180px tile.
4. **Specimen art:** flat vector compositions in subject-derived palettes (sunset gradients, waveforms, logo sheets, receipts, film strips) shown inside bone-framed cards with mono file bars. They are stylised but recognisable artefacts.

---

## 5. Components

### Buttons and links

- Pill, min-height 48px (small 42px), padding 0 24px (small 20px), Familjen Grotesk 500 1rem, gap 10px, 1px transparent border, line-height 1. Hover arrow shifts 3px; active drops 1px.
- **Lime (`btn-lime`):** lime fill, ink text. Hover → bone fill. Primary CTA on ink/blue.
- **Ink (`btn-ink`):** ink fill, bone text. Hover → blue fill, stays bone. Primary on bone/lime.
- **Bone (`btn-bone`):** bone fill, ink text. Hover → lime fill. Primary on ink/blue secondary.
- **Text link:** weight 500 0.98rem with 1.5px current-colour underline; hover turns blue on light, lime on dark; arrow shifts 3px.
- On blue sections use bone or lime buttons, never blue buttons.

### Capsule header

- Fixed floating pill: top 16px, centred, max-width 1280px, height 62px, radius 999px, ink at 86% with 18px backdrop blur, 1px cream border at 15%, soft deep shadow.
- Left: blue circle mark (22px) with a 7px lime dot offset top-right, inside a subtle inset cream ring, plus "VOID" in Familjen Grotesk 500, +0.06em tracking, bone.
- Centre/right links: 0.94rem, cream at 72%, current/hover bone. Active lime CTA button sits flush right with 10px inner padding.
- On scroll links mark current with a small lime dot before the label at 4% lime tint; keep it functional.
- Mobile: same pill collapses; toggle shows "Menu" + two-line icon; menu reveals links in a bone panel.

### Search bar (hero and workspace)

- **Hero:** bone-light fill, radius 999px, padding 6px 6px 6px 22px, height 72px, soft shadow on ink; magnifier icon 22px ink at 70%, border 0. Input 1.04rem. Submit is blue pill 52px with bone text + arrow.
- Ghost typing: an absolutely positioned query text with a 2px blue caret blinking with `steps(1) 1s`; placeholder hidden while ghost is active.
- Suggestions: mono 0.75rem pill chips, 7px 13px padding, 1px cream border at 22%, transparent fill; hover lime border/text; active lime fill ink text. On paper variant chips use ink borders, active fill ink with bone text, hover blue.
- Meta/status line beneath: mono 0.72rem, cream at 50–65% on dark, muted on light.
- **Workspace search:** bone-light fill, 1.5px solid ink border, radius 20px, height 76px, padding 8px; focus-within draws a crisp focus ring. Clear button and submit are pill/square buttons inside.

### Specimen / file cards

- Floating card: bone fill, radius 14px, overflow hidden, deep shadow, rotated -7…+6deg, pointer parallax with depth variable, gentle bob loop (alternate, 6.5–8s, ±5–6px translate and ±0.8deg rotation).
- Layout: vector art frame (radius 13px top corners, object-fit cover) + bone mono bar 11px 12px with an ink 4px-radius extension chip (0.56rem, 500, +0.04em, bone text) and truncated filename (0.65rem, ink at 76%).
- **Matched state:** double ring ink + lime 2px/5px, raised 10px, scaled 1.07, no rotation, shadow deepens. Dimmed siblings drop to 22% opacity, 0.3 saturation, scale .94. A search prefill should resolve one card as the match.
- **Gallery asset card:** full-width in-flow, transparent wrapper; art frame with bone-deep backing, 16px radius, hover lifts 4px with shadow and `.asset-open` pill (bone, mono 0.67rem, "Open") sliding up 6px; beneath: title 1.06rem Familjen 500 + mono sub row 0.68rem muted. A subtle gradient at the frame bottom appears on hover.
- Hover always reveals the "Open" affordance; keyboard focus gives the same state.

### Tabs and selection rows

- Underline tabs: Familjen 500 0.98rem; inactive ink at 50%, hover ink; active ink with 2.5px blue underline scaling from left over 0.25s. Count in mono 0.66rem raised. No pills.
- Compare rows: top 1.5px ink rule, 1px hairlines between rows, mono uppercase headers 0.72rem at 0.09em; "The folder" column in ink at 50%, VOID column weight 500; row hover adds a 4.5% blue tint and turns the VOID text blue. Clean, no card.
- Step numbers: mono 0.8rem, +0.1em, lime on blue/ink, placed above the headline.

### Paper sheet (privacy / document)

- Bone sheet, 6px radius, padding 24–38px, subtle layered shadow, slightly rotated or straight; inside: mono micro-labels, family grotesk content, hairline dividers, a circular seal/stamp element in ink + lime. Reads like a physical document dropped onto the dark room.

### Quote band

- Full tangerine background, ink headline at `clamp(1.9rem, 3.9vw, 3.7rem)` regular weight; attribution block with 46px ink avatar carrying lime mono initials, name 500 1rem, role 0.86rem ink at 72%. No quotation-mark decoration; the large type is the quote.

### Forms (signup)

- Shell: transparent or bone-light, 1.5px solid ink border, radius 18px, padding 6px, flex input + ink pill button (min-height 54px, radius 12px inside the 18px shell).
- Focus-within: bone-light fill + 4px ink 13% ring + hard offset ink shadow (5px 6px 0).
- Error: pale coral background `#fff2ec`, ring `rgba(180,42,8,.22)`, message 0.92rem in `#8a1c04`.
- Success: bone fill + hard ink shadow, message ink weight 500.
- Note under field: mono 0.72rem at 64%.
- Input placeholder ink at 50%, 1rem.

### Dialog

- Transparent native dialog, max-width min(1080px, 100vw - 32px), inner bone container radius 24px, overflow hidden, shadow `0 40px 100px rgba(0,0,0,.5)`.
- Backdrop `rgba(8,8,12,.78)` + blur 10px. Open animation: opacity 0, translateY(16px) scale(.97) → none, 0.35s `cubic-bezier(.2,.8,.2,1)`.
- Left art pane: ink with 24px dot grid at 10%, dotted art tile with 12px radius and deep shadow. Right pane: bone, type label in mono 0.68rem uppercase, title Familjen 400 ~2rem, description, actions. Close: 44px circle, bone fill, hover inverts to ink.

### Footer

- Ink background, bone text; columns labelled in mono 0.68rem uppercase, +0.1em, cream at 48%; links 0.96rem cream at 86% with underline on hover.
- Giant bone VOID wordmark centered above the bottom bar at `clamp(6rem, 28vw, 27rem)`, weight 600, line-height 0.72.
- Bottom row mono 0.7rem cream at 50%, top hairline cream at 16%.

---

## 6. Typography of Illustration

- **Asset art** is flat vector: sunset landscapes (violet/orange gradients, layered hills, sun and water dashes, tiny birds), waveform tiles, logo sheets with grid marks, receipts with dashed edges and barcodes, film strips, document previews. Use 3–5 colours, no outlines, 1.5–2px stroke details.
- Palette for art draws from the core colours plus supporting sunset tones (violet #6b4bff, warm orange, peach) while the surrounding UI remains ink/bone/blue/lime.
- Art frames never carry captions on the image; metadata lives in a separate mono bar or info block below.
- No stock photography, no 3D renders, no glossy icons.

---

## 7. Motion

| Motion | Recipe |
| --- | --- |
| Primary ease | `cubic-bezier(0.2, 0.8, 0.2, 1)` for reveals, dialogs, results |
| Spring-ish pop | `cubic-bezier(0.2, 0.8, 0.2, 1.1)` / `1.2` for photo settle, tag pop, wordmark hover |
| Hero bob | `translateY(±5–6px) rotate(±0.8deg)`, 7.5s ease-in-out alternate, per-card duration 6.5–8s and negative delay to desync |
| Pointer parallax | Cards translate by pointer offset × depth × 1px (depth 14–20), rotate base tilt; 0.55s ease-out transition when pointer moves away |
| Match resolution | Matched card lifts 10px, scales 1.07, rings ink+lime; others fade/dim to 22% over 0.35s |
| Wordmark hover | Each letter of VOID lifts 0.03–0.065em, tilts -6…+4deg, turns lime, 0.45s spring |
| Ghost typing | Characters revealed sequentially; caret blinks `steps(1) 1s`; respects reduced motion by showing text instantly |
| Drop chip | Chip falls into slot with `chip-drop 6.6s cubic-bezier(.45,.05,.55,.95) infinite` (visual demo of drop action) |
| Result reveal | `result-in` / `stack-in` 0.85s spring from translateY + scale .96 |
| Gallery card hover | Frame lifts 4px over 0.35s, shadow grows, art scales 1.035 over 0.7s, gradient overlay fades in 0.35s, Open pill rises |
| Dialog | 0.35s fade + translateY(16) + scale(.97) → none; backdrop blur |
| Reduced motion | All decorative animations off; typing completes instantly; reveals static |

Motion is crisp and physical: 0.2–0.45s for feedback, 0.7–0.9s for entries, long idle float loops for atmosphere. Overshoot is welcome on arrival, never on exits.

---

## 8. Voice

- Candid, punchy, second person. Speaks in short declaratives and rule-of-three negatives.
- Frames the product as removing work: "No folders. No naming conventions. No lost files." "Drop it in. It's already home." "Three moves. Then never file anything again."
- Names user-visible concepts in plain nouns (the folder, VOID) and lets contrast do the persuasion.
- Helpful notes are terse and technical when needed: mono captions state counts and file types.
- No exclamation marks, no corporate hedging, no em dashes. A little wit is allowed through rhythm, not jokes.

---

## 9. Do / Don't

**Do**
- Alternate ink/glow rooms with warm bone daylight surfaces and single full-bleed colour rooms (blue, tangerine, lime) for rhythm.
- Let one giant regular-weight headline carry each section; use tight -0.02em tracking and sentence case.
- Use pills for anything you press or type into; use 14–16px rounded cards for files and visual assets.
- Animate file cards as physical objects: gentle bob, pointer parallax, slight rotation, deep shadows.
- Put technical metadata in IBM Plex Mono at small sizes with open tracking.
- Use the lime dot in a blue circle as the mark; use the blue/lime double ring for "found/matched".
- Keep the dot grid and aurora subtle and confined to dark surfaces.

**Don't**
- Don't set page headings bold (600/700) or uppercase; only the wordmark is heavy.
- Don't use gradients on buttons, text or large surfaces; gradients belong only inside illustration art and the blue glow.
- Don't use pure white, pastel SaaS blues, purple accents as primary, or grey cards.
- Don't apply hard offset shadows beyond the lime signup field.
- Don't mix tangerine and lime in a single component besides the logo mark.
- Don't add photography, glassy 3D icons, emoji or stock illustration.
- Don't overuse mono for paragraphs or labels longer than a line.
- Don't add bouncing exits or slow fades; feedback should feel immediate and tactile.
- Don't use em dashes in copy.
