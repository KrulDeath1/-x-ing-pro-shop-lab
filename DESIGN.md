---
name: X-ING Pro Shop Lab
description: A drilling layout app for bowlers and pro shops, with the reasons behind every layout.
colors:
  midnight: "#02071d"
  midnight-2: "#071129"
  midnight-3: "#0f1c37"
  ink: "#e7f0f9"
  ink-2: "#bddcf7"
  muted: "#98a9c1"
  rule: "#1c2a48"
  rule-2: "#364868"
  azure: "#6bcbf7"
  azure-ink: "#040c22"
  focus: "#6bdaff"
  lane-wood: "#dcb688"
  lane-oil: "#85d2e5"
  pin-white: "#f3f5f8"
  pin-neck: "#d33a3c"
  ball: "#104a97"
  ball-2: "#021643"
typography:
  display:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw + 1rem, 6.75rem)"
    fontWeight: 300
    fontStretch: "125%"
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw + 1rem, 5.25rem)"
    fontWeight: 300
    fontStretch: "125%"
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 0.6vw + 1rem, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0"
  round: "50%"
spacing:
  3xs: "2px"
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
  4xl: "144px"
components:
  button-primary:
    backgroundColor: "{colors.azure}"
    textColor: "{colors.azure-ink}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 24px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 24px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    height: "44px"
    padding: "0 4px"
  chip-selected:
    backgroundColor: "{colors.azure}"
    textColor: "{colors.azure-ink}"
    rounded: "{rounded.none}"
    height: "44px"
  ball-card:
    backgroundColor: "{colors.midnight-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px"
  pin-button:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.muted}"
    rounded: "{rounded.round}"
    height: "64px"
  pin-button-standing:
    backgroundColor: "{colors.pin-white}"
    textColor: "{colors.azure-ink}"
    rounded: "{rounded.round}"
    height: "64px"
---

# Design System: X-ING Pro Shop Lab (the website)

This is the system for the public front page, built in `landing/v2/` (tokens in `landing/v2/tokens.css`, lane materials and components in `landing/v2/site.css`). It replaced the earlier light "Lit Lane" cobalt system on 2026-12-11. The drilling tool at `/app/` keeps its own warm system and is not covered here.

## Overview

**Creative North Star: "The Lane at Night"**

The page is a bowling centre after hours: a deep midnight-blue ground to every edge, cool white ink, one azure signal colour, and the lane itself lit in its real materials (maple, oil, white pins). The app's own drilled ball and the app's own path down the lane are the page's proof. Nothing on it is invented: every board, angle and distance comes from the app for one sample bowler.

Headings are big, light and wide. Body text is plain. Corners are square. Structure comes from hairline rules and three steps of midnight, never from shadows on cards.

The page moves with the scroll: headings and captures fly in from depth and keep going past, the layout card pins while it builds, and one ball travels from the lane's pocket through the page. With reduced motion everything is still and complete.

**Key Characteristics:**
- Midnight ground (#02071d) with two lifted surfaces and one azure accent (#6bcbf7).
- Mona Sans throughout: display at weight 300 and 125% width, body at 400 and normal width.
- Square corners everywhere except things that are round in life: pins and balls.
- Hairline rules (#1c2a48, #364868) do the structuring.
- Real app material only: the 3D ball scene, the traced lane path, the leave reads and the app's captures.

## Colors

### Primary
- **Azure** (#6bcbf7): primary buttons, the selected chip, the wordmark's "X-ING", the leave label, the current mark on the edge lane. Text on it is Azure Ink (#040c22). Hover lifts it to Focus (#6bdaff), which is also the focus ring.

### Neutral
- **Midnight** (#02071d): the page ground and the browser theme colour.
- **Midnight 2** (#071129): raised surfaces: the ball card, the pin deck, tooltips.
- **Midnight 3** (#0f1c37): hover on chips.
- **Ink** (#e7f0f9): headings and read text.
- **Ink 2** (#bddcf7): leads, nav links, secondary read text.
- **Muted** (#98a9c1): captions, table row heads, labels.
- **Rule** (#1c2a48) and **Rule 2** (#364868): hairlines for sections, rows and outlines.

### The lane's materials
Used only inside the lane drawing, the edge lane, the pins and the travelling ball: **Lane Wood** (#dcb688, with a darker board line), **Lane Oil** (#85d2e5, fading down the pattern), **Pin White** (#f3f5f8) with the **Pin Neck** red stripe (#d33a3c), and the **Ball** gradient (#104a97 to #021643).

### Named Rules
**The One Signal Rule.** Azure is the only colour outside the lane's own materials. It marks action and selection, never decoration.

**The Real Materials Rule.** Wood, oil, pin and ball colours appear only on things that are those objects.

## Typography

**Font:** Mona Sans (variable: weight and width), with ui-sans-serif and system-ui.

**Character:** one family at two voices. Display and headings are light (300) and wide (125%), tracked slightly tight. Reading text is 400 at normal width. No mono, no tracked capitals, no eyebrows.

### Hierarchy
- **Display** (300, 125% wide, clamp 2.75–6.75rem): the hero heading only, at most 15ch wide.
- **Headline** (300, 125% wide, clamp 2.25–5.25rem): section headings, each a question a bowler asks, at most 16ch wide.
- **Layout title** (300, 125% wide, clamp 2–3.75rem, Ink): the layout name heading the layout card.
- **Lead** (400, clamp 1.125–1.5rem, Ink 2): the one sentence under a heading.
- **Body** (400, 16px, 1.55): read text.
- **Label** (400, 14px): chips, table cells, lane labels, captions. 13px for hints and tooltips.

### Named Rules
**The One Weight Rule.** A heading is one weight and one colour. Never an italic or coloured word inside it.

## Layout

A centred 1440px container with a 64px gutter and a 32px column gap. Sections are separated by 120–176px and a hairline. About 80 visible words per screen and 450 on the page.

The hero is a Stage: the heading, lead and two buttons on the left, the ball card (340px) on the right, the full-width lane band below, all inside 1280×800. Content sections are questions: a 12-column split of text and capture, a wide 3D-lane video with its figures, a four-tile bento of shop captures, a plans table, and a question list.

Below 60rem splits stack. Below 40rem the lane turns upright with its labels beside it on two lines, and the pinned and travelling effects switch off.

## Elevation & Depth

Flat. Depth comes from the three midnight steps and from motion along the z-axis while scrolling. The only shadow is under the travelling ball, because it is an object in the air.

## Shapes

Square corners on buttons, chips, cards, tables and panels. Circles only for pins, balls and the nests the travelling ball lands in. Lines are 1px hairlines.

## Motion

- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` out; 120ms for presses and hovers, 220ms for small reveals, 420ms for swaps.
- **Fly-in:** elements tied to the scroll: from below the middle of the screen they come in from up to 720px deep, tilted up to 22° and faded; past the top they go on toward the viewer. Plan rows come in from alternate sides. On phones only a short rise and fade.
- **Pinned card:** the layout card holds for about 2.6 screens while its rows switch on in order and the big ball turns.
- **Travelling ball:** from the pocket to the big ball, then to the nests beside the video, the pin deck and the closing button.
- **Lane roll:** the path draws and the ball rolls in 2.8s, once, when the lane is 35% visible, and again on each layout change.
- **Presses:** buttons scale to 0.97, chips to 0.96, pins to 0.92 with a short knock.
- **Reduced motion:** no transforms; the lane is drawn complete, the card is filled, the video keeps its controls.

## Components

### Buttons
- 48px tall (44px small), 24px side padding, square, 1px Azure outline.
- **Primary:** Azure with Azure Ink text; hover to Focus.
- **Secondary:** transparent with Ink text and the Azure outline.
- One primary style on the page.

### Layout chips
44px tall, square, 1px Rule 2 outline, Ink 2 label. Selected is Azure fill with `aria-pressed="true"`. They switch the ball, the lane and the card together.

### Ball card (signature)
A Midnight 2 panel with a hairline, holding the app's drilled ball rebuilt in three.js (drag to turn; slow turn at rest) over its still image, then the chips and a one-line caption.

### Lane (signature)
The app's top-down lane: wood boards, the oil pattern fading toward 45 ft, seven arrows, ten pins, and the app's path for the chosen layout. Leader lines drop to square labels for laydown, breakpoint and pocket.

### Layout card
A definition list: the layout title, then Pin, PSA, Revs up, Track flare and Why, each on a hairline row with a Muted term column.

### Pin deck
A Midnight 2 panel with ten round pin buttons in deck order. Standing pins turn Pin White with the red neck ring; the app's read and move appear beside it (below it on phones).

### Edge lane
A 12px wooden lane at the right edge, 56% of the screen tall, with a small ball that rolls down as you scroll and ticks that jump to each section, labelled on hover and focus.

### Plans table
Hairline rows, Muted row heads, plan columns in Ink, "No" in Muted, buttons in the footer row.

## Do's and Don'ts

### Do:
- **Do** take every number, path and reason from the app.
- **Do** keep Azure for action and selection only.
- **Do** keep corners square except pins and balls.
- **Do** give every scroll effect a still, complete state for reduced motion and for no script.

### Don't:
- **Don't** add shadows to cards or panels.
- **Don't** use a second accent colour or a gradient outside the lane's materials.
- **Don't** take over the browser's scrolling.
- **Don't** invent metrics, quotes, logos or prices; Pro and Shop say "Coming soon".
