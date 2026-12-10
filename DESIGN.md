---
name: X-ING Pro Shop Lab
description: A drilling layout app for bowlers and pro shops, with the reasons behind every layout.
colors:
  lane-white: "#eef0f3"
  bench-grey: "#e2e5ea"
  pin-black: "#0b0c0e"
  slate-muted: "#4b515c"
  cobalt: "#1f2de6"
  cobalt-ink: "#ffffff"
  night-bg: "#0b0c0e"
  night-surface: "#17181a"
  night-ink: "#eef0f3"
  night-muted: "#8e8f92"
  window-slate: "#1b2028"
  window-ink: "#eceef0"
  sky-ground: "#c6d3df"
  sky-surface: "#d6e0e9"
  sky-ink: "#25303a"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "clamp(38px, 3.24vw + 25.4px, 72px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "clamp(30px, 1.72vw + 23.3px, 48px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "16px"
    fontWeight: 500
rounded:
  sm: "8px"
  md: "12px"
  lg: "20px"
  pill: "999px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 24px"
  button-secondary:
    backgroundColor: "{colors.bench-grey}"
    textColor: "{colors.pin-black}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 24px"
  pill:
    backgroundColor: "{colors.bench-grey}"
    textColor: "{colors.pin-black}"
    rounded: "{rounded.pill}"
    height: "32px"
    padding: "0 12px"
  card:
    backgroundColor: "{colors.bench-grey}"
    textColor: "{colors.pin-black}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-plan-featured:
    backgroundColor: "{colors.bench-grey}"
    textColor: "{colors.pin-black}"
    rounded: "{rounded.lg}"
    padding: "24px"
  app-window:
    backgroundColor: "{colors.window-slate}"
    textColor: "{colors.window-ink}"
    rounded: "{rounded.lg}"
  drill-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.pin-black}"
    rounded: "{rounded.md}"
    padding: "16px"
---

# Design System: X-ING Pro Shop Lab

This file holds two systems on purpose. Everything down to **Do's and Don'ts** (and the tokens above) is the **website**: the front page and the public `/help/` pages. The last part, **The App**, is the drilling tool at `/app/` (`x-ing-pro-shop-lab.html`), which keeps its own warm system. A change to one does not change the other.

## Overview

**Creative North Star: "The Lit Lane"**

The page is a lane under bright, even light: a cool off-white ground, near-black ink, and a single cobalt mark that works like the bench lamp over a drill press. The light shows you exactly where to look. Everything else stays quiet and exact, so the numbers (PAP, speed, revs, pin-to-PAP, VAL angle) and the app's own screens carry the page.

Density is comfortable, not airy. Sections pair a short heading with real proof: a captured app screen, a printed drill sheet, a worked example, a ruled comparison. Depth comes from tone (ground, bench grey, white paper, one dark app window) rather than from shadows. The hero's dark window, the drilled ball over a lane seen from above, is the one heavy object on the page and the reason the rest can stay light.

The tone is a driller's: exact terms a pro shop trusts, plain words a bowler can follow. No decoration that doesn't explain something.

**Key Characteristics:**
- Cool off-white ground (#eef0f3) with one cobalt accent (#1f2de6), used sparingly.
- Host Grotesk throughout, medium weight with tight tracking for headings; JetBrains Mono for numbers and specs.
- Soft corners (12–20px) on panels and cards; pill buttons and chips.
- Flat at rest; hairline lines (ink at 11% / 20%) do the structuring.
- Real app screens and printed sheets as the imagery, never stock or illustration.

## Colors

A cool, nearly colourless lane palette with one saturated blue that means "act here" or "this is yours".

### Primary
- **Bench-Lamp Cobalt** (#1f2de6): primary buttons, links, focus, the featured Pro plan's outline and column tint, tick marks, numbered steps, and the "yours" row in the chart-vs-yours comparison. It is also the oil colour in the lane graphic. White text on it (cobalt-ink).

### Neutral
- **Lane White** (#eef0f3): the page ground and the browser theme colour.
- **Bench Grey** (#e2e5ea): cards, panels and the alternating section surface.
- **Pin Black** (#0b0c0e): all read text and headings. Body copy stays in ink, not grey.
- **Slate Muted** (#4b515c): captions, notes, small labels, and secondary table text only.
- **Hairlines**: ink at 11% (`--line`) for rows and card borders, ink at 20% (`--line-strong`) for emphasis. These are mixes, not new colours.
- **Night** (#0b0c0e / #17181a / #eef0f3 / #8e8f92): the inverted section and footer, with the light ink as its action colour.
- **Window Slate** (#1b2028, text #eceef0): the app window frame in the hero, matching the app's own dark ball view.
- **Sky Ground** (#c6d3df / #d6e0e9, ink #25303a): the lit ground behind the hero window.
- **Paper** (#ffffff): printed sheets and app captures, shown as paper on the section.

### Named Rules
**The One Lamp Rule.** Cobalt is the only saturated colour on the page. It marks action, selection or "yours", never decoration, and covers a small share of any screen.

**The Ink Floor Rule.** Text people read is 16px or more in Pin Black. Slate Muted is for captions and labels, never for paragraphs.

## Typography

**Display Font:** Host Grotesk (with system-ui, sans-serif)
**Body Font:** Host Grotesk (with system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Menlo, Consolas)

**Character:** One grotesk at two voices: medium weight, tightly tracked (−0.035em, −0.04em at the largest sizes) for headings; regular for reading. Mono marks the numbers a driller would write on a sheet.

### Hierarchy
- **Display** (500, clamp 38–72px, 1.04): the hero heading and the closing word only.
- **Headline** (500, clamp 30–48px, 1.1): section headings.
- **Title** (500, 18px, 20px from 1024px, 1.3, −0.01em): card and plan titles, in the text face.
- **Lead** (400, 18px, 20px from 1024px, 1.5, max 60ch): the sentence under a section heading, in ink.
- **Body** (400, 16px, 1.55, max about 52–78ch): read text.
- **Small** (400, 14px, 1.5): captions, notes and table cells, in Slate Muted.
- **Label** (500, 13px, 1.4, +0.01em): chips, group rows, table sub-labels.
- **Mono** (500): values such as speeds, rev rates and distances inside running text and tables.

### Named Rules
**The No Lone Word Rule.** Read text uses `text-wrap: pretty`; headings break by sense, not by width.

## Layout

A 1280px container with an 80px gutter on desktop (48px from 640px, 24px on a phone) and a 24px column gap (12px on a phone). Spacing runs on a 4px base scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. One heading-to-content gap of 48px (32px on a phone).

Sections are at least one screen tall and grow with their content. Surfaces alternate (Lane White, Bench Grey) as pairs, with one inverted Night section. The hero is centred: heading, lead, the two audiences as chips, then the 600px app window over the lane ground. On phones sections pad 96px top and 48px bottom, side-by-side items stack, and wide tables shrink their plan columns to 72px and drop sub-labels.

## Elevation & Depth

Flat by default. Depth comes from tone: ground, bench-grey cards, white paper, and the one dark window. Shadows appear only where a real object sits on the page (a printed sheet, an app capture, the hero window), and always as a hairline ring plus one long, soft drop.

### Shadow Vocabulary
- **Paper** (`box-shadow: 0 0 0 1px rgb(11 12 14 / 6%), 0 24px 48px -24px rgb(11 12 14 / 28%)`): printed sheets and document captures.
- **Capture** (`box-shadow: 0 1px 2px rgb(11 12 14 / 6%), 0 24px 48px -24px rgb(11 12 14 / 22%)`): app screens in the worked example.
- **Window** (`box-shadow: 0 0 0 1px rgb(255 255 255 / .08), 0 30px 60px -30px rgb(11 12 14 / .55)`): the hero's dark app window only.

### Named Rules
**The Real Object Rule.** Only things that exist off the page (paper, a screen, a window) cast a shadow. Cards and panels never do.

## Shapes

Soft, consistent corners: 8px small, 12px for panels and paper, 20px for cards and windows. Buttons and chips are full pills. Circles mark small counters (numbered steps, ticks). Lines are 1px hairlines; the only heavier line is the 3px cobalt top rule on the featured plan's column.

## Components

### Buttons
- **Shape:** full pill (999px), 44px tall (36px small), 24px side padding.
- **Primary:** cobalt with white label, a small chevron after the label that slides 3px on hover; hover darkens toward ink.
- **Secondary:** tonal (ink at 8% on the ground), no border; on a phone in a button row it becomes an underlined text link.
- **Active:** presses down 1px and scales to 98.5%. Transitions run 180ms on `cubic-bezier(.2, .8, .2, 1)`.

### Chips
- **Style:** pill, 32px tall (36px in the hero, 44px on touch), bench-grey with a hairline border, 13px label.

### Cards / Containers
- **Corner Style:** 20px.
- **Background:** Bench Grey on Lane White (and the reverse on bench sections).
- **Shadow Strategy:** none (see The Real Object Rule).
- **Border:** 1px hairline.
- **Internal Padding:** 24px (16px on a phone). An "open" card drops its box so a panel of app UI sits directly on the section.
- **Featured plan:** cobalt border plus a 1px cobalt inner ring.

### Comparison table
A bench-grey box with 20px corners holding a fixed table: hairline rows, muted group rows, cobalt tick circles for "yes", faint crosses for "no", and the Pro column tinted cobalt at 6% with a 3px cobalt top rule. Folded under the plan cards behind a disclosure.

### Navigation
Card-style nav bar, 72px tall (56px on a phone), with the primary button at 44px; on a phone it opens to a full-width menu with a 48px button.

### App window (signature)
A dark slate window (#1b2028) with a 40px title bar, three grey dots and a 13px caption, holding the app's own ball view. It sits over a top-down lane drawing (boards, gutters, arrows, range dots, cobalt oil fading at 38 ft). It is the hero's proof and is sized so its labels (Pin, PAP, PSA, VAL) stay readable.

### Drill sheet (signature)
A white paper card with 12px corners and the Paper shadow, showing the printed sheet whole with a one-line centred caption beneath.

## Do's and Don'ts

### Do:
- **Do** use Bench-Lamp Cobalt (#1f2de6) only for action, selection and "yours".
- **Do** show the real app and real printed sheets as the page's imagery, cropped so each ends on whole content.
- **Do** keep read text at 16px or more in Pin Black, with `text-wrap: pretty`.
- **Do** put numbers a driller would write down in JetBrains Mono.
- **Do** structure with 1px hairlines and tonal surfaces before reaching for shadows.

### Don't:
- **Don't** add a second saturated colour or a gradient accent.
- **Don't** put shadows on cards or panels; only paper, captures and the hero window cast one.
- **Don't** set paragraphs in Slate Muted.
- **Don't** use stock photos or illustration where an app screen or sheet can show the real thing.

# The App

The drilling tool at `/app/`. Its tokens live in `:root` at the top of `x-ing-pro-shop-lab.html` (light, and a dark set used by `prefers-color-scheme` and `data-theme="dark"`); `js/cloud.js` adds the account and plan styles. Recorded 2026-12-10 from the code as shipped. This is the app's own system, kept on purpose; it is not meant to match the website.

## Overview

**Creative North Star: "The Bench"**

The website is the lane under bright light; the app is the bench in the pro shop: warm cream ground, white cards like sheets laid on the bench, near-black ink, and one burnt-orange mark for the thing to do next. It is used standing up, at the counter or at the lanes on a phone, so it is dense and direct: inputs on one side, the answer on the other.

The answer is the hero of every screen. The layout figures (55° · 5" · 45°), the pin and PSA positions, the lane numbers and the score are set in a condensed shop face, the way a drill sheet or a spec card is lettered, and coloured so the eye finds them first. Everything around them stays plain.

**Key Characteristics:**
- Warm cream ground (#f4f2ee) with white cards; one burnt-orange accent (#b4441b).
- Two faces: the platform UI font for everything read, Barlow Condensed for figures and the wordmark.
- Small, tight type (14px body, 12px labels) for a dense working screen.
- 8px corners on controls, 12px on cards; flat with a faint shadow in light mode, none in dark.
- Three views of real work (Drill, Lane, Bowler file), plus Shop and Help, from a left sidebar that becomes a bottom tab bar on a phone.

## App colors

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | #f4f2ee | #15171a | page ground |
| `--panel` | #ffffff | #1d2024 | cards, sidebar, dialogs |
| `--panel-2` | #f8f7f4 | #23272c | inputs, sub-panels |
| `--ink` | #1d1b19 | #ece8e1 | all read text, the on state of a switch |
| `--ink-2` | #5f5a53 | #a39e96 | labels, hints, captions |
| `--line` | #e2ded6 | #33373d | card and input borders, rules |
| `--chip` | #efe9df | #2b3036 | chips, hover fills, plan badges |
| `--accent` | #b4441b | #e0703f | the primary button, focus rings, the active view's tint (18% over chip), counters |
| `--accent-ink` | #ffffff | #1a1a1a | text on the accent |
| `--num` | #0e6b73 | #4fc3c9 | result figures: the layout, pin/PSA, strike chance, game totals |
| `--line-num` | #a8670a | #e6a948 | lane line numbers (laydown, breakpoint, exit board) |
| `--a` / `--b` | #2f6fdb / #c2378f | #6b9cf0 / #e070b6 | Layout A and Layout B: their tags and lines, never anything else |
| `--good` | #1f8a4c | #5cc98a | a good outcome: a close plug color match, a job that is ready |
| `--warn-bg` / `--warn-ink` | #fff4dc / #7a4b00 | #3a2f17 / #f2c879 | notes for the driller, estimates to check |
| `--stage` | #20262e | #101317 | the 3D and lane canvases (a radial from #39424e) |

### Named rules
**The One Orange Rule.** Burnt orange marks the one main action on a screen (Recommend layout, Save, Get recipes), focus, and where you are. Plan badges ("Pro", "Shop") are chip-coloured and sentence case, never orange: "you can't have this" must not look like "do this".

**The Coloured Number Rule.** A number the user came for is teal (`--num`) in Barlow Condensed with tabular figures; a lane line number is gold (`--line-num`). Labels around them stay ink or ink-2. Colour is never the only signal: each figure has its plain label under or beside it.

**The A/B Rule.** Blue and magenta mean Layout A and Layout B and nothing else, in the tags, the ball view and the lane lines.

## App typography

**Reading face:** `--font-ui`, the platform UI font (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`).
**Shop face:** `--font-shop`, Barlow Condensed 600/700 (fallbacks Roboto Condensed, Arial Narrow), loaded from Google Fonts.

| Token | Size | Use |
| --- | --- | --- |
| `--fs-figure` | 40px, Barlow 700 | the layout itself (drilling angle, pin to PAP, VAL angle) |
| `--fs-mark` | 22px, Barlow 600/700 | pin and PSA positions, stat heads, plug recipes |
| `--fs-title` | 17px, UI 700, sentence case | card titles (`.card h2`); asides in the title drop to 12px ink-2 |
| `--fs-body` | 14px, line-height 1.5 | reading text, inputs, data lists |
| `--fs-meta` | 12px | field labels, hints, legends, chips, sidebar labels |

The wordmark "X-ING Pro Shop Lab" is Barlow 700 22px. Card titles were tracked condensed capitals until 2026-12-10; they are now the UI face in sentence case, so Barlow belongs to the numbers.

## App layout

- **Wide (over 1120px):** a 210px sidebar on the left (wordmark, Recommend layout, Print drill sheet, account, the views, then Simple/Advanced and Compare at the bottom). On Drill and Lane the Bowler and Ball inputs fold into the one-line "Bowler & ball … Edit" summary and the view's cards take the full width (Edit opens the inputs as a sticky left column); Bowler file always shows the full form beside its cards. The Layout card puts the result first and folds its inputs under "Change layout".
- **Tablet (601–1120px):** the sidebar becomes an 88px icon rail, each label small under its icon.
- **Phone (600px and under):** a top bar (wordmark, Recommend, ⋯ menu) and the views as a bottom tab bar. The inputs fold into one "Bowler & ball" summary line at the top; Lane splits into Motion, Shots and Spares tabs.
- **Views:** Drill (layout and why), Lane (ball motion, shots and games, spares), Bowler file (inputs, fit, arsenal), Shop (Shop accounts: work board, customers, plug colors, due for service, price list, weekly summary; one tool at a time, full width), Help.
- Spacing is mostly 8–16px between controls and 14px card padding: dense, for a working screen.

## App elevation and shape

- **Cards** (`.card`): white panel, 1px `--line` border, 12px corners, 14px padding, `--shadow` (a hairline plus a faint 20px drop) in light mode, no shadow in dark.
- **Pop-ups** (the tour card, the ball search list): `--shadow-pop` (0 4px 12px, stronger in dark).
- **Dialogs:** panel background, 12px corners, a 55% black backdrop for modal ones; Shop tools open as full-width pages instead.
- **Controls:** 8px corners (inputs 7px); chips, badges and counters are full pills; the canvases ("stages") 10px.

## App components

- **Buttons** (`.btn`): white with a hairline border, 8px corners, 32px tall (28px small), 40px (36px small) on touch screens. **Primary** (`.btn.primary`) is the accent with white 600 text. Hover darkens the border to ink-2.
- **Segmented switch** (`.seg`): bordered group; the chosen option is filled ink with panel-coloured text (Simple/Advanced, Board/Calendar, Motion/Shots/Spares).
- **Inputs and selects:** `--panel-2` fill, hairline border, 7px corners, full width of their grid cell; label above in 12px ink-2.
- **Focus:** a 2px accent outline, 2px offset, on every control.
- **Locked features:** the control greys to 60% and gets a chip-coloured "Pro" or "Shop" pill after it; tapping it shows the plans.
- **Result figures** (`.ds-figs`, `.ds-marks`): Barlow, teal, tabular, each with a small plain label under it.
- **Notes for the driller** (`.warns`): warm warn panels, 8px corners, one line each.
- **Stages:** the dark 3D ball view and lane canvases, with a small pill label top-left.
- **Help "?" link** (`.help-q`): a 24px ring in ink-2 at the right end of a card title (40px touch area), on sections that have a Help article only.
- **Tour card** (`#tour`): a non-modal white card, bottom-left on desktop, above the tab bar on a phone, with "n of 6" and Back / End tour / Next.
- **Print sheets** (`#sheet`): black on white for paper, outside the screen tokens.

## App do's and don'ts

### Do:
- **Do** read every colour and font from the `:root` tokens; add a token before adding a colour.
- **Do** keep the accent for the one main action, focus and the active view.
- **Do** set numbers the user came for in Barlow Condensed, teal, tabular, with a plain label.
- **Do** check every screen at 1280, 390 and in dark mode.

### Don't:
- **Don't** use the website's cobalt or Host Grotesk in the app, or the app's orange on the website.
- **Don't** make plan badges orange or tracked capitals.
- **Don't** use blue or magenta for anything but Layout A and B.
- **Don't** use emoji as icons; the sidebar's inline line icons are the icon style.

### Open, not decided (from the 2026-12-10 Hallmark audit)
- Reading size: the app's 14px body and 12px grey labels are below the website's Ink Floor Rule. Raising them touches every view.
