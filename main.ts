// main.ts — entrypoint for the make.fun news-image-20261205 submission (v4).
// Copies page.html and entry.png (the consensus newspaper sheet for Saturday
// 5 December 2026, recomposed: 44 dated stories, 13 pictured — Papua 62 leads,
// Gambia second, Hormuz third; Delhi AQI, the Nvidia Taiwan probe, Yas Marina
// qualifying and AirAsia Move promoted to pictured cards) into the output dir.
// Copies page.html and entry.png (the "Saturday, By the Numbers" ledger sheet:
// 32 sourced stories for Saturday 5 December 2026, 8 giant-number features,
// Papua 62 first, Bitcoin's $41,541 flash low second, the Hormuz F-16 file
// closed by the number 0) into the output directory.
// One page summing up the day's world news: 44 dated stories, 10 regions,
// 20 fields — a pilot fished from the Strait of Hormuz by a robot boat,
// Papua counting 62 dead after a hoax-lit week and Gambia voting by marble
// lead; a DATE CHECK keeps every story on the day.
// The sheet is page.html; entry.png is its 1024x1024 render.
// This program copies the rendered image to the output directory.
import { copyFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
if (!existsSync(src)) {
  throw new Error("entry.png missing next to main.ts");
}
copyFileSync(src, join(outDir, "entry.png"));
console.log("entry.png written to " + outDir);
