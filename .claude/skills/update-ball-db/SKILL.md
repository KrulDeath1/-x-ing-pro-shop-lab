---
name: update-ball-db
description: Adds new bowling balls to the X-ING app's ball list, corrects specs of existing ones, marks balls retired, and checks the list for missing data (oil level, weights, cover type, finish). Researches each ball on the maker's own spec page and produces a ready-to-enter spec card in the exact fields of the app's "Ball list admin". Use whenever the user names a new release, says a ball is missing or has wrong RG/diff/mass bias/coverstock/finish/core, asks "is the X in the app", wants the ball list updated or audited, or mentions a ball's recommended oil, even if they don't say "database".
---

# Update the ball list

## How balls get into the app now

- **Built-in list**: `BALL_DB` in `x-ing-pro-shop-lab.html` (one minified line, ~1500 balls; don't hand-edit it). The
  maker's oil level for built-ins is in `js/oil-level.js` (`OIL_LEVEL`, key `"brand|name"` in lower case).
- **Live additions and corrections**: Supabase table `balls`, entered in the app: sign in as the site admin, account
  name, **Ball list admin**. "Add a ball" for a new release; "Correct a built-in ball" saves under the same brand + name,
  which overrides the built-in specs. Saved balls are live for everyone on their next load.
- `update-balls.js` (bulk bowwwl.com scraper) is retired; don't run it. `update-balls-makers.js` is kept but not used
  (`Update ball list.bat` says so). bowwwl.com itself is an allowed research source (see Research).

So the normal job is: research the ball, then give the user a spec card to enter in Ball list admin. Writing to the
live `balls` table yourself (Supabase MCP `execute_sql`) changes the list for every user. Do it only if the user asks for it in
this conversation, showing them the exact rows first. Never sign in for them.

## Research

Use the maker's own product / spec page first (Storm, Roto Grip, Brunswick, Radical, Hammer, Motiv, 900 Global...).
A retailer spec copy (bowling.com) is fine for the oil level when the maker's page has none. bowwwl.com
(`/bowling-ball-database/<brand>/<ball>`) is a full source too (user's choice 2026-12-16, aware its terms say personal
use only): use it to find balls and new releases, and take its numbers when the maker page lacks them. When it and the
maker disagree, the maker wins. Say which page each number came from. Don't guess numbers you can't find: say they're missing.

## Spec card (the admin form's fields)

```
Brand:          <exact brand as the list spells it; check BALL_DB for the spelling>
Name:           <ball name without the brand>
Released:       YYYY-MM
Core type:      sym | asym      (the maker's label; don't re-derive it from int. diff)
Core:           <core name>
Coverstock:     <maker's cover name>
Cover type:     Solid Reactive | Pearl Reactive | Hybrid Reactive | Urethane | Polyester
Oil absorption: Auto | fast | med | slow   (only if the maker/USBC give an absorption time; 90 min+ = slow;
                always Auto for Urethane / Polyester: they barely absorb, and the app already counts them as slow)
Oil (maker):    Heavy 5 | Medium-heavy 4 | Medium 3 | Medium-light 2 | Light 1 | Auto
Finish:         <box finish, e.g. "1500 Polished", "2000 Abralon">
Weights:        15: RG / diff / int.diff   14: ...   16: ...   (every weight the maker lists; int.diff 0 for sym)
Retired:        no | yes
Source:         <URLs>
```

Rules behind the fields:
- **Oil level** is the maker's recommended oil volume / lane condition. A range rounds to its middle ("Medium to Heavy"
  = Medium-heavy 4); a range across two neighbouring levels rounds toward Medium. No level found = leave Auto (counts
  as Medium) and say so. It feeds the sim directly (every Light ball gets the Light grip), so getting it right matters
  more than the finish.
- **Finish** becomes the grit the sim uses: polish words (polish, compound, shine, gloss, Reacta, Crown, LSP) mean
  "1500p" if the top grit is 2000 or less, else "polish". Otherwise the nearest of 360/500/1000/1500/2000/3000/4000.
  Write the box finish as the maker states it, with the grit number.
- **Weights**: the 15 lb numbers are required. Light weights (12-13 lb) often use a different weight block, so record
  each weight's own numbers, not copies of the 15 lb ones. Exception, spare balls (polyester, or the maker calls it a
  spare ball): when the maker gives one set of numbers, use them for every weight it sells (user's rule 2026-12-16).
- **Correction of a built-in**: same brand + name exactly, or it becomes a second ball.

## Checking the list (audit)

When asked what is missing or wrong, read `BALL_DB` and `OIL_LEVEL` with a short node script (scratchpad, not the repo)
and report counts plus names for: reactive/urethane balls with no oil level (the list at the bottom of
`js/oil-level.js`), balls with only 15 lb specs, asym balls with int. diff 0, empty cover type or finish, and balls
released in the last 3 months that the list doesn't have yet (check the makers' "new releases" pages). Report and ask
before entering anything.

## Related

Memories `cover-rating-oil-decisions` (oil-level rules), `sim-accuracy-decisions` (absorption classes, core shapes:
ask before using a maker's core image), `website-plan-decisions` (ball DB choices).
