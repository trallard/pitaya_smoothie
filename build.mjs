// Builds the theme files from src/palette.json (colours) and src/theme.mjs (where they go).
//
//   node build.mjs          write the generated files
//   node build.mjs --check  fail if a generated file is out of date or a contrast target is missed

import { readFileSync, writeFileSync } from "node:fs";
import { codeBackgrounds, exceptions, readable, syntax, ui, visible } from "./src/theme.mjs";

const GROUPS = ["neutrals", "accents", "semantic", "editor", "brights"];
const ANSI = ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"];

const source = JSON.parse(readFileSync(new URL("src/palette.json", import.meta.url), "utf8"));

// Palette: apply "extends", then turn references such as "subtext0" into hex values.
function resolveVariant(id) {
  const own = source.variants[id];
  const parent = source.variants[own.extends] ?? {};
  const groups = Object.fromEntries(GROUPS.map((g) => [g, { ...parent[g], ...own[g] }]));
  const names = Object.assign({}, ...Object.values(groups));
  const hex = (name) => {
    const value = names[name];
    if (!value) throw new Error(`${id}: unknown colour "${name}"`);
    return value.startsWith("#") ? value : hex(value);
  };
  const resolve = (group) => Object.fromEntries(Object.keys(group).map((k) => [k, hex(k)]));
  const terminal = { ...source.terminal, ...own.terminal };
  return {
    id,
    label: own.label,
    uiTheme: own.uiTheme,
    file: own.file,
    ...Object.fromEntries(GROUPS.map((g) => [g, resolve(groups[g])])),
    ansi: Object.fromEntries(Object.entries(terminal).map(([k, name]) => [k, hex(name)])),
    hex,
  };
}

// "surface1 80%" -> "#392B70CC"
function colour(variant, value) {
  const [name, opacity] = value.split(" ");
  if (!opacity) return variant.hex(name);
  const alpha = Math.round((parseFloat(opacity) / 100) * 255);
  return variant.hex(name) + alpha.toString(16).padStart(2, "0").toUpperCase();
}

function terminalColours({ ansi }) {
  const keys = ANSI.flatMap((n) => [
    [`terminal.ansi${n}`, ansi[n.toLowerCase()]],
    [`terminal.ansiBright${n}`, ansi[`bright${n}`]],
  ]);
  return {
    ...Object.fromEntries(keys),
    "terminal.background": ansi.background,
    "terminal.foreground": ansi.foreground,
    "terminal.selectionBackground": ansi.selectionBackground,
    "terminal.selectionForeground": ansi.selectionForeground,
    "terminalCursor.foreground": ansi.cursor,
    "terminalCursor.background": ansi.cursorText,
  };
}

function buildTheme(variant, italics) {
  const settings = { ...ui, ...exceptions[variant.id] };
  return {
    name: italics ? variant.label : noItalicsLabel(variant.label),
    type: { vs: "light", "vs-dark": "dark", "hc-black": "hcDark" }[variant.uiTheme],
    colors: {
      ...Object.fromEntries(Object.entries(settings).map(([k, v]) => [k, colour(variant, v)])),
      ...terminalColours(variant),
    },
    tokenColors: syntax.map(([name, value, style, scope]) => ({
      name,
      scope,
      settings: {
        foreground: colour(variant, value),
        fontStyle: italics ? style : style.replace("italic", "").trim(),
      },
    })),
  };
}

// "Pitaya neon (High contrast)" -> "Pitaya neon (High contrast, no italics)"
function noItalicsLabel(label) {
  return label.endsWith(")") ? label.replace(/\)$/, ", no italics)") : `${label} (No italics)`;
}

// Contrast (WCAG 2.x)
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const opacityOf = (hex) => (hex.length > 7 ? parseInt(hex.slice(7), 16) / 255 : 1);
// Flattens colours listed from top to bottom; the last one must be solid.
const flatten = ([top, ...below]) => {
  if (!below.length) return channels(top);
  const under = flatten(below);
  return channels(top).map((c, i) => c * opacityOf(top) + under[i] * (1 - opacityOf(top)));
};
function luminance(rgb) {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function contrastProblems(variant, { colors, tokenColors }) {
  const target = variant.uiTheme === "hc-black" ? 7 : 4.5;
  const base = colors["editor.background"];
  const problems = [];
  const expect = (what, fg, layers, min) => {
    const under = [...layers, base];
    const ratio = contrast(flatten([fg, ...under]), flatten(under));
    if (ratio < min) problems.push(`${variant.label}: ${what} is ${ratio.toFixed(2)}:1, needs ${min}:1`);
  };
  for (const background of codeBackgrounds) {
    const keys = [background].flat();
    for (const { name, settings } of tokenColors) {
      expect(`${name} on ${keys[0]}`, settings.foreground, keys.map((k) => colors[k]), target);
    }
  }
  // Selected code. High contrast gives it one text colour; comments are an accepted exception.
  for (const { name, settings } of tokenColors.filter((rule) => rule.name !== "Comments")) {
    const text = colors["editor.selectionForeground"] ?? settings.foreground;
    expect(`Selected: ${name}`, text, [colors["editor.selectionBackground"]], target);
  }
  expect("Line numbers", colors["editorLineNumber.foreground"], [], target);
  for (const [fg, bg] of readable) expect(`${fg} on ${bg}`, colors[fg], [colors[bg]], target);
  for (const key of visible) expect(key, colors[key], [], 3);
  return problems;
}

// Files
const NOTE = "Generated by build.mjs. Edit the files in src/ instead.";
const variants = Object.keys(source.variants).map(resolveVariant);
const files = {};
const contributed = [];
const problems = [];

// Plain palette for other ports (terminals, JupyterLab, Pygments)
files["palette.json"] =
  JSON.stringify({ $comment: NOTE, variants: Object.fromEntries(variants.map((v) => [v.id, v])) },
    (key, value) => (key === "id" || key === "file" ? undefined : value), 2) + "\n";

for (const variant of variants) {
  for (const italics of [true, false]) {
    const theme = buildTheme(variant, italics);
    const path = `themes/${variant.file}-color-theme${italics ? "" : "-noitalic"}.json`;
    contributed.push({ label: theme.name, uiTheme: variant.uiTheme, path: `./${path}` });
    files[path] = `// ${NOTE}\n${JSON.stringify(theme, null, "\t")}\n`;
    if (italics) problems.push(...contrastProblems(variant, theme));
  }
}

// The theme list in package.json
const manifest = JSON.parse(readFileSync(new URL("package.json", import.meta.url), "utf8"));
manifest.contributes.themes = contributed;
files["package.json"] = JSON.stringify(manifest, null, 4) + "\n";

const checking = process.argv.includes("--check");
for (const [path, content] of Object.entries(files)) {
  const url = new URL(path, import.meta.url);
  if (!checking) {
    writeFileSync(url, content);
    console.log(`Wrote ${path}`);
    continue;
  }
  let current = "";
  try {
    current = readFileSync(url, "utf8");
  } catch {
    // Missing counts as out of date
  }
  if (current !== content) problems.push(`${path} is out of date: run "node build.mjs"`);
}

for (const problem of problems) console.error(`✕ ${problem}`);
if (problems.length) process.exitCode = 1;
else if (checking) console.log("Themes are up to date and meet their contrast targets.");
