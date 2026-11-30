Session refresh: X-ING front page, live-mode redesign in progress

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab: a static front page at `landing/index.html`, the app at `/app/`, Supabase accounts, Cloudflare Pages hosting).

## Where things stand (2026-11-11)

* main is at 08a603d: the "Focus" hero entrance, `DESIGN.md`, `.impeccable/design.json` and `.impeccable/live/config.json`. It is 5 commits ahead of origin; not pushed or deployed.
* Since then, accepted in `/impeccable live` and made permanent, but **not committed**:
  * **Hero, "Lane runs up":** `section.hero.hero--lane`. Words on the left. On the right, an upright SVG lane (`.hero__lane-panel`) with the foul line, arrows, cobalt oil, a hook path into the 1-3 pocket and a 10-pin rack. The ball window (`.hero__stage > .d-win`) sits over it. The entrance animations were retargeted to `.hero--lane`.
  * **Worked example, "The answer leads":** `#app`, with `.ex-head`, `.ex-flow`, `.ex-in` and `.ex-out`. Layout A is shown at 660px, with a `.ex-key` underneath (Drilling angle 55°, Pin to PAP 5″, VAL angle 45°).
  * **Pro shop tools, "The sheet leads":** `#shops`, with `.shop-grid`, `.shop-words`, `.shop-steps` (2×2 over cobalt rules) and `.shop-sheet` (the sheet large, fading at the foot; `#shops` has no bottom padding).
  * **Features, "The lane leads":** `#features`, with `.feat-grid`. The 3D lane panel is 560px and plays a real recorded clip, `assets/app/lane-3d-chase.webm` (13 s, ¼ speed, chase cam, 3 MB, made by `landing/tools/lane-clip.mjs`). An inline script plays it only on screen and holds the poster for reduced motion. The clip is added to `landing/tools/loaded-files.txt`. It used the app's default ball; the Zero Mercy Pearl pick didn't take, so re-shoot if wanted.
  * **Arsenal, "Spec list":** `#more`, with `.spec-list`, `.spec-row` (pictures on alternate sides) and `.spec-words`.
* **In progress:** live session `583831aa`, "bolder, modern with bowling theme" on `#statement`. Three variants are waiting for Accept or Discard:
  1. Two mini top-down lanes: the chart's straight line versus the sample bowler's cobalt hook.
  2. A bowling scoresheet: two frames with mark boxes (open versus strike).
  3. A night band with lane boards.
  Keep `data-moment="word-highlight"` and `.mo-wh__text`.
* The live helper is running on port 8400. The inject is before `</body>` in `landing/index.html`.

## Next steps

1. If live mode is still up, read `C:\Users\ryuza\.claude\skills\impeccable\reference\live.md`. Run `impeccable live-status`, then `impeccable live-poll` in the background, and handle accept/discard for `f710148f`.
   * Carbonize into the page's head `<style>` with semantic class names.
   * Drop the preview-only `:scope > .section` box rules.
   * Close with `live-complete --id <id>`. If the only findings are the page's own `--p-*` palette tokens, use `--force`.
2. When the user says stop, run `impeccable live-server stop`, then grep for `impeccable-` leftovers.
3. Check desktop (1440×900) and phone (375) in the browser pane. A hidden pane freezes animations, so use `document.getAnimations().forEach(a=>a.finish())`. Navigating to `#hash` does not reload the page; use `location.reload()`.
4. Commit when the user asks. Leave out the `refresh-*.md` files and `.claude/prompt-counter.js`. The user prefers commits on main: branch, then fast-forward main.
5. Still open: the phone page is about 13,400px long; privacy and terms text is needed; the customer-list screenshot needs a signed-in database. The design check's cramped-padding warnings (table ticks, screenshot frames) predate this work and are left standing on purpose.

## Notes

* The user works over Remote Control. Write closing messages as if they can't see the next-step box.
* There is no Python. Use node, with scripts in the scratchpad.
* Never press anything that writes to the signed-in X-ING account.
* Starting new sessions from inside a session has been blocked by the auto-mode permission check every time.
