// Writes the colours into docs/COLOURS.md and the website.

import { channels, contrast, oklch } from "./colour.mjs";

const NAMES = { error: "Crimson", warning: "Marigold", success: "Topaz", info: "Sapphire" };
const STYLE_GUIDE_NAMES = { vibrant: "Vibrant", blend: "Blend", light: "Light", hc: "High Contrast", hcSpring: "High Contrast Spring" };

// "lilacLavender" -> "Lilac Lavender", "surface0" -> "Surface 0"
const words = (key) => key.replace(/([A-Z]|\d)/g, " $1");
const title = (key) => words(key).replace(/^./, (c) => c.toUpperCase());
const sentence = (key) => title(key).replace(/ [A-Z]/g, (c) => c.toLowerCase());

// docs/COLOURS.md

const INTRO = `# Pitaya Smoothie colour reference

Every colour in the five variants, in hex, RGB and OKLCH.
The [style guide](./style-guide.md) says which colour goes where.

- **Hex** works almost everywhere (VS Code, terminals, design tools).
- **RGB** is written in the modern CSS form, \`rgb(R G B)\`;
  the three numbers also work in tools that ask for 0 to 255 values.
- **OKLCH** is lightness in percent,
  chroma and hue in degrees, rounded, for CSS \`oklch()\`.
  Rounding means converting back can be one step off in a channel;
  treat hex as the source of truth.

The same values, machine-readable, are in [\`palette.generated.json\`](../palette.generated.json).
`;

function colourTable(group, name) {
  const rows = Object.entries(group).map(([key, hex]) => {
    const { lightness, chroma, hue } = oklch(hex);
    const css = `oklch(${(lightness * 100).toFixed(2)}% ${chroma.toFixed(4)} ${hue.toFixed(2)})`;
    return `| ${name(key)} | \`${hex}\` | \`rgb(${channels(hex).join(" ")})\` | \`${css}\` |`;
  });
  return ["| Name | Hex | RGB | OKLCH |", "|---|---|---|---|", ...rows].join("\n");
}

export function coloursPage(note, variants, themes) {
  const sections = variants.map((variant) => {
    const diff = Object.entries(themes[variant.id].colors)
      .filter(([key]) => /^(diffEditor\.(inserted|removed)|editorGutter\.\w+Background|minimapGutter)/.test(key))
      .map(([key, value]) => `| \`${key}\` | \`${value}\` |`);
    return [
      `## ${STYLE_GUIDE_NAMES[variant.id]} · ${variant.label}`,
      `\`uiTheme: ${variant.uiTheme}\` · Base \`${variant.neutrals.base}\``,
      "### Accents",
      colourTable(variant.accents, title),
      "### Semantic",
      colourTable(variant.semantic, (key) => `${NAMES[key]} (${key})`),
      "### Editor",
      colourTable(variant.editor, sentence),
      "### Neutrals",
      colourTable(variant.neutrals, title),
      "### Diff",
      "VS Code values, in hex with alpha:",
      ["| Key | Value |", "|---|---|", ...diff].join("\n"),
      "### Terminal (ANSI)",
      colourTable(variant.ansi, (key) => key),
    ].join("\n\n");
  });
  return `<!-- ${note} -->\n\n${[INTRO.trim(), ...sections].join("\n\n")}\n`;
}

// Website

// [id in palette.json, id on the page, name]
const SITE_VARIANTS = [
  ["blend", "blend", "Sorbet"],
  ["vibrant", "vibrant", "Smoothie"],
  ["hc", "high-contrast", "Neon"],
  ["hcSpring", "neon-spring", "Neon spring"],
  ["light", "light", "Milkshake"],
];

// The page itself uses the colours of Pitaya smoothie
const PAGE = {
  page: "base", deep: "mantle", night: "crust", ink: "text", soft: "subtext1", muted: "subtext0",
  line: "surface0", line2: "surface1", pink: "hotPink", topaz: "success",
  sun1: "hotPink", sun2: "salmon", sun3: "yellow",
};

// The short names used by the editor mock-ups.
// Two are historical: "op" is the string colour and "st" the operator colour.
const MOCKUP = {
  kw: "mediumPurple", fn: "periwinkle", op: "success", st: "mediumPurple", ty: "yellow",
  pa: "keywords", at: "lilacLavender", nu: "salmon", de: "orchid", err: "error", warn: "warning",
  ok: "success", info: "info", cm: "comments", gt: "lineNumbers", param: "parameters",
};

const ROLES = {
  hotPink: "",
  mediumPurple: "declarations, operators",
  spring: "terminal green",
  periwinkle: "functions, built-ins",
  yellow: "types, classes",
  salmon: "numbers, constants",
  lilacLavender: "attributes",
  orchid: "decorators",
};
const SEMANTIC_ROLES = { error: "error", warning: "warning", success: "strings, success", info: "info" };

const ANSI = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
const ANSI_KEYS = [...ANSI, ...ANSI.map((name) => `bright${title(name)}`)];

const css = (values) => Object.entries(values).map(([name, hex]) => `--${name}:${hex};`).join("");
const resolve = (variant, names) =>
  Object.fromEntries(Object.entries(names).map(([name, key]) => [name, variant.hex(key)]));
const ratio = (variant, hex) => contrast(channels(hex), channels(variant.neutrals.base));

function mockupStyles(variant, id, theme) {
  const { ansi, neutrals } = variant;
  const values = {
    ...neutrals,
    ...resolve(variant, MOCKUP),
    bd: theme.colors["panel.border"],
    abd: theme.colors["tab.activeBorderTop"],
    ...Object.fromEntries(ANSI_KEYS.map((key, i) => [`a${i}`, ansi[key]])),
    tbg: ansi.background, tfg: ansi.foreground, tcur: ansi.cursor, tcurt: ansi.cursorText,
    tsel: ansi.selectionBackground,
  };
  return `.v-${id}{${css(values)}}`;
}

// Keywords and the accent (cursor, focus) are Hot Pink, except in Pitaya neon spring
function roles(variant, key, role) {
  const { editor, accents } = variant;
  const extra = [
    accents[key] === editor.keywords && "keywords",
    accents[key] === editor.accent && "cursor, focus",
  ].filter(Boolean);
  return [...extra, role].filter(Boolean).join(", ") || "not used";
}

function palette(variant, id) {
  const chip = (name, role, hex) =>
    `<button type="button" class="chip" data-hex="${hex}"><i class="sr">Copy </i>` +
    `<span class="sw" style="background:${hex}"></span><span class="cn">${name}</span>` +
    `<span class="cr">${role}</span>` +
    `<span class="meta">${hex}<span>${ratio(variant, hex).toFixed(1)}:1</span></span></button>`;
  const small = (name, hex) =>
    `<button type="button" class="nchip" data-hex="${hex}"><i class="sr">Copy </i>` +
    `<span style="background:${hex}"></span><em>${name}</em><code>${hex}</code></button>`;
  const group = (heading, className, items) =>
    `<div class="pgroup"><h3>${heading}</h3><div class="${className}">\n${items.join("\n")}\n</div></div>`;
  return [
    `<div class="pal v-${id}" data-for="${id}"${id === "vibrant" ? "" : " hidden"}>`,
    group("Syntax", "chips", Object.entries(ROLES).map(([k, role]) => chip(title(k), roles(variant, k, role), variant.accents[k]))),
    group("Semantic", "chips", Object.entries(SEMANTIC_ROLES).map(([k, role]) => chip(NAMES[k], role, variant.semantic[k]))),
    group("Terminal", "ansi", ANSI_KEYS.map((k) => small(words(k).toLowerCase(), variant.ansi[k]))),
    group("Neutrals", "neu", Object.entries(variant.neutrals).map(([k, hex]) => small(title(k), hex))),
    "</div>",
  ].join("\n");
}

export function site(html, variants, themes) {
  // Replaces what is between "build:name" and "/build:name" comments
  const fill = (name, content) => {
    const block = new RegExp(`((?:<!--|/\\*) build:${name} (?:-->|\\*/))[\\s\\S]*?((?:<!--|/\\*) /build:${name} )`);
    if (!block.test(html)) throw new Error(`index.html: no "build:${name}" block`);
    html = html.replace(block, (_, start, end) => start + content + end);
  };
  const shown = SITE_VARIANTS.map(([key, id, name]) => {
    const variant = variants.find((v) => v.id === key);
    const colours = Object.values({ ...variant.accents, ...variant.semantic });
    const { comments, parameters } = resolve(variant, { comments: "comments", parameters: "parameters" });
    const range = (values, digits) => [Math.min(...values), Math.max(...values)].map((n) => n.toFixed(digits));
    return {
      variant, id, name,
      contrast: range([...colours, comments, parameters].map((hex) => ratio(variant, hex)), 1),
      lightness: range(colours.map((hex) => oklch(hex).lightness), 2),
    };
  });

  fill("page-colours", css(resolve(shown.find(({ id }) => id === "vibrant").variant, PAGE)));
  fill("mockup-colours", `\n${shown.map(({ variant, id }) => mockupStyles(variant, id, themes[variant.id])).join("\n")}\n`);
  fill("palettes", `\n${shown.map(({ variant, id }) => palette(variant, id)).join("\n")}\n`);
  for (const { id, contrast: [low, high] } of shown) {
    fill(`contrast-${id}`, `Colours ${low} to ${high}:1 on Base`);
  }
  fill(
    "contrast-table",
    shown
      .map(({ variant, name, contrast: [low, high], lightness }) =>
        `\n<tr><th scope="row">${name}</th><td>${variant.neutrals.base}</td><td>${low}:1</td>` +
        `<td>${high}:1</td><td>${lightness.join(" to ")}</td></tr>`)
      .join("") + "\n",
  );
  return html;
}
