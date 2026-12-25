# Paper Playground Design System

**Reference for:** a warm, playful collaborative-tool identity. A cream drafting table covered with bright sticky notes, live cursors, and candy-coloured interface chips. Friendly and tactile, never corporate.

**Use when:** the product is collaborative, creative or human-centred and should feel like a shared desk rather than enterprise software.

**Do not use for:** luxury, finance, heavy industry or anything that needs austerity.

---

## 1. Visual DNA

| Trait | Expression |
| --- | --- |
| Base temperature | Warm paper cream, never pure white page background |
| Surface logic | Paper (`--paper`) → card/board (`--surface`) → ink panels for contrast moments |
| Accent strategy | Saturated toy-box accents used as small area highlights and identity tags, not large gradients |
| Shape language | Soft rounded rectangles (10–22px), pills for controls, soft asymmetric "tag" radii for cursor labels and pins |
| Tactility | Slight rotations, soft long shadows, paper notes, stickers, dotted canvas grids, avatars with white rims |
| Illustration | Flat vector compositions, thick rounded shapes, hand-drawn sparkles, waves, stars and cursor arrows. No photography |
| Personality | Bright, welcoming, a little cheeky, human. Collaborators have names and colours |
| Motion | Springy settle-ins, tiny pops, bobbing floats, confetti on success. Never sharp or mechanical |

The signature move is **interface-as-desk**: canvas boards, cursors with name tags and draggable paper notes feel physical while the palette stays clean and modern.

---

## 2. Design Tokens

```css
:root {
  /* Type */
  --font-display: "Instrument Sans", system-ui, sans-serif;
  --font-text: "Instrument Sans", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, monospace;
  --display-weight: 500;
  --display-tracking: -0.02em;
  --display-tracking-xl: -0.02em;
  --text-weight: 400;
  --label-weight: 500;

  /* Colour */
  --paper: #F4EFE4;
  --surface: #FFFDF8;
  --ink: #17150F;
  --muted: #625C50;
  --dark-muted: #BEB6A5;
  --lime: #C8F169;
  --flame: #FF5C35;
  --sky: #5BB8FF;
  --pink: #FFA9D2;
  --sun: #FFCB47;
  --select: #2F62FF;
  --focus: var(--select);
  --line: rgba(23, 21, 15, 0.12);

  /* Supporting neutrals seen in surface recipes */
  --paper-deep: #EBE5D7;
  --canvas: #FBF9F4;
  --thread-paper: #FBF8F1;
  --warm-white: #F3EEE3;
  --input-border: rgba(23, 21, 15, 0.14);

  /* Motion */
  --ease: cubic-bezier(0.22, 0.8, 0.24, 1);

  /* Radii */
  --r-xs: 4px;
  --r-sm: 9px;
  --r-md: 10px;
  --r-control: 13px;
  --r-lg: 14px;
  --r-xl: 20px;
  --r-board: 22px;
  --r-pill: 999px;
}
```

### Colour usage

- **Paper** is the default canvas. **Surface** is for things that feel like objects placed on the desk (boards, notes, cards).
- **Ink** does three jobs: text, dark "night" sections, and primary filled controls.
- **Flame** is the primary action and selection accent: buttons, links underline, cursor tags, error states.
- **Lime** is the signature identity surface: large feature panels, callouts and success highlights. Ink text on lime, always.
- **Sky, pink, sun** are minority accents for collaborator identities, swatches, tags and illustration shapes. Never let all accents compete in one component.
- **Blue (`--select`) is reserved** for focus rings, text selection in inputs and interactive selection states. Do not use it decoration.
- **Muted** `#625C50` passes as secondary copy on paper and surface. `--dark-muted` is only for copy on ink.
- Contrast rule: `ink` text on `lime`, `flame`, `sky`, `pink` or `sun`; `paper` text on `ink`. Never white text on flame.

---

## 3. Typography

**Pairing:** Instrument Sans everywhere for voice, DM Mono for metadata. One family, many jobs.

| Role | Font | Weight | Size / notes |
| --- | --- | --- | --- |
| Hero display | Instrument Sans | 500 | `clamp(2.85rem, 5.4vw, 5rem)`, line-height 0.93, tracking -0.02em |
| Section heading | Instrument Sans | 500 | `clamp(2.2rem, 4vw, 3.4rem)` |
| Card / block title | Instrument Sans | 500 | `clamp(1.4rem, 2vw, 1.8rem)`, line-height 1.1, tracking -0.025em |
| Statement quote | Instrument Sans | 500 | `clamp(1.9rem, 3vw, 3rem)`, line-height 1.08, tracking -0.03em |
| Body | Instrument Sans | 400 | 16px base, line-height 1.5–1.62 |
| Lead paragraph | Instrument Sans | 400 | `clamp(1.02rem, 1.3vw, 1.16rem)`, line-height 1.56, muted colour |
| Control / button | Instrument Sans | 500 | 0.97rem, line-height 1 |
| Label / chip / tag | Instrument Sans | 600 | 0.62–0.78rem, line-height 1 |
| Wordmark | Instrument Sans | 600 | 1.42rem, tracking -0.035em, lowercase |
| Metadata / code | DM Mono | 400 / 500 | 0.58–0.9rem, tracking -0.02em, muted |

**Rules**

- Headlines stay at weight 500, normal case or sentence case. No all-caps hero slogans.
- In-mockup miniatures may use weight 600 at tiny sizes inside canvas illustrations; treat those as illustration, not document headings.
- Tight tracking belongs to large type only (max -0.05em inside miniature artwork). Document headings stay at -0.02em.
- Use DM Mono only for timestamps, counts, small labels, cursors metadata and editor artefacts. It should never carry a paragraph.
- Numbers and keyboard-like tokens feel good in DM Mono at 0.66–0.9rem.

---

## 4. Shape and Elevation

| Token | Value | Use |
| --- | --- | --- |
| Chip / small control radius | 9–10px | Share buttons, inputs inside mockups, small tags |
| Button radius | 13px (`btn-sm` height 42px), 14px (`btn-lg` height 56px) | All buttons |
| Card / note radius | 14–20px | Paper cards, thread panels |
| Board radius | 22px | Large canvas/application frames |
| Asymmetric tag radius | `4px 9px 9px 9px` or `3px 10px 10px 10px` | Cursor name tags, stickers, pinned notes |
| Pill | 999px | Follow bar, toast, tiny status chips, dock swatches |

**Shadows** are soft and directional, never harsh:

```css
--shadow-card: 0 22px 38px -24px rgba(23, 21, 15, 0.45);
--shadow-board: 0 42px 80px -38px rgba(23, 21, 15, 0.45),
                0 12px 26px -16px rgba(23, 21, 15, 0.18);
--shadow-lift: 0 10px 22px -14px rgba(255, 92, 53, 0.9);
```

- Borders are hairline: `1px solid var(--line)` or `rgba(23,21,15,.08)` interior dividers. No heavy outlines.
- Slight rotation is part of the language: `rotate(-0.7deg)` on callout cards, `rotate(.35deg)` on boards, `rotate(-1.6deg / 1.4deg)` on pinned notes. Keep within ±2deg and straighten or lift on hover.
- Brand / identity illustrations use sticker-like circles, starbursts, rounded blobs, `border-radius: 58% 42% 46% 54% / 52% 46% 54% 48%` and hand-drawn wavy lines.

---

## 5. Components

### Buttons

- **Primary:** `flame` background, ink text, radius 13px, height 42–56px, horizontal padding 18–24px, label weight 500, gap 10px for icon. Subtle warm shadow below.
  - Hover: invert to ink background / paper text, lift `translateY(-2px)`.
  - Active: `scale(.985)`, no lift.
- **Lime:** lime fill, ink text. Hover switches to paper and lifts.
- **Ghost:** transparent, 1.5px inset ring in `rgba(23,21,15,.24)`. Hover adds 6% ink tint and lifts.
- **Ink solid:** ink background, paper text (header CTA, share buttons, form sends).
- Icon arrows nudge 3px right on hover; down-arrows 2px down.
- Every transition uses `--ease`, 0.2–0.3s.

### Inputs and forms

- Light-surface input: white fill, 1px `rgba(23,21,15,.14)` border, 10px radius, height 38–48px, 0.82–1rem text.
- Focus: border `--select`, ring `0 0 0 3px rgba(47,98,255,.18)`.
- Composer pattern: dark pill/field shell (`#221F17` on dark sections) with generous padding 8px, radius 20px, input + solid button inside. Focus-within ring lime at 16% opacity, border lime.
- Error state: border `flame`, 15% flame ring, `shake .36s` animation. Error copy is short, flame-coloured, sits below the field.
- Placeholder: `#A69E8E` on dark fields, `#7C7567` on light fields.
- Success state: inline notification with lime-tinted background, 45% lime border, round lime check badge, 20px radius, enters with `msgIn`.

### Tags, chips and cursor labels

- Cursor name tag: coloured fill (`flame`, `sky`, `pink`, `lime` or `sun`), ink text, 0.69–0.72rem weight 600, asymmetric radius `4px 9px 9px 9px`, small shadow.
- Pins / badge avatars: 30–34px circles with pointed corner `border-radius: 50% 50% 50% 5px`, 2px surface border, slight rotation.
- Squircles for icons: 26–42px, radius 8–13px, ink or lime fill contrasting the parent.
- Presence avatars: 30px circles overlapping by -8px, 2px surface rim, coloured by person, initials in weight 600. Active raises 2px and gets an ink ring.

### Cards, boards and notes

- **Board / app frame:** surface fill, 22px radius, hairline border, layered board shadow, rotated 0.35deg. Interior chrome bar 1px hairline divider.
- **Light paper note:** surface fill, 18px radius, pinned rotation, soft shadow. Hover straightens slightly and lifts.
- **Dark note:** ink fill, paper text, dark muted secondary text, warm shadow.
- **Feature callout:** full accent fill (lime/sky/pink), ink text, 22px radius, optional -0.7deg rotation, soft shadow. Good for one key promise per view.
- **Panel elevation rule:** objects on the desk are allowed to tilt; controls inside them stay straight and aligned.

### Navigation

- Links: Instrument Sans 500, 0.95rem, relative underline 2px flame that scales from left on hover/focus.
- Header surface is translucent paper with `backdrop-filter: blur(16px)`; on scroll it gains a hairline bottom border and soft shadow.
- Mobile menu toggle: 44px square, 12px radius, 1px line border, two 2px bars that rotate into an X.
- No pill nav backgrounds. Current state is weight/contrast, not a filled chip.

### Feedback

- Toast: fixed pill, paper fill, ink text, 1px hairline border, soft deep shadow, enters from below with fade + translate.
- Focus: `:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }` Blue on paper, lime on ink sections.

---

## 6. Motion

```css
--ease: cubic-bezier(0.22, 0.8, 0.24, 1);
```

| Motion | Duration | Recipe |
| --- | --- | --- |
| Entry rise | 0.85s | `translateY(18px)` + fade → none, staggered 0.08–0.22s |
| Board settle | 1.05s | `translateY(18px) rotate(2.2deg)` → `rotate(.35deg)` |
| Hover lift | 0.2–0.3s | `translateY(-2px)`, shadow/colour shift |
| Icon nudge | 0.25s | arrow `translateX(3px)` |
| Tag pop | 0.22–0.32s | `translateY(6px) scale(.97)` + fade → none |
| Note drop | 0.4s | slight rotation settle from above then rest tilt |
| Float bob | 6.4–7.4s alternate | `translateY(±7px) rotate(±2deg)` for decorative cursors/stickers |
| Spin | 26–34s linear | slow rotation on decorative bursts/blobs |
| Confetti | 0.95s | small coloured rectangles burst out and fade, only after a successful submit |
| Error shake | 0.36s | translateX ±5px twice |

- Interactivity should feel like touching paper and toys: pop, tilt, lift, bounce.
- Decorative motion must pause under `prefers-reduced-motion: reduce`, and float loops are disabled there. Reveals become static.
- Never animate reading layout; animate entry and feedback.

---

## 7. Texture and Graphic Language

- **Dotted grids** everywhere: radial dots `1.1px` at 16–24px spacing, ink at 16–17% opacity, soft-masked radially to fade at edges. Used behind hero-like moments, boards and frames.
- **Flat stickers:** sunbursts, stars, squiggles, blobs, pins, paperclip-like shapes in pure brand colours, rotated a few degrees. They live behind or beside objects, never on top of text.
- **Illustration chrome:** fake cursors with arrow SVG and name tag; mini UI screenshots built from real HTML/CSS, with tiny type in container-query units.
- **No photography, no gradients as decoration, no glassmorphism beyond light header blur and dock translucency.**
- Backgrounds shift between paper, deeper sand (`#EBE5D7`) and ink for rhythm. Accent blocks (lime/pink/sky) are flat full-bleed or full-card areas.

---

## 8. Voice

- Short, warm, direct sentences. First person plural or direct address.
- Speaks like a thoughtful teammate: "Make it together." "No cloud required." "Start a canvas."
- Avoids enterprise jargon, hype adjectives and exclamation marks.
- Helptext is honest and specific: "Runs on your machine", "Free to start".
- Microcopy for surprises is playful but restrained (cursor names, tiny pin avatars).

---

## 9. Do / Don't

**Do**
- Keep the page base warm paper and let surface white sit on top as objects.
- Give each interactive element a clear hover state with lift or inversion.
- Use flame for primary action, lime for big identity moments, other accents sparingly.
- Use rotations only on decorative or floating objects, within ±2deg, and straighten on hover.
- Keep focus rings visible: blue on light, lime on dark.
- Use DM Mono for small factual metadata only.

**Don't**
- Don't use pure white `#FFF` or neutral grey page backgrounds.
- Don't apply gradients to text or buttons.
- Don't set headings heavier than 500 on real page content, or use uppercase display slogans.
- Don't fill large areas with flame; it is an accent, not a background.
- Don't stack multiple toy accents in one component.
- Don't use sharp 0px corners or thick black borders.
- Don't add photography; illustration and constructed UI are the imagery.
- Don't use em dashes in copy.
