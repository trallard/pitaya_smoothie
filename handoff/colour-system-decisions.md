# Pitaya Smoothie colour system: decisions and remaining work

Last updated 7 December 2026.
Current version: **v0.7**
(3 December 2026; v0.7 snapshot in `snapshots/`,
v0.6 on the `trallard/theme-overhaul-stash` branch).

Handoff for Claude Code:
this `handoff/` folder
(HANDOFF.md, docs/style-guide.md),
the colour reference (`docs/COLOURS.md` in the root) and the website (`index.html` in the root).
Terminal themes and their build script live in `trallard/pitaya-smoothie-iterm`.
`src/palette.json` is the source of truth for every colour value;
the style guide says which colour goes where;
this doc records decisions and the remaining work.

Working pages on claude.ai:
Pitaya Colour Round (v0.7 experiments: Rose replacement,
semantic colours, diffs, terminal vs published),
OKLCH palettes - WIP (v0.7 status at the top, history below),
Pitaya Hue Map (v0.7 status at the top),
Pitaya Original vs Balanced (historical: still shows Pastel),
Pitaya Smoothie (the new website),
Pitaya Heading Faces and Pitaya Type Lab (typeface exploration), Pitaya Syntax Mapping
(language samples side by side, every variant with its terminal).

## Agreed set (v0.7)

- Four variants: Blend, Vibrant (the existing dark theme),
  High Contrast (dark, VS Code `hc-black`), Light.
- Balanced lightness in every variant
  (vibrant accents and semantic colours at OKLCH L 0.70 to 0.82).
- 8 accents: Medium Purple, Periwinkle, Spring,
  Yellow, Hot Pink, Lilac Lavender, Salmon, Orchid.
- 4 semantic colours on hues of their own:
  Crimson (error), Marigold (warning), Topaz (success), Sapphire (info).
- Midnight neutrals (hue 288°); vibrant Base stays #181036.
  Blend Base #201744.
- Vibrant comments Slate 300 #8786AC (the current theme's comment colour).
- Syntax: control keywords Hot Pink italic;
  declarations and operators Medium Purple;
  strings Topaz;
  functions Periwinkle (definitions italic);
  built-ins Periwinkle (never italic);
  types and classes Yellow;
  numbers Salmon;
  constants Salmon;
  attributes and properties Lilac Lavender;
  parameters a lighter Periwinkle, italic;
  decorators Orchid;
  comments italic;
  invalid code Crimson.
  Markdown: headings Periwinkle (bold), bold Yellow,
  italic Medium Purple, list markers Hot Pink,
  quotes Subtext 0 italic,
  inline code and link URLs Subtext 0, link text Medium Purple.
- Diffs: added Topaz, removed Crimson, edited Marigold (gutter only).
  Blend and Vibrant: 7% line tint, changed text outlined at 65%.
  High Contrast: outlines only.
  Light: 8% and 7% with a 70% border.
- Terminal: red Crimson, green Spring, yellow Marigold,
  blue Periwinkle, magenta Medium Purple, cyan Topaz;
  bright colours L+0.07 (Light −0.06).
  Ready-made themes for iTerm2, Windows Terminal, Ghostty and Alacritty.
- Only close pair left: Periwinkle and Sapphire (ΔE about 0.04, every variant).
- Website typefaces ("Arcade"):
  Audiowide for the title and headings, Space Grotesk for body text,
  Press Start 2P for small labels, Space Mono for code and figures.
  All SIL Open Font License, on Google Fonts.

## Decisions log

- Separate hues for semantic colours and accents.
- Hot Pink kept, Blush dropped;
  Coral dropped (near-duplicate of Rose 400).
- Crimson dropped as error colour;
  Scarlet in use;
  Cinnabar #D55F57 parked as a calmer alternative.
- Tangerine replaced by Salmon 300;
  Salmon steps 400 to 900 rebuilt with more chroma.
- Azure replaced by Sapphire as the info colour.
- Lavender #A599E9 dropped from the accents.
  Its UI uses in the current theme map to Subtext 0.
- Balanced lightness chosen for all variants (28 Nov).
- High Contrast dark added.
  No High Contrast Light for now.
- Website: the new showcase design replaces the current GitHub Pages site instead of restyling it (28 Nov).
- Website shows a terminal preview and the ANSI colours for each variant (28 Nov).
- Website typefaces: Bricolage Grotesque rejected;
  "Arcade" chosen (Audiowide, Space Grotesk, Press Start 2P).
  Monospace changed from JetBrains Mono to Space Mono,
  the monospace Space Grotesk was derived from
  (Tania asked for "Space Grotesk Mono",
  which does not exist as a separate family) (28 Nov).
- In-between flavour revisited (28 Nov):
  "Blend" (accents and semantic colours 50% between balanced pastel and vibrant,
  vibrant neutrals) and "Blend all"
  (the same colours on in-between neutrals) tried on the WIP page.
- Blend all background: first version (Base #251F45) too muted;
  replaced with neutrals 30% of the way from vibrant to pastel and 15% more chroma than vibrant:
  Base #201744, Mantle #160F33, Crust #0D0822 (28 Nov).
- Website variant order: Pastel, Vibrant, High Contrast, Light (30 Nov);
  now Blend, Vibrant, High Contrast, Light.
- Syntax mapping, Tania's choices (30 Nov):
  strings Topaz, operators Mint, attributes and properties Rose.
  Parameters: Subtext 1 too subtle;
  trying a lighter Periwinkle, italic.
- Lime for built-ins looked out of place (30 Nov);
  built-ins proposed in Periwinkle, never italic.
- Style guide scaffolded, modelled on Catppuccin's docs/style-guide.md (30 Nov).
- Website editor samples updated to the proposed syntax mapping (3 Dec).
- **Blend all adopted as "Blend" and replaces Pastel (3 Dec).**
  Four variants: Blend, Vibrant, High Contrast, Light.
  The "Blend" experiment with vibrant neutrals is not used.
  Tokens JSON, COLOURS.md, terminal themes, handoff,
  style guide, website and Syntax Mapping page updated;
  the WIP page marks the decision.
- v0.6 snapshot taken (3 Dec) before the next round of experiments.
- **Semantic colours changed (3 Dec):**
  error Crimson (Vibrant #FD617F),
  warning Bright Marigold #FB9607, success Spring #60DC7A;
  info stays Sapphire.
  Clears the Yellow/Amber and Rose/Scarlet close pairs in every variant (Light: 7 close pairs to 2).
  Crimson at text lightness is almost today's Rose,
  so there is now one red, used only for errors.
  Page: Pitaya Colour Round.
- **Rose replaced by Lilac Lavender (3 Dec):**
  Vibrant #C598E7 (OKLCH 0.75 0.12 310),
  small tweaks in Blend (#CAA7E6) and Light (#6D4584);
  High Contrast as Vibrant.
  Takes Rose's role (attributes and properties).
  Pastel Rose #DC8FC9 was the runner-up;
  Soft Lilac Pink (same as Orchid), Mulberry and Bright Indigo
  (too dark, crowd neighbours when lifted) and Lavender 400 (crowds Periwinkle) rejected.
- **Lime dropped entirely (3 Dec).**
- **Diff tints (3 Dec):**
  added and removed lines at 15% alpha (30% hid too much text);
  changed text keeps the published theme's treatment,
  a further 16% tint (`2A`) and a 60% border (`98`).
  Removed Crimson, edited Marigold (gutter only).
- **Terminal mapping (3 Dec), to keep the published Outrun look:**
  red Crimson, yellow Marigold, green Topaz,
  blue Periwinkle, magenta Medium Purple, cyan Mint;
  bright colours L+0.07 (Light −0.06).
  Spring and Hot Pink no longer used in the terminal palette (cursor stays Hot Pink).
- **Topaz and Spring swap (3 Dec):**
  success is Topaz, the published teal (Topaz 500 #18C1C4; balanced Vibrant #21C4C7, ΔE 0.009),
  also used for added lines;
  chosen as easier to tell from Crimson with deuteranopia.
  Spring #60DC7A moves to the accents and colours strings
  (Blend #80E190, Light #016325).
- **Light diff tints (3 Dec):**
  8% on lines and 10% on changed text (dark variants stay 15% / 16%);
  keeps every text colour at 4.5:1 or more.
- **Terminal green/cyan swapped (3 Dec):** green Spring, cyan Topaz.
  With green on Topaz no cyan stayed clear of its neighbours in every variant.
  Final mapping: red Crimson, yellow Marigold, green Spring,
  blue Periwinkle, magenta Medium Purple, cyan Topaz.
- **Mint dropped (3 Dec).**
  It sat between Spring (strings) and Topaz (success).
  Markdown list markers move to Hot Pink, quotes to Subtext 0 italic.
  Eight accents remain.
- **Operators back to Medium Purple (3 Dec),** as in the published theme (#B07AFC,
  ΔE 0.027 from Medium Purple),
  sharing the colour with declarations.
  Lilac Lavender rejected
  (attributes and operators sit side by side, `self.scoops > 2`);
  Pastel Rose rejected (close to Hot Pink keywords, which operators sit next to).
- **Terminal themes live in `trallard/pitaya-smoothie-iterm` (4 Dec).**
  The handoff in `pitaya_smoothie/handoff/` no longer carries them.
- **v0.7 snapshot taken (3 Dec).**
  Tokens JSON (version 0.7, with diff values),
  COLOURS.md, HANDOFF.md, style guide,
  terminal themes, website, Syntax Mapping page, WIP page and Hue Map updated.
- **Constants confirmed (7 Dec):** Salmon, shared with numbers.
- **Line numbers (7 Dec):**
  the comment colour in Blend (#8C8BB7),
  Vibrant (#8786AC) and High Contrast (#9594BA),
  replacing values under target.
  Light keeps Overlay 2.
- **Variant names (7 Dec):**
  Pitaya smoothie (unchanged), Pitaya sorbet (Soft dark),
  Pitaya milkshake (Light), Pitaya neon (High contrast).
  The descriptors in brackets are part of the labels, for clarity.
- **Italics (7 Dec):** every variant ships with and without italics, 8 theme files.
- **`pitaya_milkshake.tmTheme` retired (7 Dec):** it was an experiment;
  its name goes to Light.
- **Diff tints reopened (7 Dec)** for the dark variants:
  at 15% / 16% several syntax colours
  and comments fall under 4.5:1 on changed text (under 7:1 in High Contrast).
- **Diff tints settled (7 Dec):**
  7% on lines and border only on changed text in Blend and Vibrant;
  no fills in High Contrast.
  Borders go from 60% to 65% in the dark variants so removed text reaches 3:1.
  Light is unchanged.
  Page: Pitaya Diff Tints.
- **Selection (7 Dec):** Surface 1 at 80% in Blend and Vibrant, Surface 0 at 90% in Light,
  Surface 2 with Text in High Contrast.
  Solid Surface 1 put Medium Purple, Orchid and comments under 4.5:1.
  Selected comments stay under it (3.6 to 3.8:1), accepted so the selection is easy to see.
- **Current line (7 Dec):** Surface 0 at 50% with a Surface 0 border,
  so comments on it reach 4.5:1.
- **Active markers (7 Dec):** Topaz, as in the published theme.
- **Borders and raised elements (7 Dec):** Overlay 1 replaces Overlay 0 for 3:1 borders,
  as Overlay 0 only reached 2.7:1.
  Inputs use Mantle and buttons Surface 2, as in the published theme.
- **Yellow, and the Periwinkle and Sapphire pair (7 Dec):** kept as they are.
- **Rest of the interface (7 Dec):** search, word highlights, guides, scrollbar,
  rainbow brackets, debugging and terminal borders defined in the style guide.
  Headings keep one colour at every level.
- **Syntax scopes (7 Dec):** general rules first, then a short list of language exceptions.
  Punctuation Subtext 1, `self` and `this` as parameters, user-defined constants Text,
  CSS selectors Yellow and pseudo-classes Orchid, config keys Lilac Lavender.
  Semantic highlighting stays off until the themes are built.
- **One palette (7 Dec):** `src/palette.json` is the only place colours are written.
  `build.mjs` generates the themes from it and from the mapping in `src/theme.mjs`.
  It also writes the colour reference and the colours on the website.
  The tokens JSON held the same colours, so it was deleted.
- **Strings back to Topaz (7 Dec):** green strings were too big a change from the published theme.
  Topaz also stays the success, added-lines and active-marker colour.
  Spring keeps terminal green and the fourth rainbow bracket.
- **Light adjustments (7 Dec):** found by the contrast check when building the theme.
  Topaz darkens from #096B6C to #006364 (bright cyan #015152), so strings stay readable when selected.
  Selection is Surface 0 at 85% (was 90%).
  Changed text in diffs has a 7% tint and a 70% border (were 10% and 60%).

No design decisions are open.

## Remaining work

- Claude Code: update the README and screenshots.
  The CHANGELOG comes last, when the release is ready.
- Terminal themes: update the README
  and the root `pitaya-smoothie.itermcolors` in `pitaya-smoothie-iterm`, then publish.
- Publish the style guide in the repository as `docs/style-guide.md`.
- Later: update the JupyterLab theme and Pygments style with the new colours.
- Terminal themes: rebuild in `pitaya-smoothie-iterm`,
  as file names come from the token labels.
