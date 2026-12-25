# Sunday Club

Static one-page site for Sunday Club, an independent specialty coffee club. No build step, no dependencies, no backend.

## Run

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## What is here

| Path | Purpose |
| --- | --- |
| `index.html` | Semantic markup: header, hero, blends, ritual, sourcing, journal, club, footer, story dialog. |
| `styles.css` | Design tokens, layout, packaging art, motion, responsive rules. |
| `script.js` | Blend tabs, brew timer, journal dialog, club form and member card, mobile menu, scroll reveals, pointer parallax. |
| `assets/fonts/` | Self-hosted latin woff2 files: Bricolage Grotesque (display) and Figtree (text), both SIL Open Font License. |
| `assets/img/` | Compressed Unsplash photos, see credits below. |

## Interactions

- Blend tabs support click and arrow, Home and End keys. Each blend swaps notes, specs, price, stage colours and CSS-built packaging.
- "Start with this blend" selects that blend in the club form, updates the member card and scrolls to the club section.
- Brew timer runs a 4:00 countdown with step highlights, pause, reset and restart.
- Journal notes open in a native `<dialog>` with Escape and backdrop close and focus return.
- Club form validates the email on the client and swaps to a confirmation panel. It is a front-end simulation: nothing is sent or stored.
- Motion respects `prefers-reduced-motion`.

## Asset credits

Photos from Unsplash (Unsplash License), fetched from `images.unsplash.com`:

| File | Unsplash photo ID |
| --- | --- |
| `hero.jpg` | `photo-1495774856032-8b90bbb32b32` |
| `ritual.jpg` | `photo-1442512595331-e89e73853f31` |
| `roaster.jpg` | `photo-1511537190424-bbbab87ac5eb` |
| `sack.jpg` | `photo-1524350876685-274059332603` |
| `journal-second-cup.jpg` | `photo-1506084868230-bb9d95c24759` |
| `journal-rest.jpg` | `photo-1509785307050-d4066910ec1e` |
| `journal-window.jpg` | `photo-1485808191679-5f86510681a2` |

Brand copy, packaging art and product details are fictional placeholders for this design.

## Notes for production

- Wire the club form to a real endpoint; right now submit only shows a local success state.
- Replace the fictional address, email, opening hours and farm table with real details.
- No cart or checkout flow exists; prices are display only.
