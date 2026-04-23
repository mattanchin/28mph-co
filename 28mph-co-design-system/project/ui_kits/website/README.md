# Website UI Kit — 28mph & Co.

A high-fidelity recreation of the 28mph.com marketing site per `uploads/design-spec.md` and `uploads/content.md`. Dark by default, single green accent, generous spacing, left-aligned type.

**Source of truth:** the markdown briefs — no Figma or codebase was provided. Components here follow the spec literally.

## Files

- `index.html` — interactive click-through across Home / About / Method / Services / Contact
- `Nav.jsx` — fixed top nav with blurred scroll state
- `Footer.jsx` — three-column footer
- `Hero.jsx` — dark hero with animated Manhattan grid background
- `SectionLabel.jsx` — the mono eyebrow used everywhere
- `ServiceCard.jsx` — bordered card with thin-line icon + hover border
- `FlowMap.jsx` — 5-node horizontal diagram with active state
- `BeliefStatement.jsx` — large statement with scroll-opacity brightening
- `ContactForm.jsx` — minimal form with focus-green-border inputs
- `CTASection.jsx` — centered headline + green button
- `Icons.jsx` — thin-line SVG icon set (compass, layers, route, etc.)

## What's faithful, what's faked

**Faithful** — color tokens, type scale, spacing, component structure, hover states, copy (verbatim from `content.md`), nav behaviour, Flow Map active state, form focus states.

**Faked** — the hero grid is a real animated CSS pattern but simpler than production; scroll-triggered animations are simulated; photography slots show placeholder blocks because no imagery was provided.
