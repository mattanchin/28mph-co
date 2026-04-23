---
name: 28mph-design
description: Use this skill to generate well-branded interfaces and assets for 28mph & Co., either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference

- **Tokens:** `colors_and_type.css` — import this from any HTML file
- **Brand docs:** `README.md` — full content + visual + iconography rules
- **Source briefs:** `uploads/` — original client docs (do not edit)
- **Logos:** `assets/logo*.svg`
- **Icons:** Lucide via CDN, thin-line only. See `assets/icons.md`
- **UI kit:** `ui_kits/website/` — pixel-rendered recreation of 28mph.com

## Non-negotiables

- Dark mode is the hero. Near-black canvas (#0F0F0F), white type (#FAFAFA), one green accent (#18B185) per screen.
- Green is never a background. Small elements only — logo dot, button, active state, 2px left border.
- Ratio: 60% black, 35% white, 5% green.
- Type: Maison Neue (self-hosted, see `fonts/`), fallback Inter. Maison Neue Mono for eyebrows and step numbers, fallback JetBrains Mono.
- Left-aligned. Generous spacing. No shadows. Minimal rounding (4 or 8).
- **No emoji. No gradients (except one faint radial). No illustrations. No bounce.**
- Voice: direct, precise, confident without performing. No "leverage," "utilize," "synergy," "holistic," "robust," "innovative," "transformation."
