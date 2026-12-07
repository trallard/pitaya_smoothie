# Handoff: Pitaya Smoothie balanced colour system

For Claude Code, working in `trallard/pitaya_smoothie`.
Version 0.7, 3 December 2026 (first agreed 28 November 2026).
Files in this folder:

- `pitaya-smoothie-tokens.json`:
  every colour, machine-readable, including terminal and diff colours.
- `COLOURS.md`: every colour in hex, RGB and OKLCH.
- `colour-system-decisions.md`: decisions log, open questions and pending actions.
- `docs/style-guide.md`: draft style guide (which colour goes where).
- `site/index.html`: the new website.
- Terminal themes are not in this repository:
  they live in `trallard/pitaya-smoothie-iterm`
  (iTerm2, Windows Terminal, Ghostty and Alacritty, one per variant,
  plus `build_terminal_themes.py` to rebuild them from this folder's tokens JSON).
- `snapshots/`: frozen copy of v0.7, for reference only.
  v0.6 is on the `trallard/theme-overhaul-stash` branch.

Reference pages: Pitaya Colour Round (v0.7 decisions), Pitaya Syntax Mapping,
OKLCH palettes - WIP, Pitaya Hue Map (claude.ai artifacts).

## What changed and why

- The theme moves from one dark theme to **four variants**:
  Vibrant (the existing dark theme), Blend, Light and High Contrast.
  Blend replaced the earlier Pastel variant on 3 December 2026.
- All variants use **balanced lightness**:
  accents and semantic colours sit in a narrow lightness band so no colour jumps out.
  Vibrant uses OKLCH lightness 0.70 to 0.82.
- Semantic colours (error, warning, success, info) have **their own hues**,
  separate from the accents.
- Neutrals use the **Midnight** hue (288°).
  The vibrant Base is unchanged, `#181036`.
- **8 accents:** Medium Purple, Periwinkle, Spring,
  Yellow, Hot Pink, Lilac Lavender, Salmon, Orchid.
- **4 semantic colours:**
  Crimson (error), Marigold (warning), Topaz (success), Sapphire (info).
- Changes in v0.7 (3 December): Lilac Lavender replaces Rose;
  Lime and Mint are dropped;
  Topaz (the published theme's teal) moves from strings to success and added lines;
  Spring `#60DC7A` moves from success to strings;
  operators go back to Medium Purple, as in the published theme;
  new terminal mapping;
  diff colours defined.
- Dropped from the old set:
  Blush, Lavender (`#A599E9`), Rose, Lime, Mint, Scarlet and Amber.
  Where the current theme uses them, map by role (see migration hints).

## Before you start: decisions still open

Do not guess these.
Ask Tania, or leave a clearly marked TODO.

1. **Constants:** settled 7 December 2026.
   They share Salmon with numbers.
2. **Variant names:** settled 7 December 2026.
   Labels: Pitaya smoothie (unchanged), Pitaya sorbet (Soft dark),
   Pitaya milkshake (Light), Pitaya neon (High contrast).
   Keep the existing theme label exactly as published.
   Every variant ships with and without italics (8 theme files).
3. **Line numbers:** settled 7 December 2026.
   They use the comment colour in Blend, Vibrant and High Contrast.
   Light keeps Overlay 2 (4.6:1).
4. **Close pairs** (OKLab ΔE under 0.06, hard to tell apart side by side).
   Only one is left, in every variant,
   and it is between a syntax colour and the info colour:
   - Blend: Periwinkle and Sapphire (0.039)
   - Vibrant: Periwinkle and Sapphire (0.044)
   - Light: Periwinkle and Sapphire (0.046)
   - High Contrast: Periwinkle and Sapphire (0.044)
5. **Balanced Yellow** is a mustard (`#DEC448` in Vibrant);
   confirm it still reads as yellow in real code.

## Syntax roles

Agreed in v0.7; constants confirmed 7 December 2026.
The Pitaya Syntax Mapping page shows them in eight languages;
the website already uses them.

| Role | Colour | Style | Example TextMate scopes |
|---|---|---|---|
| Control keywords | Hot Pink | Italic | `keyword.control`, `keyword.other.import`, `storage.modifier` |
| Declarations | Medium Purple | | `storage.type` (`def`, `class`, `fn`, `func`, `const`, `struct`) |
| Operators | Medium Purple | | `keyword.operator` |
| Strings | Spring | | `string` |
| Functions | Periwinkle | Italic for definitions | `entity.name.function`, `meta.function-call` |
| Built-in functions and macros | Periwinkle | Never italic | `support.function`, `entity.name.function.macro` |
| Types and classes | Yellow | | `entity.name.type`, `entity.name.class`, `support.type`, `support.class` |
| Numbers | Salmon | | `constant.numeric` |
| Constants | Salmon | | `constant.language` (`None`, `True`, `nil`, `null`) |
| Attributes and properties | Lilac Lavender | | `variable.other.property`, `variable.other.member`, `entity.other.attribute-name`, CSS and JS object properties |
| Parameters | `editor.parameters` in the tokens (a lighter Periwinkle) | Italic | `variable.parameter` |
| Decorators and Rust attributes | Orchid | | `meta.decorator`, `entity.name.function.decorator`, `meta.attribute.rust` |
| Comments | `editor.comments` | Italic | `comment`, `punctuation.definition.comment` |
| Invalid code | Crimson (error) | | `invalid` |
| Markdown | Headings Periwinkle (bold), bold Yellow, italic Medium Purple, list markers Hot Pink, quotes Subtext 0 (italic), inline code Subtext 0, link text Medium Purple, link URLs Subtext 0 | | `markup.*` |

Semantic colours go to `editorError.foreground`,
`editorWarning.foreground`, `editorInfo.foreground`,
the matching `editorOverviewRuler.*`, `minimap*` and `problemsErrorIcon` keys,
and the git and test decorations (success uses Topaz).

## Diff colours

Added lines use Topaz (success), removed lines Crimson (error),
and edited lines Marigold (warning).
In VS Code an edited line only gets a gutter bar;
line tints exist only for added and removed lines.

- Blend and Vibrant: 7% tint on added and removed lines.
  Changed text has no extra tint, only a 65% border (`A6`).
- High Contrast: no fills.
  Changed text has a 65% border, and the gutter bars mark the lines.
- Light: 8% tint on lines, a further 10% on changed text,
  with a 60% border (`98`).
- Every syntax colour and comments reach 4.5:1 on these backgrounds (7:1 in High Contrast).
  In the dark variants the borders reach 3:1.
- Keep the fully transparent values (`00`):
  if a key is missing, VS Code uses its own default tint.
- Gutter bars use the published theme's alpha:
  65% (`A6`) for added, 60% (`98`) for removed and edited.

The values below are ready to paste;
they are also in the tokens JSON under each variant's `diff.vscode` key.

| Key | Blend | Vibrant | Light | High Contrast |
|---|---|---|---|---|
| `diffEditor.insertedLineBackground` | `#5EC9CB12` | `#21C4C712` | `#096B6C14` | `#21C4C700` |
| `diffEditor.removedLineBackground` | `#FA798E12` | `#FD617F12` | `#B5134614` | `#FE6D8600` |
| `diffEditor.insertedTextBackground` | `#5EC9CB00` | `#21C4C700` | `#096B6C1A` | `#21C4C700` |
| `diffEditor.removedTextBackground` | `#FA798E00` | `#FD617F00` | `#B513461A` | `#FE6D8600` |
| `diffEditor.insertedTextBorder` | `#5EC9CBA6` | `#21C4C7A6` | `#096B6C98` | `#21C4C7A6` |
| `diffEditor.removedTextBorder` | `#FA798EA6` | `#FD617FA6` | `#B5134698` | `#FE6D86A6` |
| `editorGutter.addedBackground` | `#5EC9CBA6` | `#21C4C7A6` | `#096B6CA6` | `#21C4C7A6` |
| `editorGutter.deletedBackground` | `#FA798E98` | `#FD617F98` | `#B5134698` | `#FE6D8698` |
| `editorGutter.modifiedBackground` | `#FAA64E98` | `#FB960798` | `#854D0198` | `#FB960798` |
| `minimapGutter.addedBackground` | `#5EC9CB98` | `#21C4C798` | `#096B6C98` | `#21C4C798` |
| `minimapGutter.deletedBackground` | `#FA798E98` | `#FD617F98` | `#B5134698` | `#FE6D8698` |
| `minimapGutter.modifiedBackground` | `#FAA64E98` | `#FB960798` | `#854D0198` | `#FB960798` |

Also set the matching `gitDecoration.*` keys
(added Topaz, modified Marigold,
deleted Crimson) and keep `diffEditor.diagonalFill` a neutral (Surface 0).

## Variants

Contrast is WCAG 2.x against that variant's Base.
Every accent and semantic colour reaches at least 4.5:1 in every variant,
and at least 7:1 in High Contrast.

### Vibrant: Pitaya smoothie (`uiTheme: vs-dark`)

Replaces the current theme.
Comments are Slate 300, the current comment colour.

| Group | Name | Hex | Contrast on Base |
|---|---|---|---|
| Accent | Medium Purple | `#B585FE` | 6.6:1 |
| Accent | Periwinkle | `#83A3FE` | 7.4:1 |
| Accent | Spring | `#60DC7A` | 10.3:1 |
| Accent | Yellow | `#DEC448` | 10.4:1 |
| Accent | Hot Pink | `#F770BB` | 6.9:1 |
| Accent | Lilac Lavender | `#C598E7` | 7.7:1 |
| Accent | Salmon | `#ED9C8D` | 8.4:1 |
| Accent | Orchid | `#DB6AEC` | 6.2:1 |
| Semantic (error) | Crimson | `#FD617F` | 6.2:1 |
| Semantic (warning) | Marigold | `#FB9607` | 8.1:1 |
| Semantic (success) | Topaz | `#21C4C7` | 8.4:1 |
| Semantic (info) | Sapphire | `#5D9EFE` | 6.7:1 |
| Editor | Comments | `#8786AC` | 5.2:1 |
| Editor | Line numbers | `#8786AC` | 5.2:1 |
| Editor | Parameters | `#ACC3FF` | 10.3:1 |
| Neutral | Text | `#F6F6FD` | 16.7:1 |
| Neutral | Subtext 1 | `#CFCCF6` | 11.7:1 |
| Neutral | Subtext 0 | `#ABA4E9` | 7.9:1 |
| Neutral | Overlay 2 | `#887CD4` | 5.0:1 |
| Neutral | Overlay 1 | `#7364C2` | 3.7:1 |
| Neutral | Overlay 0 | `#5F4DAC` | 2.7:1 |
| Neutral | Surface 2 | `#4C3C8F` |  |
| Neutral | Surface 1 | `#392B70` |  |
| Neutral | Surface 0 | `#261C50` |  |
| Neutral | Base | `#181036` |  |
| Neutral | Mantle | `#0D0725` |  |
| Neutral | Crust | `#050214` |  |

### Blend: Pitaya sorbet (Soft dark) (`uiTheme: vs-dark`)

Replaces the earlier Pastel variant.
Accents and semantic colours sit halfway between Pastel and Vibrant
(OKLCH lightness and chroma mixed 50/50, hue kept).
The neutrals move 30% of the way from Vibrant towards Pastel in lightness,
with 15% more chroma than Vibrant,
so the background is a slightly lighter, rich ultraviolet.

| Group | Name | Hex | Contrast on Base |
|---|---|---|---|
| Accent | Medium Purple | `#BD96FD` | 7.1:1 |
| Accent | Periwinkle | `#94AFF8` | 7.7:1 |
| Accent | Spring | `#80E190` | 10.3:1 |
| Accent | Yellow | `#DBC66B` | 9.7:1 |
| Accent | Hot Pink | `#F488C1` | 7.2:1 |
| Accent | Lilac Lavender | `#CAA7E6` | 8.0:1 |
| Accent | Salmon | `#E9A89B` | 8.3:1 |
| Accent | Orchid | `#DD84EA` | 6.8:1 |
| Semantic (error) | Crimson | `#FA798E` | 6.5:1 |
| Semantic (warning) | Marigold | `#FAA64E` | 8.4:1 |
| Semantic (success) | Topaz | `#5EC9CB` | 8.4:1 |
| Semantic (info) | Sapphire | `#74ACFE` | 7.2:1 |
| Editor | Comments | `#8C8BB7` | 5.1:1 |
| Editor | Line numbers | `#8C8BB7` | 5.1:1 |
| Editor | Parameters | `#B9CAF7` | 10.1:1 |
| Neutral | Text | `#EBEBF3` | 14.0:1 |
| Neutral | Subtext 1 | `#CAC6F6` | 10.2:1 |
| Neutral | Subtext 0 | `#ABA2F2` | 7.2:1 |
| Neutral | Overlay 2 | `#8E7EE5` | 4.9:1 |
| Neutral | Overlay 1 | `#7A67D5` | 3.7:1 |
| Neutral | Overlay 0 | `#6751C0` | 2.8:1 |
| Neutral | Surface 2 | `#5540A2` |  |
| Neutral | Surface 1 | `#423183` |  |
| Neutral | Surface 0 | `#2F2361` |  |
| Neutral | Base | `#201744` |  |
| Neutral | Mantle | `#160F33` |  |
| Neutral | Crust | `#0D0822` |  |

### Light: Pitaya milkshake (Light) (`uiTheme: vs`)

Text is the vibrant Base.
Comments use Subtext 0, line numbers Overlay 2.

| Group | Name | Hex | Contrast on Base |
|---|---|---|---|
| Accent | Medium Purple | `#6A3AA7` | 6.6:1 |
| Accent | Periwinkle | `#41569D` | 6.1:1 |
| Accent | Spring | `#016325` | 6.6:1 |
| Accent | Yellow | `#61551A` | 6.5:1 |
| Accent | Hot Pink | `#962B6A` | 6.5:1 |
| Accent | Lilac Lavender | `#6D4584` | 6.5:1 |
| Accent | Salmon | `#9E2B1C` | 6.6:1 |
| Accent | Orchid | `#9011A1` | 6.6:1 |
| Semantic (error) | Crimson | `#B51346` | 5.9:1 |
| Semantic (warning) | Marigold | `#854D01` | 6.0:1 |
| Semantic (success) | Topaz | `#096B6C` | 5.5:1 |
| Semantic (info) | Sapphire | `#1554AB` | 6.4:1 |
| Editor | Comments | `#4D3C90` | 7.8:1 |
| Editor | Line numbers | `#6E5EBD` | 4.6:1 |
| Editor | Parameters | `#2D3E79` | 8.9:1 |
| Neutral | Text | `#181036` | 15.8:1 |
| Neutral | Subtext 1 | `#352769` | 11.2:1 |
| Neutral | Subtext 0 | `#4D3C90` | 7.8:1 |
| Neutral | Overlay 2 | `#6E5EBD` | 4.6:1 |
| Neutral | Overlay 1 | `#7668C5` | 4.1:1 |
| Neutral | Overlay 0 | `#7F72CC` | 3.6:1 |
| Neutral | Surface 2 | `#ADA7EA` |  |
| Neutral | Surface 1 | `#BEB9F0` |  |
| Neutral | Surface 0 | `#CECBF5` |  |
| Neutral | Base | `#F0EFFC` |  |
| Neutral | Mantle | `#E8E7FC` |  |
| Neutral | Crust | `#DEDDFA` |  |

### High Contrast: Pitaya neon (High contrast) (`uiTheme: hc-black`)

The vibrant colours on Crust, with Orchid and Crimson lightened to reach 7.5:1.
Separate panels, tabs and the current line with borders, not fills:
set `contrastBorder` and `contrastActiveBorder`,
and use `editor.lineHighlightBorder` with no `editor.lineHighlightBackground`.

| Group | Name | Hex | Contrast on Base |
|---|---|---|---|
| Accent | Medium Purple | `#B585FE` | 7.6:1 |
| Accent | Periwinkle | `#83A3FE` | 8.4:1 |
| Accent | Spring | `#60DC7A` | 11.7:1 |
| Accent | Yellow | `#DEC448` | 11.8:1 |
| Accent | Hot Pink | `#F770BB` | 7.8:1 |
| Accent | Lilac Lavender | `#C598E7` | 8.8:1 |
| Accent | Salmon | `#ED9C8D` | 9.5:1 |
| Accent | Orchid | `#E06FF1` | 7.5:1 |
| Semantic (error) | Crimson | `#FE6D86` | 7.6:1 |
| Semantic (warning) | Marigold | `#FB9607` | 9.2:1 |
| Semantic (success) | Topaz | `#21C4C7` | 9.5:1 |
| Semantic (info) | Sapphire | `#5D9EFE` | 7.6:1 |
| Editor | Comments | `#9594BA` | 7.0:1 |
| Editor | Line numbers | `#9594BA` | 7.0:1 |
| Editor | Parameters | `#A7BFFF` | 11.3:1 |
| Editor | contrastBorder | `#887CD4` | 5.7:1 |
| Editor | contrastActiveBorder | `#F770BB` | 7.8:1 |
| Neutral | Text | `#FFFFFF` | 20.5:1 |
| Neutral | Subtext 1 | `#E9E8FB` | 17.0:1 |
| Neutral | Subtext 0 | `#CFCCF6` | 13.3:1 |
| Neutral | Overlay 2 | `#ABA4E9` | 9.0:1 |
| Neutral | Overlay 1 | `#9A92E0` | 7.4:1 |
| Neutral | Overlay 0 | `#887CD4` | 5.7:1 |
| Neutral | Surface 2 | `#4C3C8F` |  |
| Neutral | Surface 1 | `#2A1F5C` |  |
| Neutral | Surface 0 | `#1A123D` |  |
| Neutral | Base | `#050214` |  |
| Neutral | Mantle | `#000000` |  |
| Neutral | Crust | `#000000` |  |

## Terminal (ANSI) colours

Same mapping for every variant,
chosen to keep the published theme's Outrun look (teal cyan, purple magenta).
Bright colours are the same hue and chroma made slightly lighter
(OKLCH L +0.07; in Light, 0.06 darker,
so they keep contrast on the pale background).
Contrast is against the terminal background, which is the variant's Base.

| ANSI | Source |
|---|---|
| black | Surface 1 (used for backgrounds and inverse text, so it is not meant to be read on Base) |
| brightBlack | Comment colour, so dim text such as shell autosuggestions stays readable (Light: Overlay 2) |
| red | Crimson (error) |
| green | Spring |
| yellow | Marigold (warning) |
| blue | Periwinkle |
| magenta | Medium Purple |
| cyan | Topaz (success) |
| white | Subtext 1 |
| brightWhite | Text (Light: Subtext 0, as Light text is dark) |
| cursor | Hot Pink, with Base for the text under it |
| selection | Surface 1 (Light: Surface 0) with Text |

Known limitation, accepted by Tania:
blue (Periwinkle) and magenta (Medium Purple) are hard to tell apart with deuteranopia.

| Colour | Blend | Vibrant | Light | High Contrast |
|---|---|---|---|---|
| black | `#423183` | `#392B70` | `#BEB9F0` | `#2A1F5C` |
| brightBlack | `#8C8BB7` 5.1:1 | `#8786AC` 5.2:1 | `#6E5EBD` 4.6:1 | `#9594BA` 7.0:1 |
| red | `#FA798E` 6.5:1 | `#FD617F` 6.2:1 | `#B51346` 5.9:1 | `#FE6D86` 7.6:1 |
| brightRed | `#FF9EAB` 8.5:1 | `#FE8E9D` 8.2:1 | `#9B0239` 7.5:1 | `#FE98A5` 10.0:1 |
| green | `#80E190` 10.3:1 | `#60DC7A` 10.3:1 | `#016325` 6.6:1 | `#60DC7A` 11.7:1 |
| brightGreen | `#97F8A6` 12.9:1 | `#79F490` 13.0:1 | `#02501D` 8.5:1 | `#79F490` 14.8:1 |
| yellow | `#FAA64E` 8.4:1 | `#FB9607` 8.1:1 | `#854D01` 6.0:1 | `#FB9607` 9.2:1 |
| brightYellow | `#FFC58E` 10.8:1 | `#FEB772` 10.5:1 | `#6E3F02` 7.8:1 | `#FEB772` 11.9:1 |
| blue | `#94AFF8` 7.7:1 | `#83A3FE` 7.4:1 | `#41569D` 6.1:1 | `#83A3FE` 8.4:1 |
| brightBlue | `#B1C7FE` 9.8:1 | `#A2BCFE` 9.6:1 | `#32458A` 7.8:1 | `#A2BCFE` 10.9:1 |
| magenta | `#BD96FD` 7.1:1 | `#B585FE` 6.6:1 | `#6A3AA7` 6.6:1 | `#B585FE` 7.6:1 |
| brightMagenta | `#CFB4FF` 9.2:1 | `#C6A5FF` 8.8:1 | `#592794` 8.6:1 | `#C6A5FF` 10.0:1 |
| cyan | `#5EC9CB` 8.4:1 | `#21C4C7` 8.4:1 | `#096B6C` 5.5:1 | `#21C4C7` 9.5:1 |
| brightCyan | `#76E0E2` 10.7:1 | `#47DBDE` 10.7:1 | `#00595A` 7.2:1 | `#47DBDE` 12.1:1 |
| white | `#CAC6F6` 10.2:1 | `#CFCCF6` 11.7:1 | `#352769` 11.2:1 | `#E9E8FB` 17.0:1 |
| brightWhite | `#EBEBF3` 14.0:1 | `#F6F6FD` 16.7:1 | `#4D3C90` 7.8:1 | `#FFFFFF` 20.5:1 |
| foreground | `#EBEBF3` | `#F6F6FD` | `#181036` | `#FFFFFF` |
| background | `#201744` | `#181036` | `#F0EFFC` | `#050214` |
| cursor | `#F488C1` | `#F770BB` | `#962B6A` | `#F770BB` |
| cursorText | `#201744` | `#181036` | `#F0EFFC` | `#050214` |
| selectionBackground | `#423183` | `#392B70` | `#CECBF5` | `#2A1F5C` |
| selectionForeground | `#EBEBF3` | `#F6F6FD` | `#181036` | `#FFFFFF` |

In VS Code these go in `terminal.ansiBlack` … `terminal.ansiBrightWhite`,
`terminal.foreground`,
`terminal.background`, `terminalCursor.foreground`,
`terminalCursor.background` and `terminal.selectionBackground`.
The same values are in the tokens JSON under each variant's `ansi` key.

Ready-made themes are in the `trallard/pitaya-smoothie-iterm` repository:

| Terminal | Files | Install |
|---|---|---|
| iTerm2 | `iterm2/*.itermcolors` | Settings, Profiles, Colors, Color Presets, Import |
| Windows Terminal | `windows-terminal/*.json` | Paste each object into `schemes` in `settings.json` |
| Ghostty | `ghostty/Pitaya Smoothie*` | Copy to `~/.config/ghostty/themes/`, then `theme = Pitaya Smoothie` |
| Alacritty | `alacritty/*.toml` | Add the file to `general.import` in `alacritty.toml` |

Rebuild them after any colour change,
from the `pitaya-smoothie-iterm` repository:
`python build_terminal_themes.py ../pitaya_smoothie/handoff/pitaya-smoothie-tokens.json .`

## Migration hints for the current theme

The current theme file uses about 60 different colours.
The table maps the ones used four or more times to the nearest v0.7 Vibrant token by OKLab distance.
Treat it as a starting point:
choose by role, not just by distance
(for example `#7998F2` is used for strings, functions, links and info).
Distances over about 0.08 are a real change in colour.

| Current | Uses | Nearest new token | ΔE |
|---|---|---|---|
| `#18C1C4` | 31 | Topaz (success) `#21C4C7` | 0.009 |
| `#7998F2` | 29 | Sapphire (info) `#5D9EFE` | 0.033 |
| `#261B4D` | 29 | Surface 0 `#261C50` | 0.006 |
| `#130C29` | 24 | Mantle `#0D0725` | 0.023 |
| `#B07AFC` | 24 | Medium Purple `#B585FE` | 0.027 |
| `#FF6E9C` | 22 | Crimson (error) `#FD617F` | 0.040 |
| `#181036` | 20 | Base `#181036` | 0.000 |
| `#FFE46B` | 17 | Yellow `#DEC448` | 0.098 |
| `#C4A2F5` | 17 | Lilac Lavender `#C598E7` | 0.028 |
| `#A56CF5` | 13 | Medium Purple `#B585FE` | 0.064 |
| `#FEFEFF` | 13 | Text `#F6F6FD` | 0.024 |
| `#827ECF` | 11 | Overlay 2 `#887CD4` | 0.013 |
| `#D6DEEB` | 11 | Subtext 1 `#CFCCF6` | 0.056 |
| `#A599E9` | 10 | Subtext 0 `#ABA4E9` | 0.031 |
| `#FF96B7` | 10 | Salmon `#ED9C8D` | 0.071 |
| `#EFEFEF` | 10 | Text `#F6F6FD` | 0.025 |
| `#F85E9F` | 9 | Hot Pink `#F770BB` | 0.045 |
| `#F26196` | 8 | Crimson (error) `#FD617F` | 0.039 |
| `#66E9EC` | 8 | Topaz (success) `#21C4C7` | 0.117 |
| `#7EF3CA` | 8 | Spring `#60DC7A` | 0.112 |
| `#863BFF` | 7 | Overlay 1 `#7364C2` | 0.124 |
| `#F5A394` | 7 | Salmon `#ED9C8D` | 0.023 |
| `#C6D8FA` | 7 | Subtext 1 `#CFCCF6` | 0.031 |
| `#FAD000` | 6 | Yellow `#DEC448` | 0.060 |
| `#82B1FF` | 6 | Periwinkle `#83A3FE` | 0.037 |
| `#372B64` | 5 | Surface 1 `#392B70` | 0.021 |
| `#494595` | 5 | Surface 2 `#4C3C8F` | 0.024 |
| `#301C7A` | 5 | Surface 1 `#392B70` | 0.043 |
| `#1E1E3F` | 5 | Surface 0 `#261C50` | 0.036 |
| `#9491CE` | 4 | Comments `#8786AC` | 0.058 |
| `#82AAFF` | 4 | Periwinkle `#83A3FE` | 0.018 |
| `#F3CA7E` | 4 | Yellow `#DEC448` | 0.063 |
| `#8786AC` | 4 | Comments `#8786AC` | 0.000 |

Alpha suffixes in the current file (for example `#261B4D62`) carry over:
keep the alpha, swap the base colour.

Lavender `#A599E9` is used in UI keys
(input placeholder, merge and overview ruler, ignored git files).
Map those to Subtext 0 `#ABA4E9`.

## Suggested order of work

1. Settle the open decisions with Tania (see above).
2. Rebuild the Vibrant theme from the tokens,
   keeping the file's structure and comments.
3. Generate Blend, Light and High Contrast from the same structure,
   switching only the token values
   (plus the High Contrast border keys).
4. Add the new themes to `contributes.themes` in `package.json`.
5. Check every variant against the `demo-scripts/` samples,
   and update the screenshots in `images/demos/`.
6. Add the terminal and diff colours to each theme file.
7. Replace the website with the showcase page in `site/index.html` (see Website).
8. Update `README.md` and `CHANGELOG.md`.

## Website

`site/index.html` is the new GitHub Pages site
(https://trallard.github.io/pitaya_smoothie/).
It replaces the current `index.html` and `stylesheet.css`;
Tania chose the new design over updating the old one.

- Self-contained: styles and script are inline.
  It uses `images/logos/logo.svg` and the existing favicons from the repo.
- Typefaces (decided 28 Nov, the "Arcade" combination),
  all SIL Open Font License, loaded from Google Fonts:
  - Audiowide: site title and headings (`--display`).
  - Space Grotesk: body text, buttons and tabs (`--body`).
  - Press Start 2P: small uppercase labels such as eyebrows and table headers (`--label`).
  - Space Mono: code in the mock-ups, hex values and figures (`--mono`).
    Space Mono is the monospace that Space Grotesk was derived from;
    there is no separate "Space Grotesk Mono".
- The four editor mock-ups and palettes use the exact values in the tokens JSON (v0.7).
  If any colour changes, update the CSS custom properties in the `.v-blend`,
  `.v-vibrant`, `.v-light` and `.v-high-contrast` rules.
  In those rules `--op` is the string colour (Spring) and `--st` the operator colour (Medium Purple);
  the names are historical.
- The variant tabs support links such as `#blend`, `#light` and `#high-contrast`.
- Each variant also shows a terminal mock-up and its 16 ANSI colours,
  driven by the `--a0` to `--a15` custom properties.
- Delete `stylesheet.css` once nothing references it.
- A live preview is the "Pitaya Smoothie" artifact on claude.ai.

## Other places that use Pitaya Smoothie

Not part of this task,
but they will need the new colours once the VS Code theme is done.
Tania to decide the order:

- Terminal themes (`trallard/pitaya-smoothie-iterm`):
  v0.7 files added on the `trallard/theme-overhaul` branch;
  the old root `pitaya-smoothie.itermcolors` and the README still need updating.
- JupyterLab theme (`trallard/jupyterlab-pitaya-smoothie`,
  also in `Quansight-Labs/jupyterlab-accessible-themes`).
- Pygments style (`trallard/pitaya_smoothie_pygments`).
- `pitaya_milkshake.tmTheme` in this repository was an experiment and is being retired:
  delete it, do not update it.
  Its name now belongs to the Light variant.
