# Design System

## Overview

The visual direction is "mineral precision": deep blue-black surfaces, laboratory white, quartz blue, and restrained ice tones. The site uses real material imagery, wide type, tight factual groupings, and large cinematic chapter spacing. It must feel specific to industrial quartz rather than like a reusable corporate template.

## Color

- `--ink`: `oklch(0.18 0.025 248)` — primary text and dark surfaces.
- `--ink-soft`: `oklch(0.30 0.025 248)` — secondary dark surface.
- `--quartz`: `oklch(0.58 0.14 235)` — primary action and focus color.
- `--quartz-bright`: `oklch(0.72 0.13 220)` — dark-surface highlight.
- `--ice`: `oklch(0.96 0.012 225)` — brand-tinted light section.
- `--white`: `oklch(0.995 0 0)` — principal page background.
- `--muted`: `oklch(0.46 0.025 248)` — secondary copy, verified for AA contrast.
- `--line`: `oklch(0.88 0.012 235)` — separators.

The strategy is committed rather than neutral: the homepage hero and final action are saturated blue-black, while content sections alternate true white and ice.

## Typography

Use Satoshi for the primary English type system with `system-ui` fallback. Headlines are broad and compact, with a minimum letter spacing of `-0.04em`; body text stays between 16 and 19 pixels with a maximum line length of 70 characters. Homepage display copy is limited to two desktop lines and three mobile lines.

## Layout

- Shared content width: `min(100% - 2rem, 1240px)`.
- Hero display width: up to 1180 pixels.
- Major section padding: `clamp(6rem, 12vw, 11rem)`.
- Tight factual groups remain visually close; narrative chapters receive much larger separation.
- Desktop capability bento: 12 columns by 2 rows with dense flow and exact 24-cell occupancy.
- Inner pages use wide editorial bands, specifications, and media rather than repeated card grids.

## Components

- Floating navigation: solid near-white surface, slim border, compact brand mark, accessible mobile disclosure.
- Buttons: 46-pixel minimum height, high-contrast solid primary and restrained secondary treatment.
- Capability bento: one dominant physical-image panel plus two factual panels.
- Application accordion: four vertical media panels that expand on pointer hover and keyboard focus; stacked disclosure on mobile.
- Process chapter: pinned title and progressive stages on large screens; normal document flow on small screens and reduced motion.
- Contact band: direct email, telephone, and WhatsApp actions; no data-collecting web form.

## Motion

GSAP with ScrollTrigger is limited to two explanatory patterns: a desktop-only pinned process chapter and a word-by-word material statement reveal. Entry motion and scrubbing are disabled when reduced motion is requested. Interactive feedback uses 150–300 millisecond CSS transitions and never shifts layout.

## Accessibility

Use semantic HTML, one `h1` per route, skip navigation, visible `:focus-visible` rings, keyboard-operable accordions, 44-pixel targets, useful image alternatives, and no color-only state. Content must remain fully visible before animation initializes.
