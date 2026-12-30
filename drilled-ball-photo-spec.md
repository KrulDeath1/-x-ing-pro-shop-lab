# Drilled ball photo → layout, spans, CG — spec (2026-12-12)

Decided in a grilling session; built 2026-12-12 (not committed yet). Builds on `pap-trace-spec.md` (same dialog, lens, loupe, sphere math).

## Who and what
- For the pro shop, mainly a ball drilled elsewhere whose layout we want on file (fills the arsenal ghost lines). Also checks our own drilling.
- Free tier.
- Needs the bowler's PAP already on file. No PAP → "Measure PAP first" with a link to the oil-ring mode.
- The ball is picked from the ball list first, so the app knows symmetric vs asymmetric.
- Not now: ring + layout from one photo.

## Where
- Third mode in the photo dialog (`papDlg`): "Drilled ball → layout". Opened from a 📷 on each arsenal ball and in the Drill view.
- Span-only mode "Drilled ball → spans" from a 📷 on the fit card (taps: ball edge + 3 holes only). The layout mode shows spans too.
- Same camera, lens (Exif / `xing.lensK` calibration), loupe as the oil-ring mode.

## Photo
- One shot aimed between the grip and the pin, all 3 holes and the pin in frame (the sphere math does not need the grip centered).
- Pin not in the photo: tape two lengths (pin → grip center, pin → thumb center) and tap which side of the midline the pin is on.

## Taps (checklist on screen shows what's next)
1. Ball edge (one tap, `findCircle`; "Mark the edge by hand" as now).
2. Three holes — **drop-and-drag circle** (see below).
3. Pin.
4. PSA / mass-bias marker (asymmetric balls).
5. CG — symmetric balls always; asymmetric too when visible. CG inside a hole → tap that hole. Not visible → skip.
- Pin, PSA, CG: tap to place, drag to fine-tune, loupe on. Undo + drag as in ring mode.

## Hole circles (all modes, oil-ring mode included — replaces snap-only)
- A tap drops a circle at the snap's first guess (cut), or at the tap if the snap finds nothing.
- Starts at the fit card's cut size for that hole, scaled by phone distance; 1" with no fit card.
- Drag inside to move, drag the edge to resize; loupe (6×, crosshair) while dragging.

## Output
- **Layout:** drilling angle, pin-to-PAP, VAL angle; PSA-to-PAP on asymmetric balls. Each with ±. "Use this" saves on that arsenal ball as "from photo". Other systems (VLS, pin buffer) via the Drill view's existing conversions.
- **CG:** distance and direction from the grip center (e.g. "CG ¾" toward thumb, ¼" right") → leftover static weights (side, thumb, finger); feeds the pending static-weights work.
- **Spans:** thumb–middle and thumb–ring center spans + bridge, cut sizes shown as a check. Written **only as a note in the fit specs panel marked "estimate from photo"** — never into the fit card fields; the user enters real numbers later. Span mode needs the lens known (fit card can't set the scale when it is what's being measured).

## Math
- Reuse the ring mode's tap → unit sphere, grip frame (grip center, midline, "up" toward fingers), `ll`, `gcDist`, `bearing`.
- PAP from the bowler file in grip frame; pin/PSA/CG from taps in grip frame.
- Pin-to-PAP = great-circle distance; drilling angle and VAL angle from bearings at the PAP, same conventions the Drill view uses to place the pin (inverse of that). Check the left-hand sign.
- Spans = great-circle distance between hole centers (inches via ball radius).
- ±: move each tap by ~1/16" and phone distance by ±10%; report the spread.

## Accept test
- 3 balls with known layouts (drill sheet), 3 photos each: pin-to-PAP within ¼", drilling angle within 5°, VAL angle within 5°. One right-handed and one left-handed ball.

## As built (2026-12-12)
- Code: `photoGripLL`, `layoutFromMarks`, `pinFromTape` next to `ringFit`; modes `layout` / `span` in `papOpen` / `papSay` (`layoutSay`, `spanSay`); tests in `js/layout-photo.test.mjs` (round trip through `placeAll`, tape pin, left-hand mirror).
- Buttons: 📷 on each editable arsenal row, "Layout from a drilled ball photo" in Layout A, "Spans from a ball photo" on the fit card.
- Differs from the plan:
  - CG shows distance and direction from the grip center only; **no ounces**. Turning it into static weights needs the ball's factory top weight, which the app doesn't have.
  - Symmetric balls: the drilling angle is read to the CG (no PSA); without a CG tap the current drilling angle stays. Asked for by the user 2026-12-12 (Josh, Intel Tour).
  - "Use this layout" on an arsenal ball works like "Update this ball": the pattern and predicted breakpoint on that row are refreshed from the current setup too.
  - Holes are no longer circles (changed 2026-12-12 at the user's request): one line per hole, parallel to the grip midline (thumb line points at the ball's middle, finger lines copy it); the user drags both ends onto the cut. No snapping. Middle = center, half length = radius. Hand-marked edge points stay draggable. Numbers in the result show in the --num color.
  - **Holes changed again 2026-12-30 (user's call, all photo modes):** tapping a hole zooms in on it; the ring stays in the middle of the screen, shaped as a hole looks at that spot (`holeRing`), and the photo slides under it; Next / Cancel; tap a dot to reopen. Sizes are measured only in Spans mode (pinch, wheel, + / −); the oil ring and layout modes store centers only, so they no longer show cut sizes, cut-to-cut spans or "save spans", and the phone distance no longer comes from cut sizes. This replaces the circles and lines above.
  - **Outline confirmed first:** the yellow circle must be OK'd ("Looks right"), then it is locked and the photo crops to the ball. "Fix the edge" unlocks it and keeps the marks. A mark off the circle is named. `findCircle` tries 3000 circles and skips ones too small to be the ball: right on 139 of 160 synthetic photos, was 91.
  - **One step at a time (2026-12-30, user's call, all four photo windows):** `papSteps()` lists the steps, `papDone(step)` says when Next turns on, `papSay()` holds each step's one instruction and the answer. Marks are kept by name in `pap.m`, so Back, Clear this step and a late edge fix leave the other marks alone. "Fix the ball edge" and "Change distance" are detours that come straight back (`pap.ret`), stopping at any mark the new edge leaves outside the ball. The phone distance is a step only when the app can't work it out. CG has Skip. "Can't see the pin?" swaps the pin tap for the two tape lengths. This replaces "Looks right", "Fix the edge", Undo, Redo clicks and Cancel above; the math is unchanged.
  - **No thumb hole (2026-12-30, user's call):** decided by the bowler's Style (Two-handed) or the fit card's Grip, never asked in the photo window. The Thumb step goes away; PAP and Layout get a Centerline step (a tap on a line drawn square to the finger holes, about 3 1/2" below them) with Skip. `gripFrame()` holds the axes for both grips. Simulated 95% error, taps within 1/16": PAP up/down ±0.31" from the finger holes alone (±0.70" with holes 1/8" off level), ±0.11" with the line. The fit card can't give the phone distance, the tape pin is hidden (it measures from the thumb), and Spans shows only the bridge and finger cuts.
- Checked on a synthetic photo (50° × 4 1/2" × 40°, PAP 5 1/2" × 1"): read back 50° × 4 1/2" × 41°, PSA-to-PAP and CG right. Not yet checked on a real ball (the accept test above).
