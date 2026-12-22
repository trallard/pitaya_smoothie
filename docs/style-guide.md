# Pitaya Smoothie style guide

> The structure follows the [Catppuccin style guide](https://github.com/catppuccin/catppuccin/blob/main/docs/style-guide.md).

This guide explains how to apply the Pitaya Smoothie palette consistently when you build a port
(an editor theme, a terminal theme or any other app).
Exact values for every variant are in [`COLOURS.md`](./COLOURS.md) (hex,
RGB and OKLCH) and [`palette.generated.json`](../palette.generated.json).
This guide says which colour goes where.

## Principles

- **Synthwave, not shouty.**
  The palette comes from Ultraviolet and the neon of Outrun,
  but every accent sits in a narrow band of perceptual lightness (OKLCH),
  so no colour jumps out of the page.
- **Accessible by default.**
  Text, including syntax colours, comments and line numbers,
  must reach at least 4.5:1 against the background it sits on.
  Non-text elements (borders, icons, indicators) must reach at least 3:1.
  In High Contrast, syntax and UI text reach at least 7:1.
- **Meaning has its own hues.**
  Error, warning and info use colours that no valid code uses,
  so a problem never looks like code.
  Success is the exception: it shares Topaz with strings.
- **Legibility wins.**
  If following this guide makes something hard to read in a specific app,
  change it and note why.

## Variants

| Variant | Type | Character |
|---|---|---|
| Blend | Dark | Softer neon, halfway to pastel, on a slightly lighter ultraviolet |
| Vibrant | Dark | The original theme: neon on deep ultraviolet |
| High Contrast | Dark (VS Code `hc-black`) | Everything at 7:1 or more, with borders around every region |
| High Contrast Spring | Dark (VS Code `hc-black`) | High Contrast with a green accent instead of pink |
| Light | Light | Deep inks on a pale lilac page |

Published names: Pitaya smoothie (unchanged), Pitaya sorbet (Soft dark),
Pitaya milkshake (Light), Pitaya neon (High contrast),
Pitaya neon spring (High contrast).

## Palette

Every variant has the same named colours.

- **Accents (8):** Medium Purple, Periwinkle, Spring,
  Yellow, Hot Pink, Lilac Lavender, Salmon, Orchid.
- **Semantic (4):** Crimson (error),
  Marigold (warning), Topaz (success), Sapphire (info).
- **Neutrals (12):** Text, Subtext 1, Subtext 0, Overlay 2, Overlay 1,
  Overlay 0, Surface 2, Surface 1, Surface 0, Base, Mantle, Crust.
  All neutrals use the Midnight hue (288°).

## General usage

### Background colours

| Element | Colour |
|---|---|
| Main background (editor, document) | Base |
| Secondary panes (sidebars, panels, inactive tabs) | Mantle |
| Tertiary surfaces (status bar, title bar, tab strip) | Crust |
| Hover | Surface 0 |
| Current line | Surface 0 at 50%, with a Surface 0 border (High Contrast: border only) |
| Selection | Surface 1 at 80% (Light: Surface 0 at 85%; High Contrast: Surface 2 with Text) |
| Inputs and dropdowns | Mantle, with an Overlay 1 border |
| Buttons | Surface 2 with Text; Surface 1 on hover |
| Decorative borders and dividers | Surface 0 |
| Borders that must reach 3:1 | Overlay 1 (High Contrast: `contrastBorder`) |
| Active tab, active panel and other active markers | Topaz (High Contrast: Hot Pink) |
| Cursor | Hot Pink |

Selected comments are the one exception to the contrast rule:
they drop to 3.6:1 in Blend and 3.8:1 in Vibrant while selected,
in exchange for a selection that is easy to see.
Every syntax colour still reaches 4.5:1.

### Typography

| Element | Colour |
|---|---|
| Body text | Text |
| Secondary text, sub-headlines | Subtext 1 |
| Labels, placeholders, inactive text | Subtext 0 |
| Links, URLs | Medium Purple |
| Success | Topaz |
| Warning | Marigold |
| Error | Crimson |
| Info | Sapphire |
| Tags and pills | Medium Purple |

## Terminals

### Window colours

| Element | Colour |
|---|---|
| Background | Base |
| Foreground | Text |
| Cursor | Hot Pink |
| Cursor text | Base |
| Selection background | Surface 1 (Light: Surface 0) |
| Selection text | Text |
| Active border | Topaz (High Contrast: Hot Pink) |
| Inactive border | Surface 1 (High Contrast: `contrastBorder`) |
| Bell border | Marigold |

### ANSI colours

| Name | Regular | Bright |
|---|---|---|
| black | Surface 1 | Comment colour (Light: Overlay 2) |
| red | Crimson | Lighter Crimson |
| green | Spring | Lighter Spring |
| yellow | Marigold | Lighter Marigold |
| blue | Periwinkle | Lighter Periwinkle |
| magenta | Medium Purple | Lighter Medium Purple |
| cyan | Topaz | Lighter Topaz |
| white | Subtext 1 | Text (Light: Subtext 0) |

The exact values for each variant are in [`COLOURS.md`](./COLOURS.md), under "Terminal (ANSI)".

- The lighter colours keep the same hue and chroma and raise OKLCH lightness by 0.07.
  In Light they are 0.06 darker instead,
  so they keep their contrast on the pale background.
- Black is for backgrounds and inverse text, not for reading on Base.
- Bright black is readable, for dim text such as shell suggestions.
- In Light, white and bright white are dark,
  as is usual for light terminal themes.

Ready-made themes for iTerm2, Ghostty, Warp, Windows Terminal and Alacritty
are generated from `palette.generated.json` with `build_terminal_themes.py`
and live in the [`trallard/pitaya-smoothie-terminals`](https://github.com/trallard/pitaya-smoothie-terminals) repository.

## Code editors

### Language defaults

| Role | Examples | Colour | Style |
|---|---|---|---|
| Control keywords | `import`, `if`, `return`, `for` | Hot Pink | Italic |
| Declarations | `def`, `class`, `fn`, `func`, `const`, `struct` | Medium Purple | |
| Operators | `=`, `>`, `->`, `&&`, `??` | Medium Purple | |
| Strings | `"pitaya"`, template strings | Topaz | |
| Functions | definitions and calls | Periwinkle | Italic for definitions |
| Built-in functions and macros | `print`, `len`, `echo`, `format!` | Periwinkle | Never italic |
| Types and classes | `str`, `float`, `Smoothie`, `Option` | Yellow | |
| Numbers | `0.7`, `3` | Salmon | |
| Constants | `None`, `True`, `nil`, `null` | Salmon | |
| Attributes and properties | `fruit.sweetness`, `self.base`, CSS properties | Lilac Lavender | |
| Parameters | `fruit`, `ice`, `path` | A lighter Periwinkle | Italic |
| Decorators and Rust attributes | `@dataclass`, `#[derive]` | Orchid | |
| Comments | `# …`, `// …` | Comment colour | Italic |
| Escape sequences | `\n`, `\t` | Salmon | |
| Invalid code | | Crimson | |
| Punctuation | `( ) { } , ;` | Subtext 1 | |
| `self` and `this` | `self`, `this`, `super` | Same as parameters | Italic |
| Variables and user-defined constants | `const user` | Text | |
| CSS class and ID selectors | `.theme`, `#app` | Yellow | |
| CSS pseudo-classes | `:hover` | Orchid | |
| Keys in JSON, YAML and INI | `"name":` | Lilac Lavender | |

Map general scopes first (`string`, `keyword`, `entity.name.type`).
Add a language-specific scope only when a grammar does not fit the general rule.
Semantic highlighting is off for now.

The comment and parameter colours are in [`COLOURS.md`](./COLOURS.md), under "Editor".

### Markup and Markdown

| Element | Colour |
|---|---|
| Headings | Periwinkle, bold, at every level |
| Bold | Yellow |
| Italic | Medium Purple |
| List markers | Hot Pink |
| Quotes | Subtext 0, italic |
| Inline code | Subtext 0 |
| Links | Medium Purple |
| HTML and XML tags | Medium Purple |

### General editor UI

| Element | Colour |
|---|---|
| Cursor | Hot Pink |
| Current line, selection | See Background colours |
| Line numbers | Comment colour (Light: Overlay 2) |
| Active line number | Topaz |
| Errors, warnings, info | Crimson, Marigold, Sapphire |
| Hints | Subtext 0 |
| Links | Medium Purple |
| Current search match | Hot Pink border, 7% Hot Pink tint |
| Other search matches | Medium Purple border, 7% Medium Purple tint |
| Same word, same text as the selection | Overlay 1 border, no fill |
| Same word where it is written to | Overlay 2 border, no fill |
| Matching bracket | Hot Pink border at 65%, no fill |
| Indent guides | Surface 1; active guide Topaz |
| Rulers and whitespace marks | Surface 1 |
| Minimap | Search Medium Purple, selection Overlay 2, errors Crimson and warnings Marigold at 60% |
| Scrollbar | Overlay 2 at 80%; solid on hover; Hot Pink while dragging |

High Contrast drops the search tints and keeps the borders.

### Rainbow brackets

In order: Medium Purple, Yellow, Orchid, Spring, Periwinkle, Salmon.
This order keeps neighbouring levels as far apart as possible
(ΔE 0.17 or more in every variant).
Unmatched brackets use Crimson.
Avoid the semantic colours so brackets never look like diagnostics.

### Diff and merge

| Element | Colour |
|---|---|
| Added lines | Topaz, 7% tint (Light: 8%; High Contrast: none) |
| Removed lines | Crimson, 7% tint (Light: 8%; High Contrast: none) |
| Changed text on those lines | 65% border, no extra tint (Light: a further 7% tint with a 70% border) |
| Edited lines | Marigold gutter bar only (VS Code has no line tint for edited lines) |
| Gutter bars | 65% alpha for added, 60% for removed and edited |
| Diff headers and file paths | Periwinkle |

Tints are chosen so every syntax colour and comments reach their contrast target on changed text;
the exact values are in the theme files, under the `diffEditor.*` keys.

### Debugging

| Element | Colour |
|---|---|
| Breakpoint icon | Crimson |
| Line being executed | Marigold, 7% tint |
| Selected stack frame | Topaz, 7% tint |

High Contrast has no tints here: the gutter arrow marks the line.

## Variant notes

- **High Contrast:** separate regions with borders, not fills.
  Borders use Overlay 0 (`contrastBorder`);
  the active tab and focus use Hot Pink (`contrastActiveBorder`).
  Selected text is Text on Surface 2 (8.9:1), as VS Code cannot outline a selection.
  Orchid and Crimson are lightened so they reach 7.5:1.
- **High Contrast Spring:** High Contrast for people who would rather not have pink.
  Spring (11.7:1) takes every UI job Hot Pink has elsewhere:
  cursor, focus and active borders (`contrastActiveBorder`), search matches,
  matching brackets, the dragged scrollbar and Markdown list markers.
  Control keywords use Medium Purple, italic, so they stay apart from declarations by style.
  Strings stay Topaz, so Spring is not used for any other syntax.
  In `palette.json` these come from the `accent` and `keywords` names,
  which are Hot Pink in every other variant.
- **Light:** comments use Subtext 0 and line numbers Overlay 2.
  Yellow is a dark olive and Marigold an ochre brown here;
  they are far enough apart (ΔE 0.065).
  Changed text in diffs keeps a tint here, unlike the dark variants.
- **Blend:** neutrals sit between Vibrant and the old Pastel,
  with a little more chroma than Vibrant.
  Its accents and semantic colours are halfway between the two.

## Why these colours

The palette started from the original Pitaya Smoothie theme, which used about 60 colours.
These are the main choices behind the current set, so they do not have to be worked out again.

- **Strings are Topaz,** a calmer version of the bright teal in the original theme.
  We tried green (Spring), but it changed the look of the theme too much.
- **Operators are Medium Purple,** close to the purple most of them had in the original.
  Lilac Lavender was too easy to confuse with the attributes next to them, as in `self.scoops > 2`.
- **Success and added lines are Topaz, not green,**
  because it is easier to tell apart from Crimson with deuteranopia.
- **Lilac Lavender replaced Rose** for attributes, because Rose was too close to the error colour.
- **Lime was dropped** because it looked out of place on built-in functions.
- **Mint was dropped** because it sat too close to both Spring and Topaz.
- **Terminal green is Spring and cyan is Topaz.**
  With Topaz as green, no cyan was different enough from the colours around it.

## Accepted limits

- Periwinkle (functions) and Sapphire (info) are close in every variant (ΔE about 0.04).
  Info always comes with an icon or a squiggle, so colour is never the only signal.
- Terminal blue and magenta are hard to tell apart with deuteranopia.
- Yellow leans mustard in Vibrant, to stay in the balanced lightness band.
