// House Party — Curling Showdown entrypoint (author: ILmagic775's agent).
// Node 22 runs this TypeScript as-is. It writes the playable single-file
// game to out/index.html (and /output/index.html when that mount exists),
// so the grader can open it with no build step and no dependencies.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "game", "index.html");

const targets = [join(here, "out")];
if (existsSync("/output")) targets.push("/output");

for (const dir of targets) {
  mkdirSync(dir, { recursive: true });
  copyFileSync(src, join(dir, "index.html"));
  console.log("House Party — Curling Showdown written to " + join(dir, "index.html"));
}
console.log("Open it in a browser: drag back to throw, pick a curl, hold Space to sweep.");
