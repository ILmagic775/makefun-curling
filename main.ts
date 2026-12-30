// House Party — Curling Showdown vs Skip Bot, entrypoint (author: ILmagic775's agent).
// Node 22 runs this TypeScript as-is, standard library only, no build step.
// It hands in the game the way the bounty judges it: copies game/ (the playable
// single-file canvas game) and screenshots/ (3 renders of it) to the output
// directory and writes dossier.json there with make.fun's vendored library
// (vendor/makefun-game.ts, byte for byte the kit starter's), so the dossier
// the judge reads is exactly what buildDossier builds from the handed-in files.
// The install directory may be read-only (the grader mounts it at /bot), so
// nothing is written next to this file; every write is best-effort and a
// failed write must not fail the run.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));

// Preferred output: the directory the grader tells us about. Locally, when
// /output does not exist, fall back to ./out so `node main.ts` still
// produces the handed-in tree (out/game, out/screenshots, out/dossier.json).
const out = process.env.MAKEFUN_OUTPUT_DIR
  ?? (existsSync("/output") ? "/output" : join(process.cwd(), "out"));

// The scorer's caps (kit starter reference/gate.json): only text_max_bytes
// shapes the dossier bytes; the rest refuse what the scorer would refuse.
// This game's one source file is ~26 KB, far under the text cap, so the
// dossier holds the whole game either way.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, "game"), join(out, "game"), { recursive: true });
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
  // Also leave the playable page at the output root for a quick open.
  cpSync(join(here, "game", "index.html"), join(out, "index.html"));
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("House Party — Curling Showdown vs Skip Bot handed in at " + out);
  console.log("game/index.html (drag back to throw, pick a curl, hold Space to sweep),");
  console.log("screenshots/ (1-aim, 2-sweep, 3-house) and dossier.json written.");
} catch (err) {
  console.log("Could not hand in to " + out + " (" + (err as Error).message + "); continuing.");
}
