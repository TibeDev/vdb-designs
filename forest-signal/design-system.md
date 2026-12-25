# Forest Signal Design System

**Reference for:** a calm, editorial operations-platform identity. Cream paper and deep forest green, one electric coral "signal" accent, precise mono labels, and believable product UI as the main visual. Warm enough to feel human, exact enough to feel trustworthy.

**Use when:** the product is B2B software, data-heavy, support, operations or infrastructure, and should feel composed and human rather than hyperactive or techno-blue.

**Do not use for:** consumer food, luxury fashion or playful social products.

**Scope note:** colour, surfaces, shapes, components and motion come from the PULSE V2 visual identity. Typography tokens, faces and scale come from the original PULSE (V1) system: Bricolage Grotesque, DM Sans and JetBrains Mono. Do not use the later condensed Sofia faces for this design system.

---

## 1. Visual DNA

| Trait | Expression |
| --- | --- |
| Base temperature | Warm paper cream (`#f4f0e7`), not white; forest green replaces generic black as the authority colour |
| Surface logic | Paper base → soft paper panels → forest-green dark product/console → full coral signal band for one decisive moment |
| Accent strategy | Single high-energy coral `#ff6a45` for signal, action and data emphasis. Mint, butter and soft coral are supporting tints only |
| Shape language | Mostly crisp small radii (7px buttons, 8px controls, 10px tiles, 12px inner panels), larger radii (16–24px) for floating panels and dark consoles |
| Line work | Hairline borders everywhere: ink at 13% on paper, cream at 14% on forest. No heavy outlines |
| Signature motif | The heartbeat / pulse trace: a thin coral line that draws in, plus a subtle coral wave as a watermark on the coral band |
| Imagery | Constructed product UI (dashboards, inbox panes, KPI tiles, schedules), flat vector marks and small chart graphics. No stock photography |
| Personality | Calm, candid, observant. "Less noise. More signal." |
| Motion | Restrained and directional: short lifts, unblurred fade-rise reveals, one-line pulse draw. No bounces, no confetti |

PULSE feels like a well-set annual report that happens to contain a live product. One loud coral moment is allowed per view; everything else earns attention through spacing, dark/light contrast and typographic hierarchy.

---

## 2. Design Tokens

### Colour

```css
:root {
  /* Paper and neutrals */
  --paper: #f4f0e7;
  --paper-soft: #fbf8f1;
  --sand: #e8e0d0;
  --sand-deep: #d6cab6;

  /* Ink and forest */
  --ink: #12201b;
  --ink-2: #35463f;
  --muted: #56665f;
  --forest: #102b24;
  --forest-2: #173a31;
  --forest-3: #1d493d;

  /* Signal and supporting tints */
  --signal: #ff6a45;
  --signal-bright: #ff8768;
  --signal-deep: #c94828;
  --signal-soft: #ffd7c9;
  --mint: #a8d5c3;
  --mint-soft: #d6e8df;
  --butter: #f0d58f;
  --butter-soft: #f7e9c6;

  /* Lines */
  --line: rgba(18, 32, 27, 0.13);
  --line-strong: rgba(18, 32, 27, 0.26);
  --line-light: rgba(244, 240, 231, 0.14);

  /* Dark-surface text */
  --on-forest: #f4f0e7;
  --on-forest-soft: #b6c8c1;
  --on-forest-muted: #9db5ac;
  --on-forest-faint: #8fa9a0;
  --signal-on-forest: var(--signal-bright);
}
```

### Type, spacing and motion

```css
:root {
  /* Typography: PULSE V1 faces */
  --font-display: "Bricolage Grotesque", "DM Sans", system-ui, sans-serif;
  --font-text: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", monospace;

  --display-weight: 650;        /* headings */
  --display-heavy: 800;         /* brand wordmark and giant display numerals */
  --display-tracking-h1: -0.052em;
  --display-tracking-h2: -0.047em;
  --display-tracking-h3: -0.032em;
  --display-tracking-num: -0.06em;
  --text-weight: 400;
  --text-medium: 500;
  --label-weight: 600;          /* buttons, links, labels in this system */

  /* Rhythm */
  --section-space: clamp(82px, 10vw, 144px);
  --gutter: clamp(20px, 4vw, 48px);
  --content-max: 1320px;

  /* Shape */
  --r-xs: 4px;
  --r-chip: 6px;
  --r-button: 7px;
  --r-control: 8px;
  --r-tile: 10px;
  --r-panel: 12px;
  --r-card: 18px;
  --r-console: 20px;
  --r-round: 999px;

  /* Elevation */
  --shadow-soft: 0 22px 50px -30px rgba(15, 23, 18, 0.35);
  --shadow-console: 0 55px 90px -42px rgba(11, 31, 26, 0.55),
                    0 0 0 1px rgba(18, 32, 27, 0.08);
  --shadow-float: 0 28px 50px -24px rgba(5, 20, 16, 0.55);

  /* Motion */
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --ease-draw: cubic-bezier(0.5, 0, 0.2, 1);
}
```

### Colour rules

- Paper `#f4f0e7` is the default page colour; `paper-soft` `#fbf8f1` is for quiet cards and light product panels. Never pure white as a page.
- Forest `#102b24` is the contrast moment: footer, proof/quote sections, featured pricing, the main console. Forest-tinted panels (`#123128`, `#173a31`, `#0a201a`) layer inside the console.
- Coral `--signal` is used for: heartbeat line and logo mark, primary emphasis CTA option, data highlights, positive/negative deltas as appropriate, the full-bleed signup band, one small unit in large statistics.
- Coral text on paper fails AA at small sizes; use `--signal-deep` for small coral text on light backgrounds, or coral only as graphic/background with ink text on it.
- Mint is the "good" colour: check circles, chart fills, highlighted integration items. Butter and soft signal are occasional warm tints.
- On dark forest, body copy uses `#b6c8c1` or `#9db5ac`, never pure white. Headlines use `--paper`. Coral highlights shift to `--signal-bright`.
- Selection: ink background with paper text. Focus ring: forest on light, paper or signal on dark.

---

## 3. Typography (from original PULSE)

Load Bricolage Grotesque variable (optical size + weight, 200–800), DM Sans variable (opsz + weight, 400–700) and JetBrains Mono 400/500/600. Self-host or load from Google Fonts; never fake weights.

| Role | Family | Weight | Size | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| H1 | Bricolage Grotesque | 650 | `clamp(3.1rem, 6.4vw, 6.15rem)` | 0.92 | -0.052em |
| H2 | Bricolage Grotesque | 650 | `clamp(2.35rem, 4.7vw, 4.4rem)` | 0.98 | -0.047em |
| H3 | Bricolage Grotesque | 650 | `clamp(1.4rem, 2vw, 1.9rem)` | 1.12 | -0.032em |
| Hero / feature display | Bricolage Grotesque | 650 | `clamp(2.8rem, 6.4vw, 6.3rem)` | 0.90 | -0.05em |
| Giant statistic | Bricolage Grotesque | 800 | `clamp(3rem, 5vw, 4.9rem)` | 0.85 | -0.06em |
| Card / stat number | Bricolage Grotesque | 650–700 | 1.3–1.8rem | 1.0–1.1 | -0.04em |
| Brand wordmark | Bricolage Grotesque | 800 | 1.2–1.3rem, uppercase | 1 | +0.015em to +0.07em |
| Lead paragraph | DM Sans | 400 | `clamp(1.05rem, 1.35vw, 1.24rem)` | 1.55 | 0 |
| Body | DM Sans | 400 | 16px | 1.55–1.65 | 0 |
| Button | DM Sans | 600 | 0.9–0.95rem | 1 | -0.01em |
| Link with arrow | DM Sans | 600 | 0.97rem | 1.2 | 0 |
| Small label / colophon | DM Sans | 500 | 0.75–0.86rem | 1.4 | 0 |
| Mono metadata | JetBrains Mono | 400–500 | 0.6–0.8rem | 1.2–1.4 | 0.05–0.08em for caps |
| Mono emphasis | JetBrains Mono | 500–600 | 0.76–0.9rem | 1.2 | 0 |

**Rules**

- Every document headline is Bricolage Grotesque 650, sentence case (or uppercase only in the wordmark/condensed brand lockup), ink colour, one colour per heading. No selective italics, no coloured words.
- Keep tight tracking for large type only. Never apply `-0.05em` below 2rem.
- `800` is reserved for the brand mark and oversized numeric statements, not for body headings.
- All-caps is reserved for tiny mono metadata labels (dates, sections in the footer, KPI tags) at 0.6–0.8rem with open tracking. Do not use uppercase display slogans.
- JetBrains Mono only appears on app/data artefacts: dates, timestamps, counts, table metadata, micro-chart labels. It never carries body copy or marketing headlines.
- DM Sans body colour: `--ink-2` or `--muted` for secondary paragraphs; `--ink` for primary.

---

## 4. Shape, Elevation and Line

- **Radius scale:** 6px chips → 7px buttons → 8px controls → 10px tiles → 12px inner panels → 18px cards/plans → 20–24px outer panels/consoles. Pills (`999px`) are only for tiny counters, check marks and avatars.
- **Borders:** 1px hairlines. `--line` on light, `--line-light` on forest. Stronger 1px `--line-strong` outlines ghost buttons. Featured panels use a forest border by filling the whole surface forest.
- **Shadows:** long, soft, low-opacity cool-black shadows, always offset downward. Product consoles can carry the deepest shadow; light cards use `--shadow-soft` or no shadow at all.
- **Floating card:** small light `paper-soft` card with 14px radius, hairline border, `--shadow-float`, optional tiny bar chart with sand bars and one coral bar.
- **No thick borders, no hard offset shadows, no glassmorphism except the sticky header (paper at 90% + blur 16px).**
- **Graphic motifs:** a thin (2–3px) polyline pulse/heartbeat path in coral with rounded caps, sometimes as a transparent ink watermark at 15% on coral bands; dot grids or radial gradient glows only as very subtle forest-on-forest circles behind proof sections; simple 3px rounded bar charts.

---

## 5. Components

### Buttons

- Base: inline flex, gap 10px, padding 15px 24px, radius 7px, DM Sans 600, 0.95rem, line-height 1, tracking -0.01em. Hover lifts `translateY(-2px)` for 0.2s, active resets.
- **Primary (ink):** ink fill, paper text. Hover shifts to `--forest-2` with a soft downward ink shadow.
- **Signal:** coral fill, ink text. Hover brightens to `--signal-bright`. Use once per view.
- **Ghost:** transparent, 1px `--line-strong`, ink text. Hover gains 6% ink tint.
- **On dark:** paper fill, ink text. Hover to `#fffaf0`.
- **Outline light (dark surfaces):** transparent, cream border at 32%, paper text. Hover cream tint at 8%.
- **Small:** padding 11px 18px, 0.9rem. **Block:** full width.
- **Link with arrow:** DM Sans 600, 0.97rem, 4px bottom padding, 1px underline at `--line-strong`; on hover gap grows from 9px to 15px and underline darkens. On dark surfaces underline is cream at 35%.

### Form controls

- Inputs: `paper-soft` or paper fill, 1px `--line-strong`, radius 8px, min-height 44–48px, padding 0 14px, DM Sans 400 0.95rem. Placeholder `--muted` at 70%.
- Focus: border ink/forest, 3px ring at low opacity, always visible; never remove outline without replacement.
- Select / date / filter chips: radius 8px, mono 0.74rem for values, icon 14px.
- Validation: inline message under field, 0.82rem, `--signal-deep` on light; error border `--signal-deep`; no red shake.
- Check list marks: 17px mint circle with a tiny ink check SVG.

### Navigation

- Sticky top bar, height 76px, transparent over the hero; on scroll paper at 90% with 16px blur and a 1px bottom hairline.
- Links DM Sans 500, 0.94rem, `--ink-2`; current/hover becomes `--ink` and a 2px ink underline scales from left in 0.25s.
- Brand lockup: coral pulse mark (5 rounded bars, two at 45% opacity) + "PULSE" in Bricolage Grotesque 800 uppercase with +0.075em tracking. On dark, brand text becomes paper.
- Mobile toggle: 44px square, 8px radius, 1px `--line-strong`, two 18px bars that rotate into an X.
- Footer links: 0.94rem `#e3ece8`; column headings are mono 0.7rem uppercase with +0.07em tracking in `#8fa9a0`. Hover shifts links to `--signal-bright`.

### Product panels (constructed UI)

Two surface families:

1. **Light panel** (`paper-soft`, hairline, radius 16px, soft shadow): header with tiny mono kicker (0.62rem, uppercase optional), a DM Sans 500 title (0.98rem), optional small outlined option chip (radius 6px, 0.69rem). Contains 2-up mini tiles: 1px `--line`, 10px radius, `--paper` fill, label 0.7rem muted, value Bricolage 700 1.45rem tight, delta 0.68rem in green `#1e6a55` or risk `#b54126`.
2. **Dark console panel** (forest fill `#102b24`, radius 20px, hairline highlight ring, deep shadow): rail `#0a201a` with 8px active nav rows, tiny coral mono count badges, mint workspace squircle; main `#123128` with mono date, heading 1.55rem, pill-ish range control (8px radius, 14% cream border); KPI cards `#173a31`, radius 12px, 8% cream border, label 0.7rem `#9db5ac`, value Bricolage 700 1.8rem tight, delta mint; charts in coral/mint/butter; mint avatars.

Keep numbers credible and tabular. Every mock UI uses the same tokens as the page, never clip-art screenshots of unrelated colours.

### Cards and plans

- Standard card: `paper-soft`, 18px radius, 1px `--line`, padding 24–34px, no shadow.
- Featured card: forest fill, paper text, soft deep shadow. Supporting copy shifts to `#b6c8c1` / `#9db5ac`.
- Stats: large Bricolage display number with coral unit/percent at half size and baseline raised; label below or above in 0.8rem muted; top hairline rule.
- Quote: Bricolage 500, `clamp(1.65rem, 3.1vw, 2.85rem)`, line-height 1.16, tight tracking; attribution avatar 42px with paper/ink role text.
- Tables: top 1px strong rule, row hairlines, header in Bricolage 650 1.05rem, body 0.9rem, generous 15–18px vertical padding, no zebra striping.

### Coral band

- Full coral `--signal` background, ink text, radius 0, optional giant 130px-tall ink pulse polyline at 15% opacity along the bottom.
- Headline Bricolage 650 up to 6.3rem, line-height 0.9. Paragraph in ink at 80%.
- All buttons inside use ink fill / paper text or transparent with ink border. No paper or white buttons on coral, no coral buttons on coral.

### Feedback and motion

- Scroll reveal: `opacity 0 → 1`, `translateY(24px) → 0`, 0.7–0.75s using `--ease`. Stagger siblings lightly; never bounce.
- Hero pulse line: `stroke-dashoffset` draw over 1.9s with `--ease-draw`, 0.25s delay.
- Hover transitions 0.2–0.25s on transform, colour, border and gap. Arrow links expand gap; buttons lift 2px.
- No parallax, no floating loops, no confetti. At most one drawn line and one reveal per screen.
- `prefers-reduced-motion`: show pulse fully drawn, reveals static.

---

## 6. Graphic Language

- **Logo:** five vertical rounded bars of varying heights forming a stylised pulse, coral on light, paper or coral on dark.
- **Pulse trace:** single thin polyline, soft spikes, flat baseline; used in hero as live drawing and on coral bands as ghost watermark.
- **Charts:** rectangular bars with 3px top corners, sand/coral/mint palette, no gradients. Rings/donuts use thin strokes and mint/butter/signal segments.
- **Icons:** 1.5–1.8px rounded stroke line icons, 14–18px inside product UI, 20–24px in lists. No filled icon sets.
- **Photography:** none. The "imagery" is realistic product UI and flat vector diagrams.
- **Textures:** no noise, no paper grain. Calmness comes from flat warm colour and generous space.

---

## 7. Voice

- Plain, observant, quietly confident. Short declaratives.
- Prefers concrete numbers and nouns ("Every conversation. Every metric. One pulse." / "Works alongside Zendesk, Intercom, Salesforce and 40+ tools.").
- Never uses exclamation marks, hype, or "revolutionary". Sounds like a senior support lead who respects your time.
- Labels are terse: "Book a demo", "Take the product tour", "SLA risk", "Waiting now".
- Avoid em dashes. Use periods or commas.

---

## 8. Do / Don't

**Do**
- Start with warm paper and ink; earn dark forest panels as moments of authority.
- Keep one coral signature per screen: the pulse line, a signal button, or the coral band.
- Use white-ish `paper-soft` cards with 1px lines and small radii for everyday UI, reserving 18–24px radii for larger wrappers.
- Build believable product UI from real HTML/CSS with mono metadata and tight Bricolage numerals.
- Keep headings Bricolage 650, tight, sentence case, single colour.
- Use DM Sans for every reading/interface sentence; reserve JetBrains Mono for data crumbs.
- Give keyboard focus a clear forest or coral ring.

**Don't**
- Don't use blue/purple gradients, glows or neon.
- Don't use pure white, cold greys, or stark black `#000`.
- Don't use the later narrow condensed display face; this system's voice is Bricolage Grotesque 650.
- Don't use radius 999px for buttons; pills are for counters, avatars and checks only.
- Don't stack coral text on coral or mint on mint.
- Don't add large drop shadows to small cards or use multiple shadow depths in one component.
- Don't use photography, fictional people portraits, or cartoon illustrations.
- Don't over-animate; idle loops and bouncing entries break the calm.
