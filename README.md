<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/logo-light.svg">
    <img src="assets/logo-light.svg" alt="vdb-designs logo" width="236">
  </picture>
</p>

<p align="center">Four reusable design systems, each with the actual site it came from.</p>

<p align="center">
  <a href="https://tibedev.github.io/vdb-designs/">Live gallery</a> ·
  <a href="#designs">Designs</a> ·
  <a href="#whats-in-a-design-system">What's inside</a>
</p>

Four standalone visual identities pulled from earlier skill-built websites. **Every design and every site in this repo was made by AI agents** as part of an agent skill design test. Each system captures the style, not the layout: tokens, type, colour, shapes, components, motion and voice that another agent can apply to a completely different product. Open the [live gallery](https://tibedev.github.io/vdb-designs/) to pick a design and browse the real site it came from.

## What you get

- **Four independent design systems.** Paper Playground, Forest Signal, Butter Awning and Cobalt Night each live in their own folder with a complete `design-system.md`.
- **The actual sites, not recordings.** Every folder ships the real static site under `site/`, so you can click through the components and interactions yourself.
- **One gallery page.** A small selector at the repo root, styled after the portfolio, opens any of the four sites.
- **Readable design systems.** Each design system link opens a viewer page with the rendered markdown, plus buttons to copy it, download the `.md` or open it on GitHub.
- **Copy-paste tokens.** Every document opens with ready-to-paste CSS custom properties for type, colour, spacing, radii, shadows and easing.
- **Component recipes.** Buttons, forms, cards, navigation, dialogs and feedback states are specified with values and interaction rules.
- **No layout blueprints.** The docs describe visual DNA and reusable styling rules, not how to rebuild the original pages.
- **Made by AI agents.** Every design system and included site was created by AI agents, then reviewed and assembled by hand.

## Designs

| | |
| --- | --- |
| [![Paper Playground hero](paper-playground/poster.jpg)](https://tibedev.github.io/vdb-designs/paper-playground/site/) | [![Forest Signal hero](forest-signal/poster.jpg)](https://tibedev.github.io/vdb-designs/forest-signal/site/) |
| **Paper Playground**<br>Warm paper desk, candy accents, live cursors and sticky-note play.<br>[Open site](https://tibedev.github.io/vdb-designs/paper-playground/site/) · [Design system](paper-playground/design-system.md) | **Forest Signal**<br>Cream paper, forest green and one coral signal for calm operations products.<br>[Open site](https://tibedev.github.io/vdb-designs/forest-signal/site/) · [Design system](forest-signal/design-system.md) |
| [![Butter Awning hero](butter-awning/poster.jpg)](https://tibedev.github.io/vdb-designs/butter-awning/site/) | [![Cobalt Night hero](cobalt-night/poster.jpg)](https://tibedev.github.io/vdb-designs/cobalt-night/site/) |
| **Butter Awning**<br>Paper, butter and tomato colour blocks, scalloped awnings and packaging art.<br>[Open site](https://tibedev.github.io/vdb-designs/butter-awning/site/) · [Design system](butter-awning/design-system.md) | **Cobalt Night**<br>Ink and cobalt night, bone daylight rooms, floating file cards and mono notes.<br>[Open site](https://tibedev.github.io/vdb-designs/cobalt-night/site/) · [Design system](cobalt-night/design-system.md) |

Click a poster to open the live site.

## What's in a folder

```text
paper-playground/
├── design-system.md   # tokens, typography, colour, components, motion, voice
├── site/              # the actual static website
└── poster.jpg         # preview screenshot
```

Every `design-system.md` is standalone and follows the same shape:

- Visual DNA and when to use it
- Design tokens: type, colour, spacing, radii, shadows, motion
- Typography scale with family, weight, size, line height and tracking
- Colour worlds and contrast rules
- Shape, texture and elevation recipes
- Component guidelines and states
- Animation style with exact values
- Voice and do/don't rules

## Using one

1. Open the folder for the style you want.
2. Copy the token block into your project's global stylesheet.
3. Read the typography, colour and component sections before building.
4. Generate new layouts freely; keep the visual rules intact.

## Credits

Created by Tibe Van den Brande (TibeDev) as part of an agent skill design test. Every design system and source site was made by AI agents. The gallery page follows the style of [tibedev.github.io](https://github.com/TibeDev/tibedev.github.io); the four included sites are static builds served with GitHub Pages. Fonts named in the documents are open source under the SIL Open Font License.
