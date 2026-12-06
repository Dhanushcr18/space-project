---
name: "Aetheris Space Explorer"
description: "A futuristic, deep-space observatory design system pairing deep cosmic navy surfaces with luminous cyan-blue and ultraviolet accents, glassmorphic panels, and crisp technical typography."
---

## Overview

Aetheris Space Explorer is an interactive solar system observatory designed to feel like a next-generation spacecraft telemetry interface fused with an editorial planetarium. The aesthetic balances vast, quiet cosmic darkness with high-contrast luminous cyan and ultraviolet telemetry accents, frosted glassmorphic HUD cards, and realistic planetary visuals. Every screen prioritizes spatial immersion first, keeping controls lightweight, scannable, and tactile.

## Colors

The palette anchors on deep cosmic navy surfaces (`#080D1E` to `#1A1F30`) rather than pure `#000000` so light starlight text (`#DDE1FA`) remains crisp without halation. Luminous cyan (`#8ED5FF` / `#38BDF8`) serves as the primary interactive and orbital highlight, cosmic purple (`#D0BCFF` / `#571BC1`) marks secondary comparisons and deep-space telemetry, and solar amber (`#FFC176`) is reserved for solar data and key astronomical highlights.

```yaml
colors:
  primary: "#8ED5FF"
  on-primary: "#00354A"
  primary-container: "#38BDF8"
  on-primary-container: "#004965"
  secondary: "#D0BCFF"
  on-secondary: "#3C0091"
  secondary-container: "#571BC1"
  on-secondary-container: "#C4ABFF"
  tertiary: "#FFC176"
  on-tertiary: "#472A00"
  tertiary-container: "#F1A02B"
  on-tertiary-container: "#613B00"
  error: "#FFB4AB"
  on-error: "#690005"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  background: "#080D1E"
  on-background: "#DDE1FA"
  surface: "#0E1324"
  surface-dim: "#080D1E"
  surface-bright: "#34384B"
  surface-container-lowest: "#080D1E"
  surface-container-low: "#161B2C"
  surface-container: "#1A1F30"
  surface-container-high: "#24293B"
  surface-container-highest: "#2F3447"
  on-surface: "#DDE1FA"
  surface-variant: "#3E484F"
  on-surface-variant: "#BDC8D1"
  outline: "#87929A"
  outline-variant: "#3E484F"
  inverse-surface: "#DDE1FA"
  inverse-on-surface: "#2B3042"
  inverse-primary: "#00668A"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

Aetheris uses **Red Hat Text** for geometric, futuristic display and section headings, **Instrument Sans** for clean, legible body copy and UI controls, and **Source Code Pro** for tabular astronomical metrics, orbital distances, temperatures, and coordinates.

```yaml
typography:
  display-xl:
    fontFamily: "Red Hat Text"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 70px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.15px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-lg:
    fontFamily: "Source Code Pro"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop screens use a 12-column fluid observatory grid (max-width `1440px`) with generous `32px` outer margins and `24px` column gutters, allowing the solar system canvas to breathe. On mobile (`390px`), grids collapse to single-column or 2-column metric pairs with `16px` page margins. A strict `4px` / `8px` spatial rhythm governs all internal padding and gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **Glassmorphism and Tonal Layering**. Floating HUD panels, planet detail drawers, and navigation bars use translucent `surface-container-low` / `surface-container` fills (`bg-surface-container/75`) paired with `backdrop-blur-md` and crisp `1px` `outline-variant/40` borders. Subtle ambient cyan or violet glow halos (`shadow-[0_0_24px_rgba(56,189,248,0.18)]`) highlight active planets and primary actions without heavy drop shadows.

## Shapes

UI containers blend precision instrumentation with orbital softness: pills (`rounded-full`) for navigation tabs, planet selector chips, and primary CTAs; medium-large rounded corners (`rounded-lg` / `rounded-xl`) for glassmorphic telemetry cards and drawers; and circular frames (`rounded-full`) for planetary thumbnails and orbital rings.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Orbital motion is continuous, serene, and weightless, while UI transitions are crisp and responsive. Hovering a planet scales it smoothly (`scale-110`) and intensifies its atmospheric halo within `200ms`. Detail panels and drawers enter with an ease-out deceleration curve over `300ms`. Always respect `prefers-reduced-motion` and animate only `transform` and `opacity`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Curious, precise, and awe-inspiring—like a modern planetarium curator. Avoid dry textbook phrasing and avoid hype buzzwords.
- **Capitalisation:** Sentence case for body copy, descriptions, and secondary labels; Title Case for planet names and navigation items; uppercase tracking for the hero display statement (`EXPLORE THE UNIVERSE`) and micro-telemetry labels.
- **Numbers & units:** Always use `tabular-nums` in `Source Code Pro` for distances (`149.6M km`), diameters (`12,742 km`), temperatures (`15 °C`), and orbital periods (`365.25 days`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
