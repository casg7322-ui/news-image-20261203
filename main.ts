// Entry program for make.fun bounty news-image-20261203.
// Copies the pre-rendered front page into the harness output directory.
// The image itself is produced by render.mjs from page.html (see README);
// this program only places the finished PNG where the harness expects it.
// It never writes to the working directory: the only destination is
// $MAKEFUN_OUTPUT_DIR (falling back to /output under the harness).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
