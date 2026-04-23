# Logo — 28mph & Co.

## The mark

The logo is a **stoplight lockup**: a minimal traffic-signal housing with three circular lights, stacked above the numerals **28** and the label **MPH**. The middle/red lights are outlined (off); the **green** light at the bottom is filled — it is lit. This is the brand in a single picture: *go at 28.*

Source files (client artwork, rebuilt as clean SVG):

| File | Usage |
|---|---|
| `assets/logo/lockup-white.svg` | Primary lockup for dark surfaces (white fill + green light) |
| `assets/logo/lockup-black.svg` | Primary lockup for light surfaces (black fill + green light) |
| `assets/logo/mark-icon.svg` | Reduced mark — stoplight only, no type. Favicon, app icon, avatar |

## Construction

- **Stoplight housing:** rounded-rect body with a top cap; drawn flat, no shading
- **Lights:** three equal circles; top (red) and middle (yellow) rendered as **outlines only** to show they're off; the bottom (green) is **fully filled** in brand green `#18B185`
- **Numeral block:** `28` set in Maison Neue Bold (or substitute Inter Bold), tracking `-0.04em`, sitting directly under the housing
- **Wordmark tail:** `MPH` in Maison Neue Medium, all-caps, tracking `+0.18em`, centered under `28`

Everything except the green light is monochrome — `#FAFAFA` on dark, `#0F0F0F` on light.

## Colors

- Fill (mono): `#FAFAFA` (dark backgrounds) · `#0F0F0F` (light backgrounds)
- Green light: `#18B185` (brand green — sampled from client artwork)
- Off-lights: drawn as outlines in the same mono fill, OR as the surface color if a stroke feels heavy at small sizes

## Do / Don't

**Do**
- Keep the green light the **only** color in the mark
- Maintain the stacked hierarchy: housing → 28 → MPH
- Use the reduced mark (stoplight only) anywhere below ~120px of lockup height, or when a square crop is required

**Don't**
- Don't recolor the housing or the numerals
- Don't fill the red or yellow lights — only green is lit
- Don't rotate, stretch, or pair with gradients
- Don't use the old "28mph & Co." text-only wordmark — it's been retired in favor of the stoplight lockup

## Clear space & minimum size

- Clear space on all sides = height of one light circle
- Minimum **lockup** size: 96px tall on screen, 24mm tall in print
- Minimum **reduced mark** size: 20px tall on screen — at smaller sizes, the green light starts to lose read

## Reduced mark usage

The `mark-icon.svg` (stoplight only, no type) is the correct choice for:
- Favicons (16/32/48)
- App icons / home-screen tiles
- Social avatars and profile photos
- Inline signatures where the lockup is too tall

The green light stays saturated at small sizes — it's the read. Don't swap it for mono.
