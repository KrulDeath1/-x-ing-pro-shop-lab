# How it works: the physics book in Help

Decided in a grilling session on 2026-12-16. The user accepted every recommendation.

## What

A third Help group, **How it works**, written like a short book: one chapter per article, explaining the
physics and bowling knowledge the app uses, for regular league bowlers.

## Decisions

| # | Decision |
|---|---|
| Q1 | Lives in Help as a third group "How it works", one article per chapter. Articles get a new **chapter** shape: titled prose sections + pictures, no numbered steps. |
| Q2 | Plain words first. Each chapter may end with a folded **The numbers** box: formula + worked example. |
| Q3 | 12 chapters (outline below). |
| Q4 | Where the app takes one side of an open question, say what the app does plus a short **Drillers disagree** note with the other view. |
| Q5 | Name public research by organization and year (e.g. "USBC's 2005 ball motion study"). Never name the book *Bowling Beyond the Basics* on screen and never quote it. |
| Q6 | 2–4 static SVG diagrams per chapter; interactive diagrams only where dragging teaches: three axes, RG at the PAP, flare, entry angle vs carry. |
| Q7 | Free for everyone, and on the public /help/ pages. |
| Q8 | A small **Why?** link on 6–10 key results opens the matching chapter (same mechanism as the "?" heading buttons). |
| Q9 | PR 1 = framework + chapter 1. Then chapters in batches of 3–4, one PR each, user reviews each batch. |
| Q10 | ~800–1,200 words main text (~5 min read). Second person, short sentences, US units (in, mph, ft, boards). An **In short** line at the top. Every term explained on first use. |
| Q11 | Last page **Words drillers use** (glossary); first use of a term in a chapter links to it. |
| Q12 | Numbers written by hand; a test checks each quoted number against the app's constants. |
| Q13 | Interactive diagrams are small self-contained scripts, loaded the same way by the app and the public pages. |
| Q14 | Disagreements are recorded below under Possible app changes. The app's physics doesn't change unless the user picks an item. |
| Q15 | Diagrams take their colors from the page's own variables: cream/orange in the app, Midnight on the public pages. |

## Chapters

1. Speed, weight and energy
2. Revs and rev rate: measuring them, and why the ball changes them
3. Your axis: PAP, tilt and rotation
4. Inside the ball: RG, differential, mass bias, the three axes and the RG at the PAP
5. Layouts: what pin-to-PAP, drilling angle and VAL angle actually change
6. Cover, surface and oil: friction in the heads, midlane and backend
7. How a ball moves: skid, hook and roll, and track flare
8. Oil patterns and breakdown: transition, carry-down, moving
9. The pocket: entry angle, deflection and carry
10. Leaves and spares
11. Adjusting: moves, ball changes, arsenal coverage
12. How the app works it out: the simulation, what it assumes, its limits

Then: **Words drillers use** (glossary).

## Build order

1. PR 1: chapter format, How it works group (app Help view + public /help/), The numbers fold, Why? links mechanism, number-check test, chapter 1.
2. PR 2–4: chapters 2–4, 5–8, 9–12 + glossary (batches may shift), each reviewed before the next.

## Possible app changes (from Drillers disagree notes)

Filled in as chapters are written. Starting list, from the earlier comparison with the research:

- Flare adds backend grip (`TRACK_PEN`); the research says it changes little beyond minimal ring separation.
- ~~Pin-to-spin line rev-up (`SPIN_REV`); research attributes rev-up only to skid turning into roll.~~ Fixed 2026-12-16: SPIN_REV 0, MU_DRY 0.15 (robot fit better).
- ~~Oil absorption during a shot (`COVER_OIL` absorb); research doubts it matters inside a 3-second shot.~~ Fixed 2026-12-16: removed (absorption only drives cover wear now), MU_DRY 0.155.
- Rev-rate adjustment for a different ball (`throwFor`) uses the catalog low RG; by the physics the RG about the PAP is the right one.
- ~~Release speed = monitor + 2.5 mph; the research gives 1–2 mph.~~ Fixed 2026-12-16: + 1.5 (average-speed monitor, from the sim once it slows like real shots).
- ~~Intermediate differential adds grip in the sim (pin-to-spin line, `intdiff` in `flare()`); research finds its effect minimal. (ch. 4)~~ Fixed 2026-12-16: `flare()` was a leftover estimate nothing used (the hole check uses the simulated track); deleted. The pin-to-spin grip is gone too (SPIN_REV 0). Int. diff now acts only through the rigid-body inertia.
- ~~Without a drilling chart, `modelSpecs` raises the RG 0.005–0.012 for every layout, pin down included; measurements say pin down usually lowers it ~0.01. (ch. 4)~~ Fixed 2026-12-16: pin up keeps the box RG (charts), pin down −0.007 (hole physics).
- Tilt estimate from the PAP alone (`estTilt` guess) can be 15° off; consider asking for a track measurement more prominently. (ch. 3)
