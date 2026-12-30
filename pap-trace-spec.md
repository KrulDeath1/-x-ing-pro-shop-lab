# PAP from an oil ring photo — spec (2026-12-09)

Decided in a grilling session. Nothing built yet.

## Who and what
- For the pro shop operator at the counter, ball in hand. Bowlers may use it later.
- Free tier (PAP is already Free).
- One photo, straight down over the grip, ball filling the frame, first oil ring traced in wax pencil.

## Where
- New 📷 button next to the PAP fields (`papOver` / `papUp`).
- Opens the existing photo dialog (`papDlg`) in a second mode: "Oil ring photo → PAP". The release-photo mode (tilt & rotation) stays as is.
- Plain file picker (`accept="image/*"`), no forced camera, so library photos work too.
- Tips in the dialog, 3 lines: wipe ball, throw 2–3 shots, trace the first ring in wax pencil · shoot straight down over the grip, ball fills the frame · keep all three holes and the ring in the shot. No sample photo for now.

## Taps (v2, 2026-12-09 second grilling — replaces the list below)
- One tap anywhere on the ball: `findCircle` votes for the circle nearly every ray crosses (holes, ring line and clutter lose). "Mark the edge by hand" = 3 taps on the outline.
- Tap (or slide) inside each hole; on let-go the dot snaps to the dark hole's center.
- Slide a finger along the ring (a point every ~8 px); taps still work; Undo removes a whole slide.
- "Phone to ball" = Auto: `gapFromSpans` matches the hole spacing to the fit card's center-to-center spans; manual choice when there are none.
- ± now leaves out one of 6 stretches of the ring (single points understate it for a drawn ring).
- Not built: in-app camera with level (only if photos keep coming out crooked).

## v3 (2026-12-09, third grilling, after retest 2: 5 5/8×7/8, 5 1/2×3/4, 5 1/2×7/8 — all short over, low up)
- Holes snap to the **cut** (insert / thumb sleeve edge against the coverstock), not the dark inside, so side lighting can't pull the center. Falls back to the opening (no insert), then the tapped dot.
- Phone to ball, Auto, in this order: the lens (the photo's Exif 35 mm focal length, or this phone's calibration) → the fit card's cut sizes → its spans → 3 ft.
- When the distance didn't come from the spans, the message shows the photo's spans and cuts next to the fit card's; ⚠ = more than 1/16" apart. Never written into the fit card.
- In-app camera (oil ring mode): circle for the ball (60% of the short side), level from the phone's tilt sensor. Lens learned once: a photo at a tape-measured distance ("Calibrating?"), or from the fit card on a camera photo. Stored per device (localStorage xing.lensK).
- Not built: pinch-to-fit the photo to a circle (3 edge taps already do it).

## Taps (v1)
1. Ball center, 2. ball edge (gives the outline circle, as in release mode).
3–5. Thumb, middle, ring hole centers. The app derives the grip center and midline.
6+. 5–8 points along the ring.
- "Undo last tap" and drag any placed point to move it. "Redo clicks" stays.

## Math (reuse `R`, `ll`, `gcDist`, `dest`, `bearing`, `llToV`)
- Each tap → unit sphere along its sight line, using the "Phone to ball" distance (6 in … 4 ft, default 3 ft). Reject taps outside the outline.
  Added after the first real-ball test (2026-12-09, true PAP 5 3/4 × 1 up): at ~1 ft the far-camera math read 1/4–1/2" short on over; 3 ft zoomed was within 1/8".
- Loupe while a finger is down (6×, crosshair), like Plug colors.
- Grip frame: grip center = midpoint between thumb and the midpoint of the two finger holes; "up" = toward the fingers along the midline. No thumb hole: center = midpoint of the finger holes, up = along the drawn centerline (see drilled-ball-photo-spec.md).
- Ring fit: the plane through the ring points (normal = smallest eigenvector of their covariance) → pole n and offset c = n·p.
  Orient n so c ≤ 0 (the PAP is ≥ 90° from the track, as `estTilt` assumes: tilt = d/R − 90°).
  Tilt = asin(−c); ring diameter over the ball = 2R(90° − tilt).
- PAP over / up = n expressed in the grip frame, same convention as `ll(papOver, papUp)`. Check the left-hand sign while building.
- ± = largest shift of the PAP (inches) when any one ring tap is left out. Warn when the taps cover less than ~90° of the ring around the pole.
- Fixed 27 in ball circumference.

## Result
- Shown as a suggestion: "PAP ≈ 5 1/8 over, 3/8 up (± 3/16) · ring diameter 12 3/4". Button "Use this" fills `papOver`, `papUp`, `papDir` and `ringDiam`, so the existing ring + crossing check runs on it.
- Never overwrites without the button.
- No PAP measured yet: keep the default 5 1/4 over, 1/2 up, labelled "default, not measured". No guessed PAP from tilt/rotation (not possible without hand position).

## PAP history
- `papHistory` on the bowler record, like `fitHistory`: { date, over, up, plusMinus, source: 'photo' | 'typed' }.
- Added on "Use this", and on bowler save when the PAP differs from the last entry (source 'typed').
- Numbers only; the photo stays on the device.
- "PAP history (n)" fold under the PAP fields with a Load button, like Fit history.

## Testing
- Math: made-up rings (known pole + tilt, projected to taps with noise) must give the pole back within ¼ in.
- Real: 3 photos of a ball whose PAP was measured on a spinner; each trace within ¼ in.
