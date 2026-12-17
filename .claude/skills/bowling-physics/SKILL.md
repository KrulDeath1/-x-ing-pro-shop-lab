---
name: bowling-physics
description: The X-ING app's bowling physics reference. Gives the key numbers (pocket board, deflection, ball weight vs speed and energy, rev rate vs RG, hook conditions, flare, leave-by-board, spare targeting) and points to the detailed chapter notes, so sim code, advice, the leave reader and Help text all use the same physics. Use whenever you change or explain the sim, pin deck, ball motion, leave/adjustment advice, spare system or Help "How it works" text, or the user asks why a ball hooks, deflects, carries or leaves a pin, even if no book is mentioned.
---

# Bowling physics

The physics notes come from the user's copy of a bowling-physics book, summarized chapter by chapter in memory files.
Two rules come with them:
- **On-screen text names no sources** (PRODUCT.md): not the book, USBC, makers' guides or sites. Explain the physics in our
  own words, with no quotes and no reproduced tables. Use the numbers as facts. Source names are fine in code comments
  and memory.
- **Trust the book's ratios, not its absolute numbers**: its models are 2D, elastic and frictionless. For absolute values,
  measured sources win (USBC studies, Radical robot data). The user wants researched physics, not fudge factors.

## Key numbers

Lane: 41.5 in, 39 boards (1.0641 in each), headpin on board 20, arrows 5 boards apart, pins 12 in apart.

**Pocket and carry**
- Best strike board at the headpin: **17.5**, about one board wide. 16.5 starts the corner-pin zone (about 60% strikes at
  4 deg, about 30% at 2 deg). Big hookers get a small swish zone near 15.5.
- More entry angle widens the zone (2 deg: ~1 board, 4 deg: ~1.5, 6 deg: ~2) but does not move it.
- Strike chain on a pocket hit: ball touches 1, 3, 5, 9 and exits near board 20. Light hits exit right, high hits exit left.
- A true 1-3 hit (about board 14) leaves 2-10, 2-8-10, 2-4-8-10 or 2-7-10.

**Deflection** (elastic, pin 3.5 lb, contact distance 6.66 in)
- Pin angle depends only on the contact board: sin(theta_p) = (20 - B) x 1.0641 / 6.66 (17.5 gives 23.55 deg).
- Pin speed Up = 2 Vb cos(theta_p) / (1 + mr), with mr = 3.5 / ball lb. Ball after: V - mr Up n.
- 15 lb straight at 17.5: ball deflects 11.5 deg. About 0.9 deg more per lb lighter, which is only about 1/8 in at the
  3-pin. **Speed does not change the deflection angle.** Entry angle does: 0/2/4/6 deg gives 11.5/8.9/6.2/3.5 deg.
- Measured ball-pin restitution 0.70 (USBC: urethane 0.668, reactive 0.701, polyester 0.800).

**Weight, speed, energy**
- For one bowler the force is fixed, so speed ~ 1/weight, momentum stays the same and energy ~ 1/weight. A lighter
  ball hits with more energy, not less. Lightest ball you can throw accurately; stay at 14 lb or more to keep the
  designed core.
- Lane monitors read about 1-2 mph below release speed.

**Revs**
- Same release gives rpm ~ 1/(m x RG^2): RG 2.47 vs 2.54 is about +6%; across the USBC RG range it is about +-13%.
  A bowler is a rev range, not one number.
- Oil-ring estimate: rpm = rings x mph x 88 / pattern ft. Revs rise near the end of the lane, so count only the early rings.
- Typical true rev rates: recreational <200, league 200-300, strong one-hander 350-400.

**Hook**
- Hook needs all three: a ball with grip, low front / high back lane friction, and spin on an axis angled away from the
  line. The ball-side factors that matter are cover (about 75%: chemistry first, then surface) and RG. Differential is
  only about 6%.
- **Flare adds no hook.** It shows axis migration (most at pin-to-PAP 3 3/8 in, none at 0 or 6 3/4 in) and gives fresh
  cover, nothing more.
- Adjustments are about distance, not hook: a miss is "hooked too early / too late". Shape (arc vs skid-flip) follows
  where the hook starts relative to the oil.
- Lower grit means an earlier hook, not necessarily more hook.

**Spares**: shoot them straight with plastic. Targeting is pure geometry: pin, arrow and foul-line board sit on one line
(chapter notes have the table). Adjacent pins are about 1.5-2 board moves apart.

## Detailed notes (read the one you need)

Memory folder `C:\Users\ryuza\.claude\projects\C--Users-ryuza-Documents-X-ING-Pro-Shop-Lab\memory\`:

| File | Covers | Read when |
|---|---|---|
| `book-physics.md` | weight, speed, energy, deflection, revs, rev rate, Appendix A procedure | sim speed/weight/revs, deflection math |
| `book-ball-motion.md` | revs vs energy, why balls hook, covers, friction, flare | ball motion, cover/surface, layout advice |
| `book-pocket-leaves.md` | pocket, strike % by board, every leave's cause and fix | pin deck, leave reader (`leaveRead`, `leaveMove`) |
| `book-adjustments.md` | the 8 tools, moves, rolling out vs carrying down, arsenal, lane play | adjustment advice, arsenal coverage |
| `book-spares.md` | the calculated spare system, its tables and math | spare advice |

Each file ends with a "Where the app disagrees" list: check it before changing that area, and update it when you fix a
gap. The list opens with a dated **Status** line (what's fixed and what's still open); trust that line over older items
below it. Line numbers in the notes are old, so find code by function or constant name (`releaseSpeed`, `SPIN_REV`,
`modelSpecs`, `leaveMove`...). To quote exact lines, re-extract the user's PDF with `pdftotext -layout` (path in `book-physics.md`).

Related: `pin-physics-sources`, `pin-sim-vs-book-leaves`, `physics-book-decisions` (Help "How it works"), and the
`sim-calibrate` skill for checking the sim against these numbers.
