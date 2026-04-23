# 28mph & Co. — Website Design & UX Spec

*Framer-ready specification. This document, combined with brand-system.md and website/content.md, contains everything needed to build the 28mph website. A Framer-proficient designer/developer can execute directly from these three files.*

---

## Technology & Approach

**Platform**: Framer
**Rendering**: Static export preferred for performance; CMS can be added for case studies/blog later
**Fonts**: Maison Neue (via Framer font upload) or Inter (via Framer's built-in Google Fonts connection)
**Mono font**: JetBrains Mono (Google Fonts)
**Color scheme**: Dark by default (near-black background, white text, green accent)
**Responsive**: Mobile-first design, three breakpoints

**Breakpoints**:
- Mobile: < 768px
- Tablet: 768px–1199px
- Desktop: ≥ 1200px

---

## Sitemap

```
28mph.com/
├── / (Homepage)
├── /about
├── /method
├── /services
├── /work
├── /contact
└── /404
```

No blog or news section at launch. Can be added as `/notes` in a future phase.

---

## Global Elements

### Navigation

**Desktop**:
- Position: Fixed, top of viewport
- Height: 72px
- Background: Transparent on page load → transitions to `rgba(15, 15, 15, 0.85)` with `backdrop-filter: blur(16px)` on scroll (threshold: 80px)
- Left: Logo (28mph & Co. wordmark, links to /)
- Right: Nav links (About, Method, Services, Work) + CTA button ("Let's talk")
- CTA button: Small, outlined — `border: 1px solid #FAFAFA`, `color: #FAFAFA`, `border-radius: 4px`, `padding: 8px 20px`
- CTA button hover: `background: #FAFAFA`, `color: #0F0F0F`, `transition: 150ms ease`
- Active link: Thin green underline `#00A85A`, 2px, offset 4px below text

**Mobile**:
- Hamburger icon (thin lines, 24px, white) — right side
- On tap: Full-screen overlay, `background: #0F0F0F`
- Overlay: Logo top-left, close (×) top-right, links stacked center with large type (H2 size), CTA button at bottom
- Overlay animation: Fade in with slight scale from 0.98 → 1.0, 300ms ease

### Footer

**Background**: `#1A1A1A`
**Layout**: Three columns on desktop, stacked on mobile
**Divider**: `1px solid #2A2A2A` (subtle, dark gray) above footer
**Content**: Per content.md footer section
**Bottom bar**: `font-size: 13px`, `color: #4A4A4A`, separated by thin rule from columns above

---

## Page-by-Page Specification

---

### Homepage (/)

#### Hero Section

**Layout**: Full viewport height (100vh), centered vertically, max-width 1200px container
**Background**: `#0F0F0F`
**Background element**: Animated Manhattan grid (see animation spec below)

**Content stack** (left-aligned, centered vertically):
1. Eyebrow: `28mph & Co.` — mono font, 13px, `#4A4A4A`, letter-spacing 0.1em
2. Headline: `Smarter moves.\nStrategic flow.` — Display size (80–96px desktop, 48px mobile), Bold, `#FAFAFA`, tracking -0.04em, line-height 1.0
3. Subhead: body copy, 18px, `#999999` (gray-40), max-width 540px, margin-top 32px
4. CTA button: `Find your 28mph →` — filled, `background: #00A85A`, `color: #0F0F0F`, `border-radius: 4px`, `padding: 14px 28px`, `font-weight: 500`, margin-top 48px
5. CTA hover: `background: #009A50` (slightly darker green), `transition: 150ms`
6. Scroll indicator: `↓ The story behind the name` — 13px, mono, `#4A4A4A`, position absolute, bottom 40px, left 50%, translate -50%

**Animation — Background Grid**:
- A faint grid of horizontal and vertical lines representing a simplified street grid
- Color: `rgba(250, 250, 250, 0.04)` — barely visible, not distracting
- Grid cell size: approximately 80px × 80px
- Animation: Very slow drift — the grid shifts left at 0.3px/frame (roughly 1px per 3 seconds), giving a subtle sense of motion
- One "avenue" (vertical line) is slightly brighter — `rgba(0, 168, 90, 0.08)` — the path we're on
- This line slowly travels from right to left over 20 seconds, loops seamlessly

**Animation — Headline**:
- On page load, the headline words fade in sequentially with a slight upward drift: `opacity 0 → 1`, `translateY 12px → 0`, staggered by 100ms per word
- Delay: 200ms after page ready
- Duration: 600ms ease-out per word

---

#### Philosophy Section

**Background**: `#0F0F0F` (continues from hero, no hard section break)
**Padding**: 160px top and bottom
**Layout**: Centered, max-width 800px

**Content**:
1. Label: `The idea` — mono, 13px, `#00A85A`, letter-spacing 0.1em
2. Pull quote: Large body text (32–40px desktop), `#FAFAFA`, Bold, line-height 1.3, margin-top 24px. This is the "In Manhattan, 28mph..." paragraph.
3. Body paragraphs: 18px, `#999999`, margin-top 32px

**Animation**: Section fades in with upward drift on scroll-entry (`IntersectionObserver`, threshold 0.2)

---

#### What We Do Section

**Background**: `#0F0F0F`
**Padding**: 160px top and bottom
**Layout**: Label + headline top, 4-column card grid below (2×2 on tablet, 1 col on mobile)

**Label**: `What we do` — mono, 13px, `#00A85A`
**Headline**: `Strategy that connects everything.` — H1 size, `#FAFAFA`, Bold
**Intro paragraph**: 18px, `#999999`, max-width 560px, margin below headline

**Service Cards**:
- Background: `#1A1A1A`
- Border: `1px solid #2A2A2A`
- Border-radius: 8px
- Padding: 40px
- Icon: 24px, thin-line, `#FAFAFA`, margin-bottom 24px
- Title: H3 (24px), Bold, `#FAFAFA`
- Body: 16px, Regular, `#999999`, margin-top 12px, line-height 1.65
- Hover: `border-color: #00A85A`, `transition: 300ms ease`
- Card enters on scroll with stagger (100ms per card), fade + slight upward drift

**Link below grid**: `See how it all connects →` — 14px, `#00A85A`, hover underline

---

#### Method Teaser Section

**Background**: `#0F0F0F`
**Padding**: 160px top/bottom
**Layout**: Left column (label, headline, body, CTA) | Right column (step list)

**Left column** (55% width desktop):
- Label, headline, body, CTA per content.md

**Right column** (40% width, left margin auto desktop):
- Step list: numbered 01–05, large mono numbers in `#2A2A2A`, step names in `#999999`
- Active (hovered): step name brightens to `#FAFAFA`, number brightens to `#00A85A`
- Each step is a link to the corresponding anchor on the Method page

**On mobile**: Stacked, steps below

---

#### Who We Work With Section

**Background**: `#0F0F0F`
**Padding**: 160px top/bottom
**Layout**: Headline + body top, 3 client type tiles below

**Tiles**:
- No border, no card background — just a thin `1px solid #2A2A2A` left border (rule)
- Padding-left: 24px
- Title: H4 (19px), Medium, `#FAFAFA`
- Body: 15px, Regular, `#999999`, margin-top 8px

---

#### AI Edge Section

**Background**: `#111111` (very slightly different from main black — subtle visual break)
**Padding**: 120px top/bottom
**Layout**: Centered, max-width 700px
**Treatment**: Slightly more intimate — this is a disclosure, not a pitch

---

#### Contact CTA Section

**Background**: `#0F0F0F`
**Padding**: 160px top/bottom
**Layout**: Centered, max-width 600px
**Headline**: Display size, centered, `#FAFAFA`
**CTA button**: Same green filled style as hero
**Secondary email line**: 14px, `#4A4A4A`, margin-top 24px

---

### About Page (/about)

**Hero**: Same structure as homepage hero but smaller (70vh), different headline. Background grid faint, static (not animated — only homepage has the moving grid).

**Belief Statements Section**:
- One belief statement per screen-height section (or stacked with generous spacing)
- Large text (H2–H1 size), `#FAFAFA`
- Scroll-triggered fade: each statement begins `opacity: 0.2` and brightens to `1.0` as it enters the center of the viewport
- This creates a "reading rhythm" effect — statements appear one at a time as you scroll

**Engagement Models**:
- Three cards, same style as service cards but narrower (3-column desktop)
- Clean, no hover effect — these are informational, not clickable

---

### Method Page (/method)

**Hero**: 70vh, standard pattern

**Flow Method Section** — this is the centerpiece:

**Desktop layout**:
- The Flow Map lives at the top of this section — a horizontal diagram (see flow-method.md for concept)
- Below the map, five step sections stack vertically — each occupying roughly one viewport height
- As user scrolls, the active step is highlighted in the Flow Map (the corresponding node activates, green dot sits on it)
- Left rail: Flow Map stays sticky at the top of viewport while user scrolls through steps
- Right rail: Step content scrolls normally

**Mobile layout**:
- Flow Map collapsed to a vertical version (dots connected by vertical line)
- Each step is a full-width section, scrolling normally
- Active step highlighted as user scrolls

**Flow Map component**:
- 5 circles connected by a single horizontal line
- Inactive circle: 16px diameter, `border: 1px solid #2A2A2A`, fill none
- Active circle: 16px diameter, fill `#00A85A`
- Line: `1px solid #2A2A2A`
- The green dot "travels" to the next node as user crosses the scroll threshold for each step
- Transition: `transform: translateX(...)` with `600ms ease-in-out`
- Step labels below each node: 12px, mono, `#4A4A4A` inactive → `#FAFAFA` active

**Each step section**:
- Step number: Large mono (120px), `color: #1A1A1A` — faint background number
- Step label: mono, 13px, `#00A85A`
- Headline: H2, Bold, `#FAFAFA`
- Body: 18px, Regular, `#999999`, max-width 620px
- Outcome block: `background: #1A1A1A`, `border-left: 2px solid #00A85A`, padding 24px, margin-top 48px
- Outcome label: mono, 12px, `#00A85A`
- Outcome text: 16px, Regular, `#FAFAFA`

**AI Accelerator Section**:
- Separate section below the five steps
- Background: `#0F0F0F` with a very faint green radial gradient at center (barely perceptible — `radial-gradient(circle at center, rgba(0,168,90,0.04) 0%, transparent 60%)`)
- Label: `The AI layer`
- Headline: H1
- 4 capability tiles: grid, same card style as service cards

---

### Services Page (/services)

**Hero**: Standard, 60vh

**Service sections** — four, each full-width:
- Alternating background: `#0F0F0F` and `#111111` (very subtle alternation — creates section rhythm without heavy borders)
- Each section: two-column layout on desktop (headline + body left, detail list right)
- Section divider: thin `1px solid #1E1E1E` rule

**"What this includes" lists**:
- Simple bullet list
- Bullet: thin dash `—` in `#00A85A`
- Item text: 15px, `#999999`

---

### Work Page (/work)

**Case study grid**: 2-column on desktop, 1-column on mobile
**Card style**: Dark card (`#1A1A1A`), generous padding, label + client descriptor + situation + outcome
**Hover**: card lifts slightly (subtle `box-shadow`) and border brightens

---

### Contact Page (/contact)

**Layout**: Two columns on desktop — left (headline, subhead, direct email) | right (form)
**Form style**: Minimal — labels above fields, thin `1px solid #2A2A2A` border inputs, `border-radius: 4px`, `background: #1A1A1A`, `color: #FAFAFA`
**Input focus**: `border-color: #00A85A`, `transition: 150ms`
**Submit button**: Green filled, full-width on mobile

---

### 404 Page

**Background**: `#0F0F0F`
**Centered content**: Large "28" in mono font (`color: #1A1A1A` — huge, decorative background), headline and CTA in foreground

---

## Animation Summary

| Element | Animation | Duration | Trigger |
|---|---|---|---|
| Hero grid background | Continuous slow drift (left) | 20s loop | On load |
| Hero headline | Staggered word fade-up | 600ms per word | On load, 200ms delay |
| Section content | Fade-up on scroll entry | 500ms ease-out | IntersectionObserver |
| Service cards | Staggered fade-up | 400ms, 100ms stagger | IntersectionObserver |
| Belief statements (About) | Opacity brightening | 300ms | Scroll center |
| Flow Map dot | Translate to active node | 600ms ease-in-out | Scroll threshold |
| Step content | Fade-in | 400ms ease | Scroll threshold |
| Nav background | Fade to blur-dark | 300ms | Scroll past 80px |
| Green accent elements | Subtle scale/fade in | 400ms | First appearance |
| Card hover | Border brighten | 150ms | Hover |
| Button hover | Background fill | 150ms | Hover |

**Performance notes**:
- Use `will-change: transform, opacity` on animated elements
- All animations respect `prefers-reduced-motion` — if set, reduce to simple fade only
- No animations on elements below the fold until they approach the viewport

---

## Component Library (Framer Components to Build)

1. **NavBar** — with scroll state handling
2. **FooterBlock** — full footer
3. **HeroSection** — reusable hero with props: headline, subhead, CTA label, height
4. **SectionLabel** — the mono small label ("The idea", "What we do", etc.)
5. **ServiceCard** — icon, title, body, hover state
6. **StepSection** — step number, label, headline, body, outcome block
7. **FlowMapHorizontal** — 5-node map with active state
8. **FlowMapVertical** — mobile version
9. **BeliefStatement** — large text with scroll-opacity behavior
10. **ContactForm** — form with validation states
11. **CaseStudyCard** — label, descriptor, situation, outcome
12. **CTASection** — centered headline + button + secondary link
13. **EngagementModelCard** — title, body, no hover (informational)
14. **ClientTile** — left-border rule, title, body

---

## SEO & Meta

**Homepage**:
- Title: `28mph & Co. — Smarter moves. Strategic flow.`
- Description: `A strategy-first advisory firm helping leadership teams navigate complexity, build clarity, and create momentum. Rooted in the Manhattan green-light principle.`
- OG image: Logo on dark background with tagline (1200×630px)

**About**:
- Title: `About — 28mph & Co.`
- Description: `28mph & Co. is a strategy-first advisory firm. We help leadership teams see the full picture and find the path others miss.`

**Method**:
- Title: `The 28mph Flow Method™ — 28mph & Co.`
- Description: `Our five-step process for moving through complexity with clarity. From destination to flow.`

**Services**:
- Title: `Services — 28mph & Co.`
- Description: `Strategy, brand, communications, and execution — treated as one system.`

**Work**:
- Title: `Work — 28mph & Co.`

**Contact**:
- Title: `Contact — 28mph & Co.`

---

*Last updated: April 2026*
