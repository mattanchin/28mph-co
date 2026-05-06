# 28mph & Co. — Visual Brand System

*Complete specification for implementing the 28mph visual identity. This document is the source of truth for all visual decisions — website, print, digital, presentations.*

---

## Brand Character

Before touching pixels or type, understand the disposition the visual system should communicate:

- **Precise** — not fussy. There's an intelligence to the choices. Nothing is decoration.
- **Confident** — not loud. Strong decisions, held simply.
- **Modern** — not trendy. Timeless without being cold.
- **Urban** — rooted in New York. Sophisticated, grid-aware, zero tolerance for fluff.

The visual system should feel like the brand personality described in the foundation: the person in the room who speaks plainly and has the clearest read of the situation. Clean clothes, sharp mind, no performance.

---

## Logo

### Concept
The wordmark is the logo. No icon needed at primary scale — the name is distinctive enough. The single visual accent is a circle in brand green (#18B185) placed inside the bottom loop of the "8" in "28mph." This circle is the green light: the specific, ownable element that carries the entire origin story without explaining it.

At small scales (favicon, app icon, profile photo), the logo reduces to the "8" alone with the green dot — immediately recognizable once the full logo is known.

### Primary Wordmark
- **Text**: `28mph & Co.`
- **Font**: Maison Neue Bold (first choice) or Inter Bold (second choice — use if Maison Neue is unavailable)
- **Case**: Lowercase for `mph`, uppercase for `28` and `& Co.` (follows natural reading of the mixed numeral/text format)
- **Green accent**: Filled circle inside bottom loop of the "8" — color #18B185, sized to fit naturally within the counter (negative space of the letterform)
- **Tracking**: -10 to -20 (slightly tighter than default — compressed and confident)
- **Color**: Primary in pure black (#0F0F0F) with green accent. Also available in all-white (#FAFAFA) for dark backgrounds.

### Wordmark with Tagline
For contexts where the tagline is needed alongside the logo:
- Tagline: `Smarter moves. Strategic flow.`
- Set in Maison Neue Light or Inter Light
- Size: ~50% of the wordmark size
- Position: Below the wordmark, left-aligned
- Color: Same as wordmark body (no green)

### Icon / Reduced Mark
- The `8` letterform with the green circle inside
- Used for: favicon (16px, 32px), social media profile photos, app icons, embossed/embroidered contexts
- Should be set on a white or black background — never on a colored field
- The `8` uses the same weight as the wordmark (Bold)

### Logo Variations
| Variation | Usage |
|---|---|
| Full lockup, black | Default — most contexts |
| Full lockup, white | Dark backgrounds |
| Full lockup + tagline, black | Proposals, presentations, website footer |
| Icon only (8 + dot), black | Favicon, small contexts |
| Icon only (8 + dot), white | Dark background small contexts |
| All black (no green) | Single-color print, embossing, engraving |

### What Never to Do
- Do not recolor the green dot to any other color
- Do not stretch, compress, or respace the wordmark
- Do not add a container (box, circle, background shape) around the full logo
- Do not use the logo smaller than 80px wide at screen resolution
- Do not place the logo on a colored or patterned background
- Do not use a font other than the specified options

---

## Color System

### Core Palette

| Name | Hex | RGB | Usage |
|---|---|---|---|
| **Black** | `#0F0F0F` | 15, 15, 15 | Primary text, dominant surfaces |
| **White** | `#FAFAFA` | 250, 250, 250 | Primary background, reversed text |
| **Green** | `#18B185` | 24, 177, 133 | Accent only — the green light |
| **Gray 90** | `#1A1A1A` | 26, 26, 26 | Dark surfaces, card backgrounds |
| **Gray 70** | `#4A4A4A` | 74, 74, 74 | Secondary text, captions |
| **Gray 40** | `#999999` | 153, 153, 153 | Tertiary text, disabled states, rules |
| **Gray 10** | `#F0F0F0` | 240, 240, 240 | Subtle backgrounds, dividers |

### Color Principles

**Black and white carry the brand.** The green accent is used sparingly — for moments that matter. It should feel like a traffic light turning green: brief, significant, purposeful. If it appears everywhere, it loses meaning.

**The accent is never a background.** Green is used on small elements only: the logo dot, a single highlighted word or phrase, a button hover state, the active node in the Flow Method diagram, a thin rule or underline. Never a full-width banner, never a card background, never a large shape.

**Dark mode is the hero version.** The brand feels most sophisticated in dark — white type on near-black, with the green accent appearing like a light in the dark. The website should default to dark or offer it prominently.

### Usage Ratios (approximate)
- Black/near-black: 60%
- White/near-white: 35%
- Green: 5%

---

## Typography

### Primary Typeface: Maison Neue

Maison Neue is a Swiss-inspired geometric sans-serif with warmth. It's highly legible, precise without being cold, and has a slightly editorial quality that distinguishes it from more corporate options. It was designed for versatility across print and digital.

**Availability**: Licensed through Milieu Grotesque. Requires a web license for use on the website.

**Fallback**: Inter (open source, available via Google Fonts). Inter is close enough in metrics and spirit — use if Maison Neue is unavailable. Not a compromise; Inter is excellent.

### Type Weights in Use
| Weight | Use |
|---|---|
| **Bold (700)** | Logo, primary headlines, key callouts |
| **Medium (500)** | Section headlines, navigation |
| **Regular (400)** | Body copy, descriptions |
| **Light (300)** | Taglines paired with logo, secondary captions |

### Secondary Typeface: JetBrains Mono or IBM Plex Mono
Used sparingly for: method step numbers, data points, technical specifications, the "AI Accelerator" section — anything that should feel precise and data-adjacent. This adds texture and signals intelligence without being a coding cliché.

Appears in: Step numbers (01, 02, 03...), small labels in the method diagram, footnotes in proposals.

### Type Scale (Desktop)
| Level | Size | Weight | Line Height | Usage |
|---|---|---|---|---|
| Display | 72–96px | Bold | 1.0–1.05 | Hero headline |
| H1 | 48–56px | Bold | 1.1 | Page titles |
| H2 | 32–40px | Medium | 1.2 | Section headlines |
| H3 | 22–26px | Medium | 1.3 | Subsection heads |
| H4 | 18–20px | Medium | 1.4 | Card titles, labels |
| Body Large | 18px | Regular | 1.65 | Lead paragraphs |
| Body | 16px | Regular | 1.65 | Standard body copy |
| Caption | 13–14px | Regular | 1.5 | Labels, footnotes, meta |
| Mono | 13–14px | Regular | 1.5 | Step numbers, technical labels |

### Type Scale (Mobile)
Reduce display by ~30–40%, H1 by ~25%. Body and caption remain the same. Line heights stay constant.

### Typographic Principles
- **Left-aligned by default.** Centered type is used only for very short, isolated statements — hero taglines, single-phrase callouts. Never for body copy.
- **Tight tracking on display sizes.** Headlines feel compressed and intentional. Body copy is standard tracking.
- **No underlines on links in body copy** — use color change on hover only. The cleanliness of the prose is worth protecting.
- **Measure (line length)**: 60–75 characters for body copy. Never full-width on desktop.

---

## Spacing & Layout

### Grid
- **Desktop**: 12-column grid, 80px gutters at outer edges, 24px column gaps
- **Tablet**: 8-column, 40px gutters, 16px gaps
- **Mobile**: 4-column, 24px gutters, 12px gaps

### Container Width
- **Max content width**: 1200px
- **Text-only sections**: 760px max width (keeps line lengths readable)
- **Full-bleed**: Used for section backgrounds and large visual moments only

### Section Rhythm
Generous vertical spacing is a brand signal — it communicates confidence and breathing room.

| Spacing Level | Value | Usage |
|---|---|---|
| XS | 8px | Internal element spacing |
| S | 16px | Between labels and headlines |
| M | 32px | Between paragraphs |
| L | 64px | Between components within a section |
| XL | 96px | Section padding (top/bottom) |
| 2XL | 160px | Hero sections, major transitions |

---

## Design Tokens (CSS / Framer Variables)

```css
/* Colors */
--color-black: #0F0F0F;
--color-white: #FAFAFA;
--color-green: #18B185;
--color-gray-90: #1A1A1A;
--color-gray-70: #4A4A4A;
--color-gray-40: #999999;
--color-gray-10: #F0F0F0;

/* Typography */
--font-primary: 'Maison Neue', 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', 'IBM Plex Mono', monospace;

--text-display: 80px;
--text-h1: 52px;
--text-h2: 36px;
--text-h3: 24px;
--text-h4: 19px;
--text-body-lg: 18px;
--text-body: 16px;
--text-caption: 13px;

--weight-bold: 700;
--weight-medium: 500;
--weight-regular: 400;
--weight-light: 300;

--leading-display: 1.02;
--leading-heading: 1.15;
--leading-body: 1.65;

--tracking-display: -0.04em;
--tracking-heading: -0.02em;
--tracking-body: 0;

/* Spacing */
--space-xs: 8px;
--space-s: 16px;
--space-m: 32px;
--space-l: 64px;
--space-xl: 96px;
--space-2xl: 160px;

/* Border Radius */
--radius-sm: 4px;
--radius-md: 8px;
--radius-full: 9999px;

/* Transitions */
--transition-fast: 150ms ease;
--transition-base: 300ms ease;
--transition-slow: 600ms ease;
```

---

## Iconography

### Style
Thin-line icons only. Weight matches the thin strokes of the typeface at regular weight. Icons feel like diagrams — precise, schematic, functional. They never look decorative or illustrative.

**Source**: Phosphor Icons (Regular weight) or Lucide Icons. Both are open-source, cohesive, and match the brand aesthetic.

**Do not use**: Rounded/filled icon sets, emoji, gradient icons, or anything that feels like it belongs in a SaaS product from 2019.

### Usage
Icons are used sparingly:
- Service area indicators in the "What We Do" section
- Step indicators in the Flow Method
- Small inline markers in proposals
- Navigation where needed (mobile hamburger, close, external link)

No icon should be larger than 24px in body contexts, 32px in headline contexts.

---

## Photography & Visual Direction

### What works
- **Aerial or elevated urban views**: Manhattan grid from above, street patterns, the geometry of city infrastructure. Not tourist-y — the architecture, the system.
- **Abstract motion**: Blurred traffic at night, long-exposure light trails. The physics of movement, not the subject of it.
- **High-contrast black and white**: Architectural photography, urban texture, shadows and light.
- **Empty spaces with direction**: A long avenue, a corridor, a runway. Space implies possibility and forward motion.
- **Candid, mid-thought portraits**: People working, thinking, in conversation. Not posed, not stock-smile, not conference-room theater.

### What doesn't work
- Generic stock photography (anyone in a blazer pointing at a whiteboard)
- Illustrations (not in the brand vocabulary)
- Flat design characters or cartoons
- Gradients as primary visual elements
- Bright color photography

### Image treatment
- Slight desaturation — images lean toward the black-and-white palette
- High contrast
- No filters that add warmth or softness — the brand runs cool and sharp

---

## Motion Principles

*For Framer implementation — see design-spec.md for detailed specs.*

- **Purposeful**: Every animation communicates something. No motion purely for delight.
- **Restrained**: Fast, subtle, out of the way. The content is the point.
- **Directional**: Movement implies progress. Things enter from the left or bottom, never from the right or top.
- **Timing**: 300ms base. Fast interactions (hover) at 150ms. Scroll-triggered reveals at 400–600ms with a slight ease-out.
- **The green accent animates**: When the green dot or green element appears, it gets a subtle scale or fade-in. This is the brand's one moment of expressiveness.

---

## Print & Presentation Templates

### Business Card
- **Front**: `28mph & Co.` wordmark, centered vertically and horizontally on black background. Green dot on the 8.
- **Back**: Name, title, email, website — white type on black. Minimal. No clutter.
- **Size**: Standard (3.5" × 2") or Moo-format (narrow)
- **Finish**: Matte with spot UV on the green dot only — if budget allows

### Proposal / Presentation
- **Cover**: Dark (black or #1A1A1A), logo in white + green, client name in white below
- **Body slides**: White background, black text, green used only for active state / highlighted data
- **Fonts**: Same type system — Bold for headlines, Regular for body
- **Page numbers**: Mono font, bottom right, gray

---

## Do / Don't Summary

| Do | Don't |
|---|---|
| Let black and white carry the brand | Use green as a background or dominant color |
| Use the green dot as a payoff moment | Add green everywhere to "reinforce the brand" |
| Keep typography tight and left-aligned | Center long copy |
| Give layouts generous breathing room | Crowd elements to fill space |
| Use the 8+dot as the reduced mark | Create new logo variants |
| Use thin-line iconography | Mix icon styles |
| Choose images that feel architectural and directional | Use stock photography with people smiling at cameras |
| Let contrast do the visual work | Add gradients or decorative elements |

---

*Last updated: April 2026*
