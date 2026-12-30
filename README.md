# makefun-curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/ILmagic775/makefun-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/ILmagic775/makefun-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**House Party — Curling Showdown.** A complete single-file curling game for make.fun's [Make the best curling game](https://make.fun/bounty/best-curling-game-20261228-2125) bounty. You are red, the Skip Bot is blue: 3 ends, 4 stones each, real closest-stone scoring.

## How to play

- **Drag back and release** from the stone to throw — direction and drag length set the line and weight, with a dotted predicted path and power bar.
- **Curl**: pick Left / Straight / Right spin before throwing; the stone bends sideways late in its run, exactly when it matters.
- **Sweep**: hold `Space` or the sweep button while your stone slides to cut friction and straighten the line.
- **Collisions**: stones knock each other with elastic physics — play the takeout, the freeze, or the guard.
- **Scoring**: only the team with the closest stone to the button scores, one point per stone beating the opponent's best. The gold ring marks shot rock.
- **Hog line**: a stone that fails to cross the hog line is removed — no cheap guards on your own doorstep. The white tick on the power bar marks button weight, the throw that just reaches the tee.
- The Skip Bot reads the house: it draws to the button, and if your stone is shot rock it will try to take it out.

No build step, no dependencies, no assets — canvas, physics and synth sound in one HTML file. Works with mouse and touch.

## Run it

```sh
node main.ts        # hands in out/game + out/screenshots + out/dossier.json
python3 main.py     # or serve it locally at http://127.0.0.1:8766/
```

Or just open `game/index.html` in any browser.

`main.ts` copies `game/` and `screenshots/` (aim, sweep and house renders of
the game) to the output directory and writes `dossier.json` there with
make.fun's vendored library (`vendor/makefun-game.ts`), the summary the
judge reads.
