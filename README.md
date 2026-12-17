<div align="center">
 <img alt="Logo" src="https://github.com/trallard/pitaya_smoothie/blob/main/images/logos/logo_squared.png?raw=true" width="250" />
</div>
<br>

<div align="center">
 <img alt="Logo" src="https://github.com/trallard/pitaya_smoothie/blob/main/images/logos/wording.png?raw=true" width="400" />
</div>
<br>

![License badge - BSD-3 clause](https://img.shields.io/badge/License-BSD%203--Clause-gray.svg?colorA=261C50&colorB=7364C2&style=flat.svg)
[![Version on the VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/trallard.pitaya-smoothie?labelColor=261C50&color=7364C2&label=VS%20Code%20Marketplace)](https://marketplace.visualstudio.com/items?itemName=trallard.pitaya-smoothie)
[![Version on Open VSX](https://img.shields.io/open-vsx/v/trallard/pitaya-smoothie?labelColor=261C50&color=7364C2)](https://open-vsx.org/extension/trallard/pitaya-smoothie)

![Publish release badge](https://github.com/trallard/pitaya_smoothie/actions/workflows/publish-extension.yml/badge.svg)

<table width='100%' align="center">
 <tr>
 <td align='left' width='100%' colspan='2'>
 A family of themes with hand-picked & bold colours for your <a href="https://code.visualstudio.com/?WT.mc_id=academic-0000-taallard" target="_blank"> VS Code </a> editor and terminal.
 The themes are heavily inspired by the <a href="https://www.pantone.com/articles/color-of-the-year/color-of-the-year-2018">Pantone colour of the year 2018</a> and the Outrun aesthetics.
 However, colours are on the pastel side to help provide contrast and highlight what is essential.
 Colour choices have taken into consideration what is accessible to people with colourblindness and in low-light circumstances.
 </td>
 </tr>
 <tr>
 <td>
 A FOSS (Free & Open Source Software) project developed by <a href='https://github.com/trallard' target="_blank">Tania Allard</a>.
 </td>
 <td align='center'>
 <a target="_blank" href='https://bitsandchips.me/'>
 <img src='https://img.shields.io/badge/%E2%86%92-TANIA%20ALLARD-gray.svg?colorA=261C50&colorB=7364C2&style=flat' width='100' />
 </a>
 </td>
 </tr>
 <tr><td><sup> Follow Tania's #FOSS work on GitHub <a href='https://github.com/trallard'>@trallard</a> — Say Hi on Twitter <a href="https://twitter.com/ixek/">@ixek</a></sup></td><td align='center'> <a target="_blank" href='https://bitsandchips.me/'>👋 </a></td></tr>
</table>

See every theme and its colours on [the website](https://trallard.github.io/pitaya_smoothie/).

## 🍧 Themes

There are five themes, and each one also comes without italics.

| Theme | Best for |
|---|---|
| **Pitaya smoothie** | The original: dark with vibrant colours |
| **Pitaya sorbet** (Soft dark) | A lighter background and softer colours |
| **Pitaya milkshake** (Light) | Bright rooms, or if you prefer light themes |
| **Pitaya neon** (High contrast) | Maximum contrast, with borders around each area |
| **Pitaya neon spring** (High contrast) | Pitaya neon with a green accent instead of pink |

### Pitaya smoothie

![Python code in Pitaya smoothie](./images/demos/smoothie.png)

### Pitaya sorbet

![Python code in Pitaya sorbet, the soft dark theme](./images/demos/sorbet.png)

### Pitaya milkshake

![Python code in Pitaya milkshake, the light theme](./images/demos/milkshake.png)

### Pitaya neon

![Python code in Pitaya neon, the high contrast theme](./images/demos/neon.png)

### Pitaya neon spring

![Python code in Pitaya neon spring, the high contrast theme with green accents](./images/demos/neon-spring.png)

## 📦 Installation

1. Install [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-0000-taallard).
1. Open the Extensions side bar and search for `Pitaya Smoothie`.
   It is on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=trallard.pitaya-smoothie)
   and on [Open VSX](https://open-vsx.org/extension/trallard/pitaya-smoothie), for editors such as VSCodium.
1. Click **Install**.
1. Open the Command Palette, run **Preferences: Color Theme** and choose one of the Pitaya themes.
   The ones without italics say "no italics" in their name.

## 📸 More languages

More Pitaya smoothie screenshots for your language of choice.

<details>
<summary>React</summary>

![React code in Pitaya smoothie](./images/demos/react.png)

</details>

<details>
<summary>R</summary>

![R code in Pitaya smoothie](./images/demos/R.png)

</details>

<details>
<summary>C++</summary>

![C++ code in Pitaya smoothie](./images/demos/cpp.png)

</details>

<details>
<summary>HTML</summary>

![HTML code in Pitaya smoothie](./images/demos/html.png)

</details>

<details>
<summary>Rust</summary>

![Rust code in Pitaya smoothie](./images/demos/rust.png)

</details>

<details>
<summary>Markdown</summary>

![Markdown in Pitaya smoothie](./images/demos/markdown.png)

</details>

The font in the screenshots is [JetBrains Mono](https://www.jetbrains.com/lp/mono/) with ligatures.
To use it, install the font and add this to your `settings.json`:

```json
"editor.fontFamily": "JetBrains Mono",
"editor.fontLigatures": true,
```

## ♿️ Accessibility

### Colour contrast

Code and comments meet the [WCAG AA contrast level](https://www.w3.org/TR/WCAG22/#contrast-minimum) (4.5:1) in every theme,
and the [AAA level](https://www.w3.org/TR/WCAG22/#contrast-enhanced) (7:1) in Pitaya neon and Pitaya neon spring.
This is checked every time the themes are built.
The one exception is comments inside selected text.

### Colourblindness

The colours were chosen with colourblindness in mind.
These are simulations of how Pitaya smoothie looks with three types of it.

<details>
<summary>Protanopia (no red cones)</summary>

![Python code in Pitaya smoothie, simulating protanopia](./images/demos/python-protanopia.png)

</details>

<details>
<summary>Deuteranopia (no green cones)</summary>

![Python code in Pitaya smoothie, simulating deuteranopia](./images/demos/python-deuteranopia.png)

</details>

<details>
<summary>Tritanopia (no blue cones)</summary>

![Python code in Pitaya smoothie, simulating tritanopia](./images/demos/python-tritanopia.png)

</details>

## 🎨 Colours

- [Colour reference](./docs/COLOURS.md): every colour in each theme, in hex, RGB and OKLCH.
- [Style guide](./docs/style-guide.md): which colour goes where, for making a port.
- [`palette.generated.json`](./palette.generated.json): the same colours for scripts and tools.

## 🛠️ Building the themes and docs

The themes, the colour reference and the colours on the website are all generated,
so do not edit them by hand.
Edit these two files instead:

- [`src/palette.json`](./src/palette.json): the colours.
- [`src/theme.mjs`](./src/theme.mjs): where each colour is used.

Then build everything with [Node.js](https://nodejs.org) (24 is the version we test with).
There is nothing else to install.

```sh
node build.mjs
```

This updates:

- the themes in `themes/`, and their list in `package.json`
- `docs/COLOURS.md`
- the colours in `index.html`, the website
- `palette.generated.json`

The style guide is written by hand, so update it if you change what a colour is used for.

To check that everything is up to date and has enough contrast, as we do on every pull request:

```sh
node build.mjs --check
```

To see your changes, open a VS Code window that uses the themes in this folder:

```sh
code --extensionDevelopmentPath="$PWD"
```

### Screenshots

Retake the screenshots after changing a colour.
They are taken in a Docker container, so you need Docker Desktop or Colima running,
but nothing else installed. Build the themes first, then run the script:

```sh
node build.mjs
./scripts/screenshots/run.sh
```

The new images replace the ones in `images/demos/`.
The [screenshots guide](./scripts/screenshots/README.md) explains each step,
what to do when something fails, and how to add or change a screenshot.

## 💜 Contributing

🚧 This project is always a work in progress,
and everyone is welcome and encouraged to collaborate in it. 🚧

Everyone should follow our [code of conduct](./CODE_OF_CONDUCT.md)
and check out our [contributing guidelines](./CONTRIBUTING.md) for more information on how to get started.

## 🌍 Pitaya Smoothie in other places

- **Terminals:** iTerm2, Ghostty, Warp, Windows Terminal and Alacritty themes in
  [pitaya-smoothie-terminals](https://github.com/trallard/pitaya-smoothie-terminals).
- **Zed:** [pitaya-smoothie-zed](https://github.com/trallard/pitaya-smoothie-zed).
- **JupyterLab:** part of [JupyterLab Accessible Themes](https://github.com/Quansight-Labs/jupyterlab-accessible-themes).
  Install it with `pip install jupyterlab-accessible-themes`, then pick Pitaya Smoothie under **Settings**, **Theme**.
- **Pygments:** for code blocks in Sphinx, MkDocs and other docs sites, in
  [accessible-pygments](https://github.com/Quansight-Labs/accessible-pygments).
  Install it with `pip install accessible-pygments` and use the `pitaya-smoothie` style.
- **Matplotlib:** [light and dark styles for your plots](https://github.com/dhaitz/matplotlib-stylesheets),
  developed by [@dhaitz](https://github.com/dhaitz).
- **Slack:** go to **Preferences**, then **Themes**, and paste these colours.
  They are from the original version of the theme.

  ```text
  #181036,#27264D,#251954,#66E9EC,#27264D,#ABA9DB,#AD70FC,#FF6E9C
  ```

If you want to port Pitaya Smoothie to other places let us know
and we'll add a link to your port and add you to our contributors list ✨💜

## 📄 License

**Licensed** as BSD-3 ⓒ [Tania Allard](https://bitsandchips.me/).

## 🙏 Attributions

- The logo font is Attractype Reborn from [Garisman Studio](https://befonts.com/designer/garisman-studio).
- Deeply inspired and guided by Sarah Drasner's [Night Owl](https://github.com/sdras/night-owl-vscode-theme) and [this fantastic guide they wrote](https://css-tricks.com/creating-a-vs-code-theme/).
