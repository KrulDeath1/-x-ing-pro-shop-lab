---
name: sim-calibrate
description: Checks the X-ING layout sim against real data (Radical robot shots on Easy Street, the USBC pin-carry study, the user's house-shot oil targets) and reports where it misses BEFORE any constant is changed. Use whenever the user says the ball motion, hook, entry angle, breakpoint, Auto line, strike %, carry or leaves look wrong, asks to tune or calibrate the sim or pin deck, mentions robot data, MU_DRY / MU_OIL / BRUSH_LAY / CR_OIL / TUNE knobs, or after any change to friction, oil, ball-motion or pin-deck code, even if they don't say "calibrate".
---

# Sim calibrate

The user wants the sim backed by measured data, not tuned-up numbers. One knob that fixes one number almost always breaks
another (the history of this is in the memories named below). So the job here is: **measure first, report the gaps,
suggest a cause backed by a source, and change constants only after the user says to apply them.**

## The data you compare against

| What | Where | Measures |
|---|---|---|
| Radical robot shots, Easy Street (Kegel 39 ft, 22.4 mL), 6 balls x 2 layouts x 3 styles | `robot-data/easy-street-shots.csv`, `easy-street-styles.csv`, terms in `robot-data/README.md` | boards crossed, hook power, entry (51-55 ft), impact (57-59.5 ft), exit board, the robot's laydown/target (a real "best line") |
| Last robot-vs-sim table | `robot-data/easy-street-robot-vs-sim.csv` | the baseline to beat; rebuild it, don't trust it after a sim change |
| USBC pin-carry study (strike % and leaves by board 15.5-18) | `js/pin-book.js` (`BOOK`) | the pin deck |
| House-shot targets per oil level and style | memory `oil-category-targets` | arrows board, hook start ft, boards of hook. Estimates: match the shape, not exact counts |

Read the README before comparing: Radical's "impact" is the angle *after* the headpin, the sim's own "entry" is at 60 ft
and compares with impact, and the robot's axis rotation is 60 (the first sheet said 30).

## Ball motion: robot vs sim (browser)

The scripts load the app's module code inside the page, which re-runs the app's startup. The localhost app is signed in
to the user's real account and syncs to Supabase, so:

1. Start the dev server: `preview_start {name: "layout-lab"}` (port 5317). Open a **new tab** for the run and close it after.
2. Before importing anything, sandbox that tab (memory `browser-test-sandbox`) with `javascript_tool`:
   ```js
   (() => { const mem = new Map(), P = Storage.prototype, g = P.getItem;
     P.getItem = function (k) { return mem.has(k) ? mem.get(k) : g.call(this, k); };
     P.setItem = function (k, v) { mem.set(k, String(v)); }; P.removeItem = function (k) { mem.set(k, null); };
     const f = window.fetch; window.fetch = (u, ...a) => /supabase/i.test(String(u?.url || u)) ? Promise.reject(new Error('sandbox')) : f(u, ...a);
     return 'sandboxed'; })()
   ```
3. Full table (36 rows, one per robot shot, about 20 s). Keep it on `window` so later calls can average it:
   `window.__R = await import('/robot-data/sim-compare.browser.js').then(m => m.run())`
   Each row holds `[robot, sim]` pairs for `crossed`, `hookPower`, `entry`, `impact` and `exit`, plus
   `simPinsOnRobotLine` (aim 17.5), `autoLay` vs `laydown`, `autoArrows` vs `target`, and `aimStatus`. Average them for the report.
4. Fast knob trials without editing the app:
   ```js
   const T = await import('/robot-data/sim-tune.browser.js'); await T.setup();
   T.score({})                // current constants
   T.score({ MU_DRY: 0.18 })  // a trial; knobs: T.knobs()
   T.hold({})                 // boards high on a 1-board inside miss / light on an outside miss (straight line 3.87)
   T.throwAs({ rotation: 45 }) // try another release on every shot; T.throwAs() resets
   // one ball on any app pattern: { hookStart, bpFt, bp, entry, arrows }
   T.onPattern('BEP House 26 v3', 'Radical', 'Revenge Pearl', { speed: 16.5, revs: 330, rotation: 45, tilt: 15 }, 20, { MU_DRY: 0.18 })
   ```
   A trial must be checked on Easy Street **and** on a second pattern (BEP House 26 is the usual one), because fixes that
   help Easy Street have made pearls skid too long on BEP 26 before.

## Pin deck vs the study (node)

- `node js/pin-tune.mjs score '{}' 300` (about 20 s): scores the current `TUNE` against the study (strike gap +
  leave-mix gap per board; 23.5 on 2026-12-16), with sim vs study strike % and top leaves per board. Use at least 300 runs: at 100 runs, seed noise has looked like a 3-point gain before.
- `PIN3D=1 node js/pin-tune.mjs ...` does the same for the 3D research deck (`js/pin-deck3d.js`).
- After any change to `js/pin-deck.js`, rebuild the table the app uses: `node js/pin-carry-build.mjs` (it shifts the sim
  onto the study at 15.5-18 on purpose; that was the user's choice, don't remove it).
- Keep ball-pin restitution `eBall` at 0.70 (USBC measured). Don't raise it to chase strike %.

## Report

Give the user a short table, then the reading:

```
| Measure | Robot / study | Sim now | Gap | Trial (knobs) | Gap |
```
Include: entry and impact (in their zones), boards crossed, hook power, robot-line miss at the pins (boards, and whether
high or light), Auto line laydown/arrows gap, and strike % at 17.5 if the pin deck was touched. Then:
- which gap is biggest and the likely *mechanism* (oil carry-down, brush, carried film, hook shape), with the source;
- what the trial broke elsewhere;
- whether it is a knob problem or a structural one (the memories list knobs already shown not to help).

Ask before applying a constant change. When applied: run the tests (`node --test js/*.test.mjs`), rebuild the table, and record what
changed, why and the before/after in the matching memory (`robot-data-calibration` or `pin-sim-vs-book-leaves`).

## History to read first

Memories `robot-data-calibration`, `pin-sim-vs-book-leaves`, `pin-physics-sources`, `auto-line-carry-only`,
`sim-accuracy-decisions`. They list knobs already tried and shown not to help. Don't run those searches again without a
new reason. Auto line picks by expected strike % only: don't add line-shape penalties.
