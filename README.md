# X-ING Pro Shop Lab

**Drill smarter. See the shot before you throw it.**

X-ING Pro Shop Lab is a bowling pro shop workbench that runs in your browser. Enter a bowler's PAP, speed, rev rate, tilt and rotation. It picks and explains a drilling layout, shows how the ball will move down the lane in 3D, and then learns from real shots so its predictions match the bowler's actual lane.

It's built for two kinds of people:
- **Pro shop operators** who manage a whole wall of customers.
- **Serious bowlers** who want to understand their own arsenal.

## What it does

- **Layout recommendations.** Get a layout for a specific bowler and lane condition, in Dual Angle, VLS / Pin Buffer, pin-up/pin-down or label terms, with the reasoning behind it.
- **Bowler read.** See at a glance whether a bowler is rev-dominant or speed-dominant, and what that means for layout energy and shape.
- **Ball motion simulation.** A rigid-body model of the ball shows skid, hook and roll on a tunable oil pattern in 3D, so you can see the change before you drill it.
- **A/B compare.** Put two layouts or balls side by side on the same lane and the same bowler.
- **Fit specs.** Record the thumb and finger hole sizes, the span (actual and cut to cut) and the pitches. The app works out center-to-center span and finger spacing, and sends them straight to the layout.
- **Arsenal manager.** Keep every drill record for every bowler. A coverage chart shows gaps and overlaps across the bag.
- **Line finder.** Auto line finds the line with the best strike chance on the current lane and allows for a board of miss either way at the arrows. Strike chance depends on entry angle and board at the pocket.
- **Log & stats with lane calibration.** Log real shots: the leave, the target, the breakpoint and the pin hit. Each shot moves the model lane toward what really happened. Bad releases are logged without changing the lane, and every shot comes with a "move" tip.
- **Games and spares.** Game mode in Shots & games: a 10-frame score sheet from the pins left and spares made or missed. Pro adds leave details, coach tips per ball, after each game and when a leave keeps coming back, a spare system (where to stand and aim), and stats: spare % by leave and best ball per pattern.
- **Ball care.** Games since service and a due interval per ball. Shops get a due-for-service list with a prefilled service job and a "your ball is due" message.
- **Fit history.** "Save as new fit" with a reason keeps each fit and shows what changed.
- **Next ball and event prep.** Suggests the next ball from the brands the bowler buys, to fill the biggest gap in the bag (shops can flag balls they stock). Event prep picks the bag, the start ball and when to switch as the lanes break down.
- **Release tracker numbers.** Tilt and rotation can come from a guess, a PAP photo or a release tracker; tracker shots tune the lane at that shot's real speed, revs, tilt and rotation.
- **Print drill sheets.** Clean, printable spec sheets for the drill press.
- **Simple and Driller modes.** Plain-language guidance for bowlers, full controls for the person at the drill press.

## Accounts and plans

Sign up as a **bowler** or as a **pro shop**. Your bowlers, balls, log & stats and lane calibration are saved to your account and work across devices. Everything is also kept on the device, so it works without a connection and uploads when you're back online.

| Plan | For | Includes |
|------|-----|----------|
| **Free** | Everyone | Unlimited bowlers and balls, layout recommendations, a game score sheet, PAP, ball motion, the 3D drilled ball, the top-down lane, arsenal list, import |
| **Pro** | Bowlers | Everything in Free, plus Auto line (best strike line) and strike chance, the 3D lane, Compare A/B, arsenal coverage chart, printing drill and spec sheets, export, Log & stats with lane calibration, game coach tips and stats, ball care, fit history, next-ball suggestions, event prep |
| **Shop** | Pro shops | Everything in Pro, plus Driller mode, the customer list, the work board with a due-for-service list, flagging stocked balls, and plug color matching (shop branding on prints is planned) |

You need an account to use the app, even on Free. Signed-out visitors see the app greyed out with a "Sign in or create a free account" banner, and new accounts must confirm their email before they can sign in. Locked features stay visible, greyed out with a Pro or Shop badge, and clicking one shows the plans. Most gates run in the browser only, so they aren't a security boundary. The customer list is the exception: its contact details live in the Supabase table `customers`, and the database lets only a paid Shop account read or write them.

## Tech

- The app is one static HTML page. The physics runs in the browser, and the 3D view uses three.js.
- Accounts and storage use Supabase: Postgres with row-level security, so each user can only see their own data. The schema is in [`supabase/migrations`](supabase/migrations).
- Run it locally with `node .claude/serve.js`, then open http://localhost:5317.
