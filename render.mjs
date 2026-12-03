// Render entry.png from page.html with headless Chromium.
// Fonts are a build dependency (canvas-design skill pack) and are copied in
// only for the render, then removed — they are not vendored in this repo.
import { execFileSync } from "node:child_process";
import { cpSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const fontsDir = process.env.FONTS_DIR
  ?? join(process.env.HOME, "workspace/custom-skills/canvas-design/canvas-fonts");
const chrome = process.env.CHROME_BIN
  ?? join(process.env.HOME, ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome");

const needed = [
  "Gloock-Regular.ttf",
  "Lora-Regular.ttf", "Lora-Bold.ttf", "Lora-Italic.ttf",
  "InstrumentSans-Regular.ttf", "InstrumentSans-Bold.ttf",
];

const localFonts = join(here, "fonts");
mkdirSync(localFonts, { recursive: true });
for (const f of needed) cpSync(join(fontsDir, f), join(localFonts, f));

try {
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1024,1024",
    "--virtual-time-budget=4000",
    `--screenshot=${join(here, "entry.png")}`,
    `file://${join(here, "page.html")}`,
  ], { stdio: "inherit" });
} finally {
  rmSync(localFonts, { recursive: true, force: true });
}

if (!existsSync(join(here, "entry.png"))) {
  throw new Error("render produced no entry.png");
}
console.log("entry.png rendered");
