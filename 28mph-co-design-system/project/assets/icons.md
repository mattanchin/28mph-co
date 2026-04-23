# Icons — 28mph & Co.

## System

**Lucide** via CDN — thin-line, 1.5–2px stroke, consistent metrics. Matches the brand spec ("Thin-line icons only. Weight matches the thin strokes of the typeface at regular weight.").

```html
<script src="https://unpkg.com/lucide@latest"></script>
<i data-lucide="compass"></i>
<script>lucide.createIcons();</script>
```

Or SVG inline:
```html
<!-- 20px, stroke 1.5, color currentColor — matches brand -->
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
     stroke-linejoin="round">
  <!-- path from lucide.dev -->
</svg>
```

## Approved icon mapping (from brand spec)

Per the brand's `design-spec.md`, these are the icons referenced by name. Swap in Lucide equivalents (or Phosphor Regular if preferred):

| Brand reference | Lucide name | Used in |
|---|---|---|
| compass / target | `compass` | Strategy & Positioning card |
| layers / stack | `layers` | Narrative & Brand card |
| signal / broadcast | `radio-tower` | Communications & Visibility card |
| route / path | `route` | Systems & Activation card |
| hamburger | `menu` | Mobile nav |
| close | `x` | Overlay close |
| external link | `arrow-up-right` | External links |
| arrow right (CTA) | Unicode `→` | CTAs — use glyph, not icon |
| arrow down (scroll) | Unicode `↓` | Scroll indicator — use glyph |

## Rules (from README)

- Thin-line only. No filled, rounded, or gradient icon sets.
- 16–24px body, max 32px headline.
- Color: `var(--fg)` by default. `var(--accent)` **only** for the one icon representing an active state.
- **No emoji. Ever.**
- Unicode arrows (→ ↓ ×) are acceptable — they read as UI typography, not icons.
- Most layouts have zero icons. Resist decorating with them.

## Substitution flag

**Phosphor Regular** (the brand's first-choice set) was not imported because Lucide covers the same aesthetic at equivalent fidelity and is smaller / faster via CDN. If the client prefers Phosphor specifically, swap the script src to `https://unpkg.com/@phosphor-icons/web` and replace icon names.
