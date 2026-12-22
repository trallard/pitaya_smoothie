// Opens demo files in VS Code for the web, once per theme, and saves screenshots.
// Runs inside the container: use run.sh.

import { spawn } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const URL = "http://localhost:3000";
const WORKSPACE = "/tmp/pitaya";

const themes = {
  smoothie: "Pitaya smoothie",
  sorbet: "Pitaya sorbet (Soft dark)",
  milkshake: "Pitaya milkshake (Light)",
  neon: "Pitaya neon (High contrast)",
  "neon-spring": "Pitaya neon spring (High contrast)",
};

// [image name, theme, file, simulated colour blindness]
const shots = [
  ...Object.keys(themes).map((id) => [id, id, "python.py"]),
  ["react", "smoothie", "react.js"],
  ["R", "smoothie", "R.R"],
  ["cpp", "smoothie", "Cpp.cpp"],
  ["html", "smoothie", "html.html"],
  ["rust", "smoothie", "rust.rs"],
  ["markdown", "smoothie", "markdown.test.md"],
  ["python-protanopia", "smoothie", "python.py", "protanopia"],
  ["python-deuteranopia", "smoothie", "python.py", "deuteranopia"],
  ["python-tritanopia", "smoothie", "python.py", "tritanopia"],
];

const settings = {
  "breadcrumbs.symbolPath": "off",
  "chat.commandCenter.enabled": false,
  "editor.cursorBlinking": "solid",
  "editor.fontFamily": "JetBrains Mono",
  "editor.fontLigatures": true,
  "editor.fontSize": 14,
  "editor.occurrencesHighlight": "off",
  "files.exclude": { ".vscode": true },
  "window.autoDetectColorScheme": false,
  "window.autoDetectHighContrast": false,
  "window.commandCenter": false,
  "workbench.secondarySideBar.defaultVisibility": "hidden",
  "workbench.startupEditor": "none",
};

// Parts of the test setup that are not the theme, or that load at a different time on each run
const hidden = `
  .monaco-sash,
  .statusbar-item[id="status.host"],
  .statusbar-item.right:not([id^="status.editor"]) { display: none !important; }
  .statusbar-item.right > .statusbar-item-label { margin: 0 3px !important; padding: 0 5px !important; }
`;

mkdirSync(`${WORKSPACE}/.vscode`, { recursive: true });
for (const file of new Set(shots.map(([, , file]) => file))) {
  cpSync(`/repo/demo-scripts/${file}`, `${WORKSPACE}/${file}`);
}
const background = (theme) => {
  const { path } = JSON.parse(readFileSync("/repo/package.json", "utf8")).contributes.themes.find(
    ({ label }) => label === theme,
  );
  const hex = readFileSync(`/repo/${path}`, "utf8").match(/"editor\.background": "#(\w{6})"/)[1];
  return `rgb(${[0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;
};

const server = spawn(
  "npx",
  [
    "vscode-test-web", "--browser=none", "--quality=stable", `--commit=${process.env.VSCODE_COMMIT}`,
    "--testRunnerDataDir=/app/vscode", "--extensionDevelopmentPath=/repo", WORKSPACE,
  ],
  { stdio: "inherit", detached: true },
);

async function ready() {
  for (let i = 0; i < 60; i++) {
    if (await fetch(URL).then((r) => r.ok, () => false)) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("VS Code did not start");
}

try {
  await ready();
  const browser = await chromium.launch();
  for (const [name, id, file, vision] of shots) {
    writeFileSync(
      `${WORKSPACE}/.vscode/settings.json`,
      JSON.stringify({ ...settings, "workbench.colorTheme": themes[id] }),
    );
    const page = await browser.newPage({
      viewport: { width: 1100, height: 700 },
      deviceScaleFactor: 2,
    });
    await page.goto(URL);
    await page.locator(".explorer-folders-view .monaco-list-row", { hasText: file }).dblclick();
    // Wait for the right theme and for the syntax colours
    await page.waitForFunction(
      (expected) => {
        const editor = document.querySelector(".monaco-editor-background");
        const colours = new Set(
          [...document.querySelectorAll(".view-line span[class^=mtk]")].map((el) => getComputedStyle(el).color),
        );
        return editor && getComputedStyle(editor).backgroundColor === expected && colours.size > 3;
      },
      background(themes[id]),
    );
    await page.mouse.move(0, 0);
    await page.addStyleTag({ content: hidden });
    await page.waitForTimeout(2000); // Let the icons, the minimap and hover effects settle
    if (vision) {
      const devtools = await page.context().newCDPSession(page);
      await devtools.send("Emulation.setEmulatedVisionDeficiency", { type: vision });
    }
    // VS Code adds "[Extension Development Host]" to the title
    await page.locator(".window-title").evaluate((el, title) => (el.textContent = title), themes[id]);
    await page.screenshot({ path: `/out/${name}.png` });
    console.log(`Saved ${name}.png`);
    await page.close();
  }
  await browser.close();
} finally {
  process.kill(-server.pid);
}
