# Pitaya Smoothie colour reference

Version 0.7, 3 December 2026.
Every colour in the four variants of the balanced palette,
in hex, RGB and OKLCH.
Changes from 0.6: Lilac Lavender replaces Rose;
Lime, Mint and Rose dropped;
Spring is now an accent (terminal green and rainbow brackets);
strings use Topaz (7 December);
semantic colours are Crimson, Marigold, Topaz and Sapphire;
new terminal mapping;
diff colours added.

- **Hex** works almost everywhere (VS Code, terminals, design tools).
- **RGB** is written in the modern CSS form, `rgb(R G B)`;
  the three numbers also work in tools that ask for 0 to 255 values.
- **OKLCH** is lightness in percent,
  chroma and hue in degrees, rounded, for CSS `oklch()`.
  Rounding means converting back can be one step off in a channel;
  treat hex as the source of truth.

The same values, machine-readable, are in `pitaya-smoothie-tokens.json`.

## Blend · Pitaya sorbet (Soft dark)

`uiTheme: vs-dark` · Base `#201744`

### Accents

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Medium Purple | `#BD96FD` | `rgb(189 150 253)` | `oklch(74.92% 0.1488 300.30)` |
| Periwinkle | `#94AFF8` | `rgb(148 175 248)` | `oklch(76.20% 0.1096 268.20)` |
| Spring | `#80E190` | `rgb(128 225 144)` | `oklch(82.98% 0.1458 147.98)` |
| Yellow | `#DBC66B` | `rgb(219 198 107)` | `oklch(82.53% 0.1143 96.65)` |
| Hot Pink | `#F488C1` | `rgb(244 136 193)` | `oklch(76.01% 0.1465 348.25)` |
| Lilac Lavender | `#CAA7E6` | `rgb(202 167 230)` | `oklch(78.10% 0.0953 309.54)` |
| Salmon | `#E9A89B` | `rgb(233 168 155)` | `oklch(78.97% 0.0796 31.58)` |
| Orchid | `#DD84EA` | `rgb(221 132 234)` | `oklch(74.35% 0.1691 322.33)` |

### Semantic

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Crimson (error) | `#FA798E` | `rgb(250 121 142)` | `oklch(73.09% 0.1582 11.65)` |
| Marigold (warning) | `#FAA64E` | `rgb(250 166 78)` | `oklch(79.24% 0.1424 64.21)` |
| Topaz (success) | `#5EC9CB` | `rgb(94 201 203)` | `oklch(77.42% 0.0983 196.97)` |
| Sapphire (info) | `#74ACFE` | `rgb(116 172 254)` | `oklch(74.01% 0.1333 257.82)` |

### Editor

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Comments | `#8C8BB7` | `rgb(140 139 183)` | `oklch(65.37% 0.0651 285.49)` |
| Line numbers | `#8C8BB7` | `rgb(140 139 183)` | `oklch(65.37% 0.0651 285.49)` |
| Parameters | `#B9CAF7` | `rgb(185 202 247)` | `oklch(84.13% 0.0659 268.75)` |

### Neutrals

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Text | `#EBEBF3` | `rgb(235 235 243)` | `oklch(94.24% 0.0107 286.19)` |
| Subtext 1 | `#CAC6F6` | `rgb(202 198 246)` | `oklch(84.56% 0.0666 288.71)` |
| Subtext 0 | `#ABA2F2` | `rgb(171 162 242)` | `oklch(75.03% 0.1140 288.49)` |
| Overlay 2 | `#8E7EE5` | `rgb(142 126 229)` | `oklch(65.29% 0.1500 288.67)` |
| Overlay 1 | `#7A67D5` | `rgb(122 103 213)` | `oklch(58.52% 0.1626 288.26)` |
| Overlay 0 | `#6751C0` | `rgb(103 81 192)` | `oklch(51.63% 0.1667 288.26)` |
| Surface 2 | `#5540A2` | `rgb(85 64 162)` | `oklch(44.89% 0.1515 288.64)` |
| Surface 1 | `#423183` | `rgb(66 49 131)` | `oklch(38.08% 0.1317 288.02)` |
| Surface 0 | `#2F2361` | `rgb(47 35 97)` | `oklch(30.87% 0.1052 287.48)` |
| Base | `#201744` | `rgb(32 23 68)` | `oklch(24.49% 0.0812 288.09)` |
| Mantle | `#160F33` | `rgb(22 15 51)` | `oklch(20.22% 0.0680 287.66)` |
| Crust | `#0D0822` | `rgb(13 8 34)` | `oklch(16.02% 0.0525 288.02)` |

### Diff

Added Topaz, removed Crimson, edited Marigold (gutter only).
Line tint 7%;
changed text has no extra tint, only a 65% border.
VS Code values (hex with alpha):

| Key | Value |
|---|---|
| `diffEditor.insertedLineBackground` | `#5EC9CB12` |
| `diffEditor.removedLineBackground` | `#FA798E12` |
| `diffEditor.insertedTextBackground` | `#5EC9CB00` |
| `diffEditor.removedTextBackground` | `#FA798E00` |
| `diffEditor.insertedTextBorder` | `#5EC9CBA6` |
| `diffEditor.removedTextBorder` | `#FA798EA6` |
| `editorGutter.addedBackground` | `#5EC9CBA6` |
| `editorGutter.deletedBackground` | `#FA798E98` |
| `editorGutter.modifiedBackground` | `#FAA64E98` |
| `minimapGutter.addedBackground` | `#5EC9CB98` |
| `minimapGutter.deletedBackground` | `#FA798E98` |
| `minimapGutter.modifiedBackground` | `#FAA64E98` |

### Terminal (ANSI)

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| black | `#423183` | `rgb(66 49 131)` | `oklch(38.08% 0.1317 288.02)` |
| brightBlack | `#8C8BB7` | `rgb(140 139 183)` | `oklch(65.37% 0.0651 285.49)` |
| red | `#FA798E` | `rgb(250 121 142)` | `oklch(73.09% 0.1582 11.65)` |
| brightRed | `#FF9EAB` | `rgb(255 158 171)` | `oklch(80.10% 0.1163 11.34)` |
| green | `#80E190` | `rgb(128 225 144)` | `oklch(82.98% 0.1458 147.98)` |
| brightGreen | `#97F8A6` | `rgb(151 248 166)` | `oklch(89.87% 0.1451 147.97)` |
| yellow | `#FAA64E` | `rgb(250 166 78)` | `oklch(79.24% 0.1424 64.21)` |
| brightYellow | `#FFC58E` | `rgb(255 197 142)` | `oklch(86.32% 0.0969 64.45)` |
| blue | `#94AFF8` | `rgb(148 175 248)` | `oklch(76.20% 0.1096 268.20)` |
| brightBlue | `#B1C7FE` | `rgb(177 199 254)` | `oklch(83.24% 0.0812 267.67)` |
| magenta | `#BD96FD` | `rgb(189 150 253)` | `oklch(74.92% 0.1488 300.30)` |
| brightMagenta | `#CFB4FF` | `rgb(207 180 255)` | `oklch(81.93% 0.1071 300.58)` |
| cyan | `#5EC9CB` | `rgb(94 201 203)` | `oklch(77.42% 0.0983 196.97)` |
| brightCyan | `#76E0E2` | `rgb(118 224 226)` | `oklch(84.43% 0.0984 197.07)` |
| white | `#CAC6F6` | `rgb(202 198 246)` | `oklch(84.56% 0.0666 288.71)` |
| brightWhite | `#EBEBF3` | `rgb(235 235 243)` | `oklch(94.24% 0.0107 286.19)` |
| foreground | `#EBEBF3` | `rgb(235 235 243)` | `oklch(94.24% 0.0107 286.19)` |
| background | `#201744` | `rgb(32 23 68)` | `oklch(24.49% 0.0812 288.09)` |
| cursor | `#F488C1` | `rgb(244 136 193)` | `oklch(76.01% 0.1465 348.25)` |
| cursorText | `#201744` | `rgb(32 23 68)` | `oklch(24.49% 0.0812 288.09)` |
| selectionBackground | `#423183` | `rgb(66 49 131)` | `oklch(38.08% 0.1317 288.02)` |
| selectionForeground | `#EBEBF3` | `rgb(235 235 243)` | `oklch(94.24% 0.0107 286.19)` |

## Vibrant · Pitaya smoothie

`uiTheme: vs-dark` · Base `#181036`

### Accents

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Medium Purple | `#B585FE` | `rgb(181 133 254)` | `oklch(71.37% 0.1751 300.33)` |
| Periwinkle | `#83A3FE` | `rgb(131 163 254)` | `oklch(72.99% 0.1373 268.21)` |
| Spring | `#60DC7A` | `rgb(96 220 122)` | `oklch(80.09% 0.1759 148.09)` |
| Yellow | `#DEC448` | `rgb(222 196 72)` | `oklch(82.02% 0.1427 97.22)` |
| Hot Pink | `#F770BB` | `rgb(247 112 187)` | `oklch(72.84% 0.1836 348.14)` |
| Lilac Lavender | `#C598E7` | `rgb(197 152 231)` | `oklch(74.98% 0.1203 309.79)` |
| Salmon | `#ED9C8D` | `rgb(237 156 141)` | `oklch(76.97% 0.1002 30.98)` |
| Orchid | `#DB6AEC` | `rgb(219 106 236)` | `oklch(70.61% 0.2109 322.25)` |

### Semantic

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Crimson (error) | `#FD617F` | `rgb(253 97 127)` | `oklch(70.06% 0.1904 11.87)` |
| Marigold (warning) | `#FB9607` | `rgb(251 150 7)` | `oklch(76.20% 0.1711 64.01)` |
| Topaz (success) | `#21C4C7` | `rgb(33 196 199)` | `oklch(74.62% 0.1221 196.88)` |
| Sapphire (info) | `#5D9EFE` | `rgb(93 158 254)` | `oklch(69.97% 0.1566 258.06)` |

### Editor

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Comments | `#8786AC` | `rgb(135 134 172)` | `oklch(63.47% 0.0566 285.87)` |
| Line numbers | `#8786AC` | `rgb(135 134 172)` | `oklch(63.47% 0.0566 285.87)` |
| Parameters | `#ACC3FF` | `rgb(172 195 255)` | `oklch(82.14% 0.0886 268.18)` |

### Neutrals

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Text | `#F6F6FD` | `rgb(246 246 253)` | `oklch(97.51% 0.0093 286.23)` |
| Subtext 1 | `#CFCCF6` | `rgb(207 204 246)` | `oklch(86.12% 0.0579 288.39)` |
| Subtext 0 | `#ABA4E9` | `rgb(171 164 233)` | `oklch(75.01% 0.0985 288.43)` |
| Overlay 2 | `#887CD4` | `rgb(136 124 212)` | `oklch(63.48% 0.1298 288.39)` |
| Overlay 1 | `#7364C2` | `rgb(115 100 194)` | `oklch(56.18% 0.1414 288.31)` |
| Overlay 0 | `#5F4DAC` | `rgb(95 77 172)` | `oklch(48.80% 0.1459 288.50)` |
| Surface 2 | `#4C3C8F` | `rgb(76 60 143)` | `oklch(41.91% 0.1317 288.23)` |
| Surface 1 | `#392B70` | `rgb(57 43 112)` | `oklch(34.59% 0.1142 288.27)` |
| Surface 0 | `#261C50` | `rgb(38 28 80)` | `oklch(27.16% 0.0912 287.56)` |
| Base | `#181036` | `rgb(24 16 54)` | `oklch(20.93% 0.0711 288.38)` |
| Mantle | `#0D0725` | `rgb(13 7 37)` | `oklch(16.07% 0.0597 287.24)` |
| Crust | `#050214` | `rgb(5 2 20)` | `oklch(11.29% 0.0459 288.93)` |

### Diff

Added Topaz, removed Crimson, edited Marigold (gutter only).
Line tint 7%;
changed text has no extra tint, only a 65% border.
VS Code values (hex with alpha):

| Key | Value |
|---|---|
| `diffEditor.insertedLineBackground` | `#21C4C712` |
| `diffEditor.removedLineBackground` | `#FD617F12` |
| `diffEditor.insertedTextBackground` | `#21C4C700` |
| `diffEditor.removedTextBackground` | `#FD617F00` |
| `diffEditor.insertedTextBorder` | `#21C4C7A6` |
| `diffEditor.removedTextBorder` | `#FD617FA6` |
| `editorGutter.addedBackground` | `#21C4C7A6` |
| `editorGutter.deletedBackground` | `#FD617F98` |
| `editorGutter.modifiedBackground` | `#FB960798` |
| `minimapGutter.addedBackground` | `#21C4C798` |
| `minimapGutter.deletedBackground` | `#FD617F98` |
| `minimapGutter.modifiedBackground` | `#FB960798` |

### Terminal (ANSI)

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| black | `#392B70` | `rgb(57 43 112)` | `oklch(34.59% 0.1142 288.27)` |
| brightBlack | `#8786AC` | `rgb(135 134 172)` | `oklch(63.47% 0.0566 285.87)` |
| red | `#FD617F` | `rgb(253 97 127)` | `oklch(70.06% 0.1904 11.87)` |
| brightRed | `#FE8E9D` | `rgb(254 142 157)` | `oklch(77.08% 0.1357 12.22)` |
| green | `#60DC7A` | `rgb(96 220 122)` | `oklch(80.09% 0.1759 148.09)` |
| brightGreen | `#79F490` | `rgb(121 244 144)` | `oklch(87.22% 0.1764 147.98)` |
| yellow | `#FB9607` | `rgb(251 150 7)` | `oklch(76.20% 0.1711 64.01)` |
| brightYellow | `#FEB772` | `rgb(254 183 114)` | `oklch(83.19% 0.1190 64.13)` |
| blue | `#83A3FE` | `rgb(131 163 254)` | `oklch(72.99% 0.1373 268.21)` |
| brightBlue | `#A2BCFE` | `rgb(162 188 254)` | `oklch(80.02% 0.0984 267.59)` |
| magenta | `#B585FE` | `rgb(181 133 254)` | `oklch(71.37% 0.1751 300.33)` |
| brightMagenta | `#C6A5FF` | `rgb(198 165 255)` | `oklch(78.45% 0.1293 300.31)` |
| cyan | `#21C4C7` | `rgb(33 196 199)` | `oklch(74.62% 0.1221 196.88)` |
| brightCyan | `#47DBDE` | `rgb(71 219 222)` | `oklch(81.65% 0.1219 197.02)` |
| white | `#CFCCF6` | `rgb(207 204 246)` | `oklch(86.12% 0.0579 288.39)` |
| brightWhite | `#F6F6FD` | `rgb(246 246 253)` | `oklch(97.51% 0.0093 286.23)` |
| foreground | `#F6F6FD` | `rgb(246 246 253)` | `oklch(97.51% 0.0093 286.23)` |
| background | `#181036` | `rgb(24 16 54)` | `oklch(20.93% 0.0711 288.38)` |
| cursor | `#F770BB` | `rgb(247 112 187)` | `oklch(72.84% 0.1836 348.14)` |
| cursorText | `#181036` | `rgb(24 16 54)` | `oklch(20.93% 0.0711 288.38)` |
| selectionBackground | `#392B70` | `rgb(57 43 112)` | `oklch(34.59% 0.1142 288.27)` |
| selectionForeground | `#F6F6FD` | `rgb(246 246 253)` | `oklch(97.51% 0.0093 286.23)` |

## High Contrast · Pitaya neon (High contrast)

`uiTheme: hc-black` · Base `#050214`

### Accents

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Medium Purple | `#B585FE` | `rgb(181 133 254)` | `oklch(71.37% 0.1751 300.33)` |
| Periwinkle | `#83A3FE` | `rgb(131 163 254)` | `oklch(72.99% 0.1373 268.21)` |
| Spring | `#60DC7A` | `rgb(96 220 122)` | `oklch(80.09% 0.1759 148.09)` |
| Yellow | `#DEC448` | `rgb(222 196 72)` | `oklch(82.02% 0.1427 97.22)` |
| Hot Pink | `#F770BB` | `rgb(247 112 187)` | `oklch(72.84% 0.1836 348.14)` |
| Lilac Lavender | `#C598E7` | `rgb(197 152 231)` | `oklch(74.98% 0.1203 309.79)` |
| Salmon | `#ED9C8D` | `rgb(237 156 141)` | `oklch(76.97% 0.1002 30.98)` |
| Orchid | `#E06FF1` | `rgb(224 111 241)` | `oklch(72.11% 0.2106 322.25)` |

### Semantic

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Crimson (error) | `#FE6D86` | `rgb(254 109 134)` | `oklch(71.84% 0.1773 12.12)` |
| Marigold (warning) | `#FB9607` | `rgb(251 150 7)` | `oklch(76.20% 0.1711 64.01)` |
| Topaz (success) | `#21C4C7` | `rgb(33 196 199)` | `oklch(74.62% 0.1221 196.88)` |
| Sapphire (info) | `#5D9EFE` | `rgb(93 158 254)` | `oklch(69.97% 0.1566 258.06)` |

### Editor

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Comments | `#9594BA` | `rgb(149 148 186)` | `oklch(68.08% 0.0556 286.03)` |
| Line numbers | `#9594BA` | `rgb(149 148 186)` | `oklch(68.08% 0.0556 286.03)` |
| Parameters | `#A7BFFF` | `rgb(167 191 255)` | `oklch(81.00% 0.0947 268.38)` |
| Border (contrastBorder) | `#887CD4` | `rgb(136 124 212)` | `oklch(63.48% 0.1298 288.39)` |
| Focus border (contrastActiveBorder) | `#F770BB` | `rgb(247 112 187)` | `oklch(72.84% 0.1836 348.14)` |

### Neutrals

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Text | `#FFFFFF` | `rgb(255 255 255)` | `oklch(100.00% 0 0)` |
| Subtext 1 | `#E9E8FB` | `rgb(233 232 251)` | `oklch(93.74% 0.0255 288.32)` |
| Subtext 0 | `#CFCCF6` | `rgb(207 204 246)` | `oklch(86.12% 0.0579 288.39)` |
| Overlay 2 | `#ABA4E9` | `rgb(171 164 233)` | `oklch(75.01% 0.0985 288.43)` |
| Overlay 1 | `#9A92E0` | `rgb(154 146 224)` | `oklch(69.76% 0.1131 287.79)` |
| Overlay 0 | `#887CD4` | `rgb(136 124 212)` | `oklch(63.48% 0.1298 288.39)` |
| Surface 2 | `#4C3C8F` | `rgb(76 60 143)` | `oklch(41.91% 0.1317 288.23)` |
| Surface 1 | `#2A1F5C` | `rgb(42 31 92)` | `oklch(29.19% 0.1043 286.28)` |
| Surface 0 | `#1A123D` | `rgb(26 18 61)` | `oklch(22.21% 0.0788 286.65)` |
| Base | `#050214` | `rgb(5 2 20)` | `oklch(11.29% 0.0459 288.93)` |
| Mantle | `#000000` | `rgb(0 0 0)` | `oklch(0.00% 0 0)` |
| Crust | `#000000` | `rgb(0 0 0)` | `oklch(0.00% 0 0)` |

### Diff

Added Topaz, removed Crimson, edited Marigold (gutter only).
No fills; changed text has a 65% border.
VS Code values (hex with alpha):

| Key | Value |
|---|---|
| `diffEditor.insertedLineBackground` | `#21C4C700` |
| `diffEditor.removedLineBackground` | `#FE6D8600` |
| `diffEditor.insertedTextBackground` | `#21C4C700` |
| `diffEditor.removedTextBackground` | `#FE6D8600` |
| `diffEditor.insertedTextBorder` | `#21C4C7A6` |
| `diffEditor.removedTextBorder` | `#FE6D86A6` |
| `editorGutter.addedBackground` | `#21C4C7A6` |
| `editorGutter.deletedBackground` | `#FE6D8698` |
| `editorGutter.modifiedBackground` | `#FB960798` |
| `minimapGutter.addedBackground` | `#21C4C798` |
| `minimapGutter.deletedBackground` | `#FE6D8698` |
| `minimapGutter.modifiedBackground` | `#FB960798` |

### Terminal (ANSI)

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| black | `#2A1F5C` | `rgb(42 31 92)` | `oklch(29.19% 0.1043 286.28)` |
| brightBlack | `#9594BA` | `rgb(149 148 186)` | `oklch(68.08% 0.0556 286.03)` |
| red | `#FE6D86` | `rgb(254 109 134)` | `oklch(71.84% 0.1773 12.12)` |
| brightRed | `#FE98A5` | `rgb(254 152 165)` | `oklch(78.86% 0.1228 12.06)` |
| green | `#60DC7A` | `rgb(96 220 122)` | `oklch(80.09% 0.1759 148.09)` |
| brightGreen | `#79F490` | `rgb(121 244 144)` | `oklch(87.22% 0.1764 147.98)` |
| yellow | `#FB9607` | `rgb(251 150 7)` | `oklch(76.20% 0.1711 64.01)` |
| brightYellow | `#FEB772` | `rgb(254 183 114)` | `oklch(83.19% 0.1190 64.13)` |
| blue | `#83A3FE` | `rgb(131 163 254)` | `oklch(72.99% 0.1373 268.21)` |
| brightBlue | `#A2BCFE` | `rgb(162 188 254)` | `oklch(80.02% 0.0984 267.59)` |
| magenta | `#B585FE` | `rgb(181 133 254)` | `oklch(71.37% 0.1751 300.33)` |
| brightMagenta | `#C6A5FF` | `rgb(198 165 255)` | `oklch(78.45% 0.1293 300.31)` |
| cyan | `#21C4C7` | `rgb(33 196 199)` | `oklch(74.62% 0.1221 196.88)` |
| brightCyan | `#47DBDE` | `rgb(71 219 222)` | `oklch(81.65% 0.1219 197.02)` |
| white | `#E9E8FB` | `rgb(233 232 251)` | `oklch(93.74% 0.0255 288.32)` |
| brightWhite | `#FFFFFF` | `rgb(255 255 255)` | `oklch(100.00% 0 0)` |
| foreground | `#FFFFFF` | `rgb(255 255 255)` | `oklch(100.00% 0 0)` |
| background | `#050214` | `rgb(5 2 20)` | `oklch(11.29% 0.0459 288.93)` |
| cursor | `#F770BB` | `rgb(247 112 187)` | `oklch(72.84% 0.1836 348.14)` |
| cursorText | `#050214` | `rgb(5 2 20)` | `oklch(11.29% 0.0459 288.93)` |
| selectionBackground | `#2A1F5C` | `rgb(42 31 92)` | `oklch(29.19% 0.1043 286.28)` |
| selectionForeground | `#FFFFFF` | `rgb(255 255 255)` | `oklch(100.00% 0 0)` |

## Light · Pitaya milkshake (Light)

`uiTheme: vs` · Base `#F0EFFC`

### Accents

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Medium Purple | `#6A3AA7` | `rgb(106 58 167)` | `oklch(46.51% 0.1677 300.17)` |
| Periwinkle | `#41569D` | `rgb(65 86 157)` | `oklch(47.26% 0.1174 269.16)` |
| Spring | `#016325` | `rgb(1 99 37)` | `oklch(43.61% 0.1251 148.20)` |
| Yellow | `#61551A` | `rgb(97 85 26)` | `oklch(44.91% 0.0786 97.55)` |
| Hot Pink | `#962B6A` | `rgb(150 43 106)` | `oklch(47.29% 0.1558 348.49)` |
| Lilac Lavender | `#6D4584` | `rgb(109 69 132)` | `oklch(46.31% 0.1079 312.11)` |
| Salmon | `#9E2B1C` | `rgb(158 43 28)` | `oklch(46.73% 0.1536 30.83)` |
| Orchid | `#9011A1` | `rgb(144 17 161)` | `oklch(47.56% 0.2154 322.27)` |

### Semantic

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Crimson (error) | `#B51346` | `rgb(181 19 70)` | `oklch(49.97% 0.1904 11.72)` |
| Marigold (warning) | `#854D01` | `rgb(133 77 1)` | `oklch(47.56% 0.1070 64.15)` |
| Topaz (success) | `#096B6C` | `rgb(9 107 108)` | `oklch(47.93% 0.0795 195.99)` |
| Sapphire (info) | `#1554AB` | `rgb(21 84 171)` | `oklch(45.99% 0.1528 258.18)` |

### Editor

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Comments | `#4D3C90` | `rgb(77 60 144)` | `oklch(42.08% 0.1331 288.66)` |
| Line numbers | `#6E5EBD` | `rgb(110 94 189)` | `oklch(54.33% 0.1436 288.41)` |
| Parameters | `#2D3E79` | `rgb(45 62 121)` | `oklch(38.23% 0.1024 269.05)` |

### Neutrals

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| Text | `#181036` | `rgb(24 16 54)` | `oklch(20.93% 0.0711 288.38)` |
| Subtext 1 | `#352769` | `rgb(53 39 105)` | `oklch(32.88% 0.1104 288.58)` |
| Subtext 0 | `#4D3C90` | `rgb(77 60 144)` | `oklch(42.08% 0.1331 288.66)` |
| Overlay 2 | `#6E5EBD` | `rgb(110 94 189)` | `oklch(54.33% 0.1436 288.41)` |
| Overlay 1 | `#7668C5` | `rgb(118 104 197)` | `oklch(57.36% 0.1395 288.10)` |
| Overlay 0 | `#7F72CC` | `rgb(127 114 204)` | `oklch(60.40% 0.1339 288.35)` |
| Surface 2 | `#ADA7EA` | `rgb(173 167 234)` | `oklch(75.79% 0.0954 288.00)` |
| Surface 1 | `#BEB9F0` | `rgb(190 185 240)` | `oklch(80.87% 0.0771 288.71)` |
| Surface 0 | `#CECBF5` | `rgb(206 203 245)` | `oklch(85.81% 0.0580 288.39)` |
| Base | `#F0EFFC` | `rgb(240 239 252)` | `oklch(95.67% 0.0174 289.61)` |
| Mantle | `#E8E7FC` | `rgb(232 231 252)` | `oklch(93.50% 0.0283 288.03)` |
| Crust | `#DEDDFA` | `rgb(222 221 250)` | `oklch(90.72% 0.0394 287.17)` |

### Diff

Added Topaz, removed Crimson, edited Marigold (gutter only).
Line tint 8%, changed text 10% with a 60% border.
VS Code values (hex with alpha):

| Key | Value |
|---|---|
| `diffEditor.insertedLineBackground` | `#096B6C14` |
| `diffEditor.removedLineBackground` | `#B5134614` |
| `diffEditor.insertedTextBackground` | `#096B6C1A` |
| `diffEditor.removedTextBackground` | `#B513461A` |
| `diffEditor.insertedTextBorder` | `#096B6C98` |
| `diffEditor.removedTextBorder` | `#B5134698` |
| `editorGutter.addedBackground` | `#096B6CA6` |
| `editorGutter.deletedBackground` | `#B5134698` |
| `editorGutter.modifiedBackground` | `#854D0198` |
| `minimapGutter.addedBackground` | `#096B6C98` |
| `minimapGutter.deletedBackground` | `#B5134698` |
| `minimapGutter.modifiedBackground` | `#854D0198` |

### Terminal (ANSI)

| Name | Hex | RGB | OKLCH |
|---|---|---|---|
| black | `#BEB9F0` | `rgb(190 185 240)` | `oklch(80.87% 0.0771 288.71)` |
| brightBlack | `#6E5EBD` | `rgb(110 94 189)` | `oklch(54.33% 0.1436 288.41)` |
| red | `#B51346` | `rgb(181 19 70)` | `oklch(49.97% 0.1904 11.72)` |
| brightRed | `#9B0239` | `rgb(155 2 57)` | `oklch(44.07% 0.1750 11.56)` |
| green | `#016325` | `rgb(1 99 37)` | `oklch(43.61% 0.1251 148.20)` |
| brightGreen | `#02501D` | `rgb(2 80 29)` | `oklch(37.67% 0.1070 148.24)` |
| yellow | `#854D01` | `rgb(133 77 1)` | `oklch(47.56% 0.1070 64.15)` |
| brightYellow | `#6E3F02` | `rgb(110 63 2)` | `oklch(41.56% 0.0928 64.08)` |
| blue | `#41569D` | `rgb(65 86 157)` | `oklch(47.26% 0.1174 269.16)` |
| brightBlue | `#32458A` | `rgb(50 69 138)` | `oklch(41.33% 0.1168 269.20)` |
| magenta | `#6A3AA7` | `rgb(106 58 167)` | `oklch(46.51% 0.1677 300.17)` |
| brightMagenta | `#592794` | `rgb(89 39 148)` | `oklch(40.52% 0.1678 299.74)` |
| cyan | `#096B6C` | `rgb(9 107 108)` | `oklch(47.93% 0.0795 195.99)` |
| brightCyan | `#00595A` | `rgb(0 89 90)` | `oklch(42.05% 0.0716 196.10)` |
| white | `#352769` | `rgb(53 39 105)` | `oklch(32.88% 0.1104 288.58)` |
| brightWhite | `#4D3C90` | `rgb(77 60 144)` | `oklch(42.08% 0.1331 288.66)` |
| foreground | `#181036` | `rgb(24 16 54)` | `oklch(20.93% 0.0711 288.38)` |
| background | `#F0EFFC` | `rgb(240 239 252)` | `oklch(95.67% 0.0174 289.61)` |
| cursor | `#962B6A` | `rgb(150 43 106)` | `oklch(47.29% 0.1558 348.49)` |
| cursorText | `#F0EFFC` | `rgb(240 239 252)` | `oklch(95.67% 0.0174 289.61)` |
| selectionBackground | `#CECBF5` | `rgb(206 203 245)` | `oklch(85.81% 0.0580 288.39)` |
| selectionForeground | `#181036` | `rgb(24 16 54)` | `oklch(20.93% 0.0711 288.38)` |
