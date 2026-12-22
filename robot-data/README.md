Robot shots from Radical (Easy Street, Kegel 39 ft, 22.4 mL). Release for every style: PAP 4.5 over 0.5 up, axis rotation 30, tilt 4.5.
Radical's terms: boardsCrossed = total hook, laydown to pins. hookPower = boards crossed from the end of the oil to the pins.
entry = angle into the pocket. impact = angle after deflecting off the headpin (impact > entry means continuation).
exit = board the ball leaves the pin deck. The headpin contact board is not given; the robot moves to hit the pocket.
Known gap: max bias 70x3.5x20 keanu Jimmy row has only 4 of 5 numbers, likely shifted one column left.
entry.html = fill-in table that saves in the browser.
Speed is the robot's launch speed, revs are at release, and axis rotation is 60 (Radical, 2026-12-08; the first sheet said 30).

## USBC Ball Motion Study (Phase I and II final report, 2008): robot "Harry"
Check: `usbc-harry.browser.js` (sandboxed app tab): `const H = await import('/robot-data/usbc-harry.browser.js'); await H.setup(); H.report()`.
Release: 17 mph, 275 rpm, 55 deg rotation, 13 deg tilt, PAP 5 over x 3/8 up. Layout: pin to PAP 3 3/8, pin 1 1/4 from the VAL,
pin-to-CG 2-3, weight hole on the PAP (the app can't drill one). Surface 1000 Abralon. Lane: AMF HPL, flat 2L-2R, 30 units at 8 ft,
8 at 32 ft, 5 at 47 ft, buffed to 49 ft (app: 1 uL per board-foot ~ 4.8 units). C.A.T.S. sensors from 11 ft.
Ranges over every Phase II ball (Figure 7): intended path at 49 ft 5.83-14.03 in, speed lost by 49 ft 1.31-2.53 mph, angle change
by 49 ft 2.06-4.89 deg, breakpoint (apex) 28.8-39.83 ft, average path at 60 ft 13.98-24.58 in. "Path" = inches left of the skid line extended.
Sample paths (Figure 1, inches from the right gutter vs ft): ball A skid -0.095x+14.237, hook 0.0104x^2-0.4703x+17.886 (17-43 ft),
backend 0.7474x-16.015; ball B skid -0.158x+14.824, hook 0.0116x^2-0.6811x+20.381 (21-53 ft), backend 0.7798x-23.701.
Ra by grit (Figure 11, 18 balls): 180 ~60-95, 360 ~25-55, 500 avg 26 (sd 8; spec max 50), 1000 ~18, 2000 ~10, 4000 ~4-5, polish ~4-6.
Axis migration paper (Siefers, USBC): the RG about the spin axis stays equal to the RG about the PAP (to 0.01) all the way down the lane.
