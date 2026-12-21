# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three overlapping groups, with equal weight:

- Developers who code for long hours and want a theme with personality that stays comfortable to read.
- Developers with access needs, such as low vision, colourblindness or light sensitivity.
- People who choose a theme for its synthwave and Outrun look.

People who make ports of the palette are a secondary audience, served by the docs.

## Product Purpose

Pitaya Smoothie is a free, open source family of colour themes for VS Code.
It gives developers a bold, neon look without giving up readability.

The website is there to get people to install it.

## Positioning

Accessible themes with WCAG conformant contrast,
balanced colours and a colourblind-friendly palette, in an Outrun style.
Contrast is checked every time the themes are built, so it is a tested property and not only an intention.

## Operating Context

- People install the extension from the VS Code Marketplace or Open VSX,
  then choose a theme with **Preferences: Color Theme**.
- The website is one static page, `index.html`, served by GitHub Pages from the root of `main`.
- `node build.mjs` generates the themes, `docs/COLOURS.md`
  and the parts of `index.html` between `build:` comments.
  Those parts must not be edited by hand.

## Capabilities and Constraints

- Five themes, each with and without italics:
  Pitaya smoothie (the original), Pitaya sorbet (Soft dark),
  Pitaya milkshake (Light), Pitaya neon (High contrast)
  and Pitaya neon spring (High contrast, with a green accent instead of pink).
- `src/palette.json` is the only place where colours are written.
- The style guide calls the variants Vibrant, Blend, Light, High Contrast and High Contrast Spring.
  Public pages use the Pitaya names.
- The build uses Node.js with no dependencies.
- Semantic highlighting is off for now.
- VS Code's new interface ignores the theme's line on top of the active tab.

## Brand Commitments

- The name Pitaya Smoothie, and the label "Pitaya smoothie" for the original theme,
  so people who already use it keep their settings.
- Inspired by Ultraviolet, Pantone's colour of the year 2018, and the Outrun aesthetic.
- The logos in `images/logos/`.
- British English.

## Evidence on Hand

- Screenshots of every theme in the real VS Code interface, in `images/demos/`.
- Simulations of protanopia, deuteranopia and tritanopia, in `images/demos/python-*.png`.
- Contrast figures for every theme, calculated by the build and shown on the website.
- There are no testimonials, user research or tests with colourblind people in this repository.
  Do not invent any, or any install numbers.

## Product Principles

1. Readability wins over style when the two conflict.
2. Claims about accessibility must be checked, and their exceptions stated.
3. No colour should stand out more than the rest without a reason.
4. Every theme is a full member of the family, not a side version of the original.
5. One source for the colours: change the palette, then generate everything else.

## Accessibility & Inclusion

- Code, comments and line numbers: at least 4.5:1 (WCAG AA), and 7:1 (AAA) in Pitaya neon.
- Borders and indicators that carry meaning: at least 3:1.
- Known exceptions: comments inside selected text,
  and terminal blue and magenta, which are hard to tell apart with deuteranopia.
- Every theme has a version without italics.
- "WCAG conformant" refers to contrast.
  The website has not been audited against the rest of WCAG yet.
