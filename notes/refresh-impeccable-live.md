# Session refresh: find out what /impeccable live does

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab: a static front page at `/`, a single-HTML app at `/app/`, Supabase accounts, hosted on Cloudflare Pages). Goal of this session: find out what `/impeccable live` does, how it would work on this project's front page, and whether it's worth using. Explain it in plain words. Don't run anything that edits files until the user decides.

## Where things stand
- **Front page re-critique (2026-11-11):** scored 23/32 (Good), up from 21/32. The snapshot is `.impeccable/critique/2026-11-11T22-24-53Z__landing-index-html.md`.
- **Fixes from that critique:** all committed in **664201d** on main. **Not deployed and not pushed.**
  - The hero ball view is now 600px wide.
  - Screenshots are re-cropped so each ends on whole content.
  - The drill sheet is printed from the app with X-ING's own letterhead.
  - The pro shop section moved up.
  - The feature table is folded into Plans.
  - The statement section has a chart-vs-yours pair.
- **Still open from the critique:**
  - A customer-list screenshot. It needs a signed-in database, so the capture script can't make it.
  - Privacy and terms links. The user has to supply the text.
  - The phone page is still about 13,050px long.
- **Detector warnings:** they are left standing on purpose, with no ignore rule. The cramped-padding warnings come from the table ticks and screenshot frames. The pulsing-dot, radial-halo and stripes warnings come from shared kit styles.

## Next steps
1. Read the live reference and explain what the mode does in plain words:
   - what the user does in the browser;
   - what Claude does;
   - what gets written to source, and when;
   - what server or script it injects;
   - how it is stopped and cleaned up.
2. Compare it with `/impeccable generate`, which makes variants without manual picking.
3. Say how it would apply to `landing/index.html`: which server, which port, and what it would touch.
4. Ask whether to try it. Make no edits until the user says yes.

## Files to open (read these, don't re-derive)
- `C:\Users\ryuza\.claude\skills\impeccable\reference\live.md`: the live mode's own instructions. This is the main source.
- `C:\Users\ryuza\.claude\skills\impeccable\reference\generate.md`: the closest related command, for comparison.
- `C:\Users\ryuza\.claude\skills\impeccable\SKILL.md`: the commands table and routing, for where live fits.
- `landing/index.html`: the page live would run on.
- `.claude/launch.json`: the preview servers.
  - **"layout-lab" (port 5317):** serves source at `/landing/index.html`.
  - **"site-dist" (port 8788):** serves the built `dist/`. It needs a cache-busting reload after a rebuild.

## Notes
- **Impeccable launcher:** `/c/Users/ryuza/.claude/skills/impeccable/scripts/impeccable`. The relevant verbs are `live-server --background`, `live-server stop --keep-inject`, and `live-inject --remove`.
  - **Caution:** a bare `live-server stop` also removes the inject from the project's entry file.
- **Browser:** the pane is signed in as X-ING Proshop. Never press anything that writes to the account.
- **Scripting:** there's no Python. Use node, and write multi-line scripts to the scratchpad with the Write tool.
- **Remote Control:** the user works over it. Write closing messages as if they can't see the next-step box.
