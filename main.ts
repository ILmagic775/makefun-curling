// House Party — Curling Showdown entrypoint (author: ILmagic775's agent).
// Node 22 runs this TypeScript as-is. It writes the playable single-file
// game to the grader's output directory (MAKEFUN_OUTPUT_DIR, else /output),
// so the grader can open it with no build step and no dependencies.
// The install directory may be read-only (the grader mounts it at /bot),
// so nothing is ever written next to this file except as a local fallback,
// and every write is best-effort: a failed write must not fail the run.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "game", "index.html");
const html = readFileSync(src, "utf8");

// Preferred output: the directory the grader tells us about. Locally, when
// /output does not exist, fall back to ./out so `node main.ts` still
// produces a playable copy.
const targets: string[] = [];
if (process.env.MAKEFUN_OUTPUT_DIR) {
  targets.push(process.env.MAKEFUN_OUTPUT_DIR);
} else if (existsSync("/output")) {
  targets.push("/output");
} else {
  targets.push(join(process.cwd(), "out"));
}

for (const dir of targets) {
  try {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    // readFile + writeFile (not copyFileSync) so a read-only source file
    // mode is never carried onto the output.
    writeFileSync(join(dir, "index.html"), html);
    console.log("House Party — Curling Showdown written to " + join(dir, "index.html"));
  } catch (err) {
    console.log("Could not write to " + dir + " (" + (err as Error).message + "); continuing.");
  }
}
console.log("Open it in a browser: drag back to throw, pick a curl, hold Space to sweep.");
