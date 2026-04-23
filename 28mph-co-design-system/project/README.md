# 28mph & Co. — Design System

*The internal source of truth for designing on behalf of 28mph & Co. Read this first. Everything else in this folder is a specific implementation of the ideas here.*

---

## The brand in one paragraph

28mph & Co. is a strategy-first advisory firm named for the exact speed to hit every green light on a Manhattan avenue — the speed that works *with* the system rather than against it. The firm helps leadership teams zoom out, see the whole grid, and move through complexity with clarity rather than chaos. The visual system is built to communicate exactly that: confident, precise, urban, quiet — a near-black canvas where a single green light (accent #18B185) does all the work.

**Tagline:** Smarter moves. Strategic flow.

**Primary name usage:** `28mph & Co.` — lowercase `mph`, uppercase `28` and `& Co.`

---

## Sources

These files, provided by the client, are the canonical references. They live in `uploads/` (read-only originals) and were synthesized into this design system.

- `uploads/company-overview.md` — long/short/boilerplate company descriptions + AI offering
- `uploads/brand-foundation.md` — positioning, pillars, differentiation, archetypes
- `uploads/brand-voice.md` — voice pillars, owned vocabulary, do/don't word list
- `uploads/brand-system.md` — visual identity spec (logo, color, type, spacing)
- `uploads/design-spec.md` — website UX spec (layouts, components, animation)
- `uploads/content.md` — production-ready website copy

**Products represented:** one — the 28mph & Co. marketing website (Framer). No app, no product surfaces. The primary deliverables for this firm are the website, proposals, and presentations.

> ⚠ No codebase and no Figma link. The **logo** was provided by the client (stoplight + 28 MPH lockup in `assets/logo/`); the rest of the visual system is reconstructed from the written brief. See **Caveats** at the bottom.

---

## Index

| File / folder | What's in it |
|---|---|
| `README.md` | This file — the full system, in words |
| `SKILL.md` | Agent-invocable entry point (Claude Code compatible) |
| `colors_and_type.css` | CSS variables for color + type + spacing + motion |
| `fonts/` | Web-font files (Maison Neue full family: Light/Book/Medium/Demi/Bold + Mono) |
| `assets/` | Logos, icon notes, placeholder imagery |
| `preview/` | Static HTML cards that populate the Design System tab |
| `ui_kits/website/` | Pixel-rendered recreation of the 28mph website |
| `uploads/` | Original client-provided briefs (do not edit) |

---

## Brand pillars (for reference)

These are behavioral commitments, not taglines. Every design decision should map back to one:

1. **Systems Intelligence** — zoom out first. Show the whole grid.
2. **Strategic Clarity** — compress to what's true. One page, not ten.
3. **Co-created Flow** — alongside, not above. Nothing handed down.
4. **Integrated Execution** — strategy, brand, comms, ops as one system.

---

## Content fundamentals

### The voice, in one line
The smartest person in the room who never needs to prove it. Earned confidence — not arrogance, not false humility.

### Four voice pillars
1. **Direct** — say what you mean. No preamble. Trust the reader.
2. **Precise** — every word earns its place. Scalpel, not paint roller.
3. **Confident without performing** — no exclamation points, no superlatives.
4. **Intellectually curious** — ask better questions than you give obvious answers.

### Casing
- Display headlines and body copy: **sentence case** ("Smarter moves. Strategic flow.")
- Mono labels and eyebrows: **sentence case** too ("The idea", "What we do") — not SCREAMING ALL-CAPS
- Nav links: sentence case ("About", "Method")
- The firm is written **`28mph & Co.`** in prose — lowercase `mph`, always. The *logo*, however, is the stoplight + **28 MPH** lockup (all-caps label); don't confuse the two.
- Numbers under 10: spelled out in body; numerals in method steps and data
- Step numbers: zero-padded mono numerals — `01`, `02`, `03`

### Person
- **"We"** for the firm. Not "the firm" or "28mph believes."
- **"You"** addressing the client directly, peer-to-peer.
- Never "I" (the firm is principal-led but speaks collectively as "& Co.").
- Don't preface with "We believe…" — just state the belief.

### Punctuation
- **Em dashes (—)** for beats and clarifications. Used with taste, not in every sentence.
- **Oxford comma:** always.
- **Exclamation points:** never.
- **Parentheses:** rare, only for self-aware asides.
- **Ellipses:** very rare, only for deliberate pause.
- **Rhetorical questions:** one is a device, two is a pattern, three is annoying.

### Emoji
**Never.** Emoji are not in the brand vocabulary. No ✅, no 🚀, no ✨. Ever.

### Owned vocabulary (use with intention)
`Flow` · `Grid` · `Friction` · `Route` · `Destination` · `Momentum` · `Zoom out` · `System` · `Clarity`

### Banned words (absolute)
`leverage` (as verb) · `utilize` · `synergy` · `holistic` · `robust` · `innovative` · `best-in-class` · `scalable solutions` · `transformation` · `world-class` · `seamlessly` · `ecosystem` · `thought leader` · `unlock` · `move the needle` · `deliverables` (on website)

### Headline craft
A 28mph headline does exactly one of three things:
1. **States a counterintuitive truth** — "Speed isn't the strategy. Flow is."
2. **Creates useful tension** — "Communications without strategy. Strategy without story."
3. **Names the destination before earning it** — "Clarity isn't complicated. Getting there is."

Never a question. Never over 10–12 words. Never a setup ("Here's how we work:"). Never a superlative.

### The copy test
Before shipping copy, ask:
1. Can any word be removed without losing meaning? (If yes, remove. Ask again.)
2. Would a sharp, skeptical executive eye-roll at this?
3. Does this sound like 28mph specifically — or could any consulting firm have written it?

### Examples (ship this, not that)

| Don't | Do |
|---|---|
| "We are a boutique strategic advisory firm offering a full spectrum of integrated services." | "We help leadership teams see the whole picture, find the path others miss, and move forward without the chaos." |
| "Contact us today to learn more about our services." | "Let's find your 28mph." |
| "We leverage cutting-edge AI tools…" | "We've built AI into the work in a way that actually changes what's possible." |
| "We believe effective communications must be integrated…" | "Comms for comms' sake doesn't land. It's why we start with strategy." |

---

## Visual foundations

### Disposition
Precise, not fussy. Confident, not loud. Modern, not trendy. Urban, New York. Zero tolerance for decoration.

### Color system
A near-black canvas with a single green light. That's it.

| Token | Hex | Role |
|---|---|---|
| `--color-black` | `#0F0F0F` | Primary surface, dark mode canvas |
| `--color-white` | `#FAFAFA` | Primary text on dark, light mode canvas |
| `--color-green` | `#18B185` | **Accent only** — the green light |
| `--color-green-hover` | `#14A078` | Accent hover (slightly darker) |
| `--color-gray-90` | `#1A1A1A` | Card / elevated surface on dark |
| `--color-gray-80` | `#2A2A2A` | Hairline borders, dividers |
| `--color-gray-70` | `#4A4A4A` | Captions, footnotes, tertiary text |
| `--color-gray-40` | `#999999` | Secondary text, subheads |
| `--color-gray-10` | `#F0F0F0` | Subtle backgrounds in light mode |

**Usage ratio:** 60% black · 35% white · 5% green. Green is a traffic light turning green — brief, significant, purposeful. If it's everywhere, it loses meaning.

**Green is never a background.** Only small elements: the logo dot, one highlighted word, a button, a 2px border-left accent, the active node in a diagram. Never a banner, never a full card fill.

**Dark mode is the hero.** The website defaults dark. Light mode exists but is secondary.

### Typography
- **Primary:** Maison Neue — full family installed (Light 300, Book 400, Medium 500, Demi 600, Bold 700). No Inter substitution needed.
- **Mono:** Maison Neue Mono (primary) → JetBrains Mono / IBM Plex Mono as fallback. Used for step numbers, eyebrow labels, data points.

**Weights:** 700 Bold (headlines, logo) · 500 Medium (section heads, nav) · 400 Regular (body) · 300 Light (tagline paired with logo)

**Scale (desktop):**
- Display 72px / 1.02 / -0.015em tracking / Bold
- H1 52px / 1.1 / -0.02em / Bold
- H2 36px / 1.2 / -0.02em / Medium
- H3 24px / 1.3 / Medium
- H4 19px / 1.4 / Medium
- Body Large 18px / 1.65 / Regular
- Body 16px / 1.65 / Regular
- Caption 13px / 1.5 / Regular
- Mono label 13px / 1.5 / Regular / 0.1em tracking

**Rules:** left-aligned by default; centered only for isolated short statements. Tight tracking on display, standard on body. No underlines on body links — use color shift on hover. Measure 60–75 characters; body columns never full-bleed on desktop.

### Spacing (8-point scale, confidence = breathing room)
XS 8 · S 16 · M 32 · L 64 · XL 96 · 2XL 160

Generous section padding (96–160px top/bottom) is a brand signal. Cramping = off-brand.

### Grid
Desktop 12 col / 80px outer gutters / 24px column gaps · Tablet 8 / 40 / 16 · Mobile 4 / 24 / 12. Max content width 1200px; text-only columns max 760px.

### Backgrounds
- **No illustrations.** No hand-drawn elements. No cartoon characters. Not in the brand vocabulary.
- **No gradients as primary visual elements.** One exception: a very faint radial at center for the AI section — `radial-gradient(circle at center, rgba(24,177,133,0.04) 0%, transparent 60%)`. Barely perceptible.
- **Grid pattern** on the homepage hero only: faint horizontal/vertical lines in `rgba(250,250,250,0.04)` representing a simplified street grid; one "avenue" line slightly brighter in `rgba(24,177,133,0.08)`. Slow leftward drift, ~1px per 3s, 20s seamless loop.
- **No repeating patterns or textures** elsewhere.
- **Photography leans black-and-white** — aerial/elevated urban views, abstract motion (light trails, long exposure), empty directional spaces (avenues, corridors, runways), candid mid-thought portraits. Slightly desaturated, high contrast, runs cool and sharp. No smiling-stock-photo-at-whiteboard.

### Borders & dividers
Hairlines only. `1px solid #2A2A2A` on dark, `1px solid #F0F0F0` on light. Hairlines divide; they don't decorate.

### Corner radii
- `--radius-sm` 4px — buttons, inputs (default)
- `--radius-md` 8px — cards
- `--radius-full` 9999px — pills (rare)

Rounding is minimal. No 16px+ "friendly" radii. This is a strategy firm, not a lifestyle app.

### Shadows
Effectively none. The brand runs flat. The only shadow permitted is a subtle hover lift on case-study cards: `box-shadow: 0 8px 24px rgba(0,0,0,0.4)` — and even that is optional. No glow effects, no multi-layer soft shadows.

### Hover states
- **Nav links:** thin 2px green underline, 4px offset
- **Buttons (outlined):** invert — `background: #FAFAFA`, `color: #0F0F0F`
- **Buttons (green filled):** `background: #14A078` (slightly darker)
- **Cards:** border brightens from `#2A2A2A` → `#18B185`
- **Body links:** color shift only (no underline); `#FAFAFA` → `#18B185`

Transitions: 150ms ease on hover, 300ms ease on larger state changes.

### Press / active states
No shrink animation. No scale transform on click. Active state simply holds the hover state briefly — the brand doesn't bounce.

### Transparency & blur
Used in exactly one place: the nav on scroll. Transparent on load → `rgba(15,15,15,0.85)` with `backdrop-filter: blur(16px)` after 80px scroll. Nowhere else. No frosted-glass cards, no blurred overlays.

### Protection gradients vs capsules
Mono labels and eyebrows stand on their own — no capsule, no pill background. Tags are plain mono text with letter-spacing. If a protection gradient is ever needed on imagery, use a solid-to-transparent from `#0F0F0F`.

### Layout rules & fixed elements
- Fixed top nav (72px desktop, transparent → blurred on scroll)
- Footer is a standard block, not fixed
- Flow Map (method page) is sticky on desktop while scrolling through the 5 steps
- Hero sections 70–100vh; other sections use generous padding, not viewport height

### Motion principles
- **Purposeful** — every animation communicates. No delight-for-delight's-sake.
- **Restrained** — fast, subtle, out of the way.
- **Directional** — things enter from the **left or bottom**, never right or top. Movement implies forward progress.
- **Timing** — 150ms hover · 300ms base · 400–600ms ease-out on scroll reveals · 20s hero grid loop
- **Easing** — `ease` / `ease-out` only. No spring, no bounce. This brand does not bounce.
- **The green accent animates** — when a green element first appears, it gets a subtle scale (0.98→1) + fade (400ms). This is the brand's one moment of expressiveness.
- **Reduced motion** — respect `prefers-reduced-motion`: fall back to simple fade.

### Cards
- Background `#1A1A1A` on dark surfaces
- Border `1px solid #2A2A2A`
- Radius `8px`
- Padding `40px`
- No shadow by default; border color is the affordance
- Hover: border brightens to `#18B185` over 300ms

### Imagery color vibe
Cool. Sharp. Slightly desaturated. Never warm, never soft, never filtered. Aerial geometry of city infrastructure. Long-exposure light trails. Empty avenues implying direction. Architectural black-and-white.

---

## Iconography

**Style:** thin-line only. Weight matches the regular-weight type stroke. Icons read as *diagrams* — schematic, precise, functional. Never decorative, never illustrative.

**Sources (approved):**
- **Phosphor Icons** (Regular weight) — primary
- **Lucide Icons** — secondary, interchangeable with Phosphor

Both are open-source, cohesive, and consistent with the stroke weight the brand wants. This design system **uses Lucide via CDN** (`https://unpkg.com/lucide@latest`) — see `assets/icons.md`. Phosphor would be equally correct.

**Do not use:**
- Filled or rounded icon sets
- Gradient icons
- 3D or isometric icons
- SaaS-era circular-badge icons
- **Emoji as iconography** — never
- **Unicode glyphs** (↓ → ×) are acceptable in narrow cases (scroll indicator, close button, CTA arrow) — they read as UI typography, not icons

**Sizing:** 16–24px in body contexts, max 32px in headline contexts. Line weight: 1.5–2px.

**Color:** `#FAFAFA` on dark, `#0F0F0F` on light. Green is reserved for the one icon that represents the active state (e.g. the dot on the Flow Map) — not for decorative tinting.

**Usage** is sparing: service-area markers ("What We Do"), step indicators in the Flow Method, small inline markers in proposals, nav affordances (hamburger, close, external link). Most layouts have zero icons.

**Logo assets:** see `assets/logo-spec.md`. The current lockup is a **stoplight + 28 MPH** mark supplied by the client — stored as clean SVG at `assets/logo/lockup-white.svg`, `assets/logo/lockup-black.svg`, and `assets/logo/mark-icon.svg` (reduced). The green light is the only color; everything else is mono.

---

## Caveats

- **Logo supplied by client.** The stoplight + 28 MPH lockup lives in `assets/logo/` (white, black, and reduced-mark variants). The earlier reconstructed `28mph & Co.` wordmark has been retired. If the client ever sends production source files (AI/EPS), swap them in — the current SVGs were rebuilt from the supplied artwork.
- **Maison Neue installed (full family).** Light, Book, Medium, Demi, Bold, and Mono are all in `fonts/` and wired up in `fonts/fonts.css`. BoldItalic ships for the rare italic. No fallback substitution is active.he `.woff2` files into `fonts/` and update `--font-primary`.
- **No photography was provided.** Image slots in the UI kit use placeholder blocks with the brand's visual direction noted. Real photography needs to be sourced: aerial NYC, long-exposure light trails, architectural B&W, candid portraits.
- **No Figma, no codebase.** Everything is reconstructed from markdown briefs. A Figma file or Framer export would increase fidelity.

---

## How to design against this system

1. Start dark. Black canvas, white type, one green accent maximum per screen.
2. Left-align. Give things room. Resist decoration.
3. Write the copy first using the voice pillars and owned vocabulary. If it doesn't pass the three-question test, rewrite.
4. Use the mono font for anything that signals precision — eyebrows, step numbers, data.
5. The green dot is the payoff. Earn it. Place one per screen, maybe two.
6. No emoji. No gradients (except the one radial). No illustrations. No bounce.
