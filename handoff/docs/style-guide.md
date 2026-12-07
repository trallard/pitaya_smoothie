# Pitaya Smoothie style guide

> **v0.7**, last updated 7 December 2026.
> The structure follows the [Catppuccin style guide](https://github.com/catppuccin/catppuccin/blob/main/docs/style-guide.md).

This guide explains how to apply the Pitaya Smoothie palette consistently when you build a port
(an editor theme, a terminal theme or any other app).
Exact values for every variant are in [`COLOURS.md`](../COLOURS.md) (hex,
RGB and OKLCH) and [`pitaya-smoothie-tokens.json`](../pitaya-smoothie-tokens.json).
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
  Error, warning, success and info use colours that no syntax role uses,
  so a problem never looks like code.
- **Legibility wins.**
  If following this guide makes something hard to read in a specific app,
  change it and note why.

## Variants

| Variant | Type | Base | Character |
|---|---|---|---|
| Blend | Dark | `#201744` | Softer neon, halfway to pastel, on a slightly lighter ultraviolet |
| Vibrant | Dark | `#181036` | The original theme: neon on deep ultraviolet |
| High Contrast | Dark (VS Code `hc-black`) | `#050214` | Everything at 7:1 or more, with borders around every region |
| Light | Light | `#F0EFFC` | Deep inks on a pale lilac page |

Published names: Pitaya smoothie (unchanged), Pitaya sorbet (Soft dark),
Pitaya milkshake (Light), Pitaya neon (High contrast).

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
| Selection | Surface 1 at 80% (Light: Surface 0 at 90%; High Contrast: Surface 2 with Text) |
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

### Regular colours

| Index | Name | Blend | Vibrant | High Contrast | Light |
|---|---|---|---|---|---|
| color0 | black | `#423183` | `#392B70` | `#2A1F5C` | `#BEB9F0` |
| color1 | red | `#FA798E` | `#FD617F` | `#FE6D86` | `#B51346` |
| color2 | green | `#80E190` | `#60DC7A` | `#60DC7A` | `#016325` |
| color3 | yellow | `#FAA64E` | `#FB9607` | `#FB9607` | `#854D01` |
| color4 | blue | `#94AFF8` | `#83A3FE` | `#83A3FE` | `#41569D` |
| color5 | magenta | `#BD96FD` | `#B585FE` | `#B585FE` | `#6A3AA7` |
| color6 | cyan | `#5EC9CB` | `#21C4C7` | `#21C4C7` | `#096B6C` |
| color7 | white | `#CAC6F6` | `#CFCCF6` | `#E9E8FB` | `#352769` |

### Bright colours

| Index | Name | Blend | Vibrant | High Contrast | Light |
|---|---|---|---|---|---|
| color8 | brightBlack | `#8C8BB7` | `#8786AC` | `#9594BA` | `#6E5EBD` |
| color9 | brightRed | `#FF9EAB` | `#FE8E9D` | `#FE98A5` | `#9B0239` |
| color10 | brightGreen | `#97F8A6` | `#79F490` | `#79F490` | `#02501D` |
| color11 | brightYellow | `#FFC58E` | `#FEB772` | `#FEB772` | `#6E3F02` |
| color12 | brightBlue | `#B1C7FE` | `#A2BCFE` | `#A2BCFE` | `#32458A` |
| color13 | brightMagenta | `#CFB4FF` | `#C6A5FF` | `#C6A5FF` | `#592794` |
| color14 | brightCyan | `#76E0E2` | `#47DBDE` | `#47DBDE` | `#00595A` |
| color15 | brightWhite | `#EBEBF3` | `#F6F6FD` | `#FFFFFF` | `#4D3C90` |

### ANSI colour generation

- Normal colours keep the published theme's Outrun look:
  red is Crimson (error), green Spring, yellow Marigold (warning),
  blue Periwinkle, magenta Medium Purple and cyan Topaz (success).
  Blue and magenta are hard to tell apart with deuteranopia;
  accepted.
- Bright colours keep the same hue and chroma and raise OKLCH lightness by 0.07.
  In Light they are 0.06 darker,
  so they keep their contrast on the pale background.
- Black is Surface 1;
  it is for backgrounds and inverse text, not for reading on Base.
- Bright black is the comment colour (Light: Overlay 2),
  so dim text such as shell suggestions stays readable.
- White is Subtext 1 and bright white is Text.
  In Light, white and bright white are dark (Subtext 1 and Subtext 0),
  as is usual for light terminal themes.

Ready-made themes for iTerm2, Windows Terminal,
Ghostty and Alacritty are generated from the tokens JSON with `build_terminal_themes.py`
and live in the `trallard/pitaya-smoothie-iterm` repository.

## Code editors

### Language defaults

Agreed in v0.7; constants confirmed and strings changed to Topaz 7 December 2026.
The Pitaya Syntax Mapping page shows it in eight languages.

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
| Parameters | `fruit`, `ice`, `path` | A lighter Periwinkle (Vibrant `#ACC3FF`) | Italic |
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

Comment colour by variant:

| | Blend | Vibrant | High Contrast | Light |
|---|---|---|---|---|
| Comments | `#8C8BB7` | `#8786AC` | `#9594BA` | `#4D3C90` |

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
| Changed text on those lines | 65% border, no extra tint (Light: a further 10% tint with a 60% border) |
| Edited lines | Marigold gutter bar only (VS Code has no line tint for edited lines) |
| Gutter bars | 65% alpha for added, 60% for removed and edited |
| Diff headers and file paths | Periwinkle |

Tints are chosen so every syntax colour and comments reach their contrast target on changed text;
the exact VS Code values are in the tokens JSON under each variant's `diff.vscode` key.

### Debugging

| Element | Colour |
|---|---|
| Breakpoint icon | Crimson |
| Line being executed | Marigold, 7% tint |
| Selected stack frame | Topaz, 7% tint |

High Contrast has no tints here: the gutter arrow marks the line.

## Variant notes

- **High Contrast:** separate regions with borders, not fills.
  Borders use `#887CD4` (`contrastBorder`);
  the active tab and focus use Hot Pink (`contrastActiveBorder`).
  Selected text is Text on Surface 2 (8.9:1), as VS Code cannot outline a selection.
  Orchid and Crimson are lightened so they reach 7.5:1.
- **Light:** comments use Subtext 0 and line numbers Overlay 2.
  Yellow is a dark olive and Marigold an ochre brown here;
  they are far enough apart (ΔE 0.065).
  Changed text in diffs keeps a tint here, unlike the dark variants.
- **Blend:** neutrals sit between Vibrant and the old Pastel,
  with a little more chroma than Vibrant.
  Its accents and semantic colours are halfway between the two.

## Accepted limits

- Periwinkle (functions) and Sapphire (info) are close in every variant (ΔE about 0.04).
  Info always comes with an icon or a squiggle, so colour is never the only signal.
- Terminal blue and magenta are hard to tell apart with deuteranopia.
- Yellow leans mustard in Vibrant (`#DEC448`), to stay in the balanced lightness band.
