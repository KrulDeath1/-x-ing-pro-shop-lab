# Session refresh — critique the front page

Continuing work in `C:\Users\ryuza\Documents\X-ING Pro Shop Lab` (X-ING Pro Shop Lab: static front page at `/`, single-HTML app at `/app/`, Supabase accounts, Cloudflare Pages). Goal of this session: run `/impeccable critique` on the front page (`landing/index.html`, a Persuade surface), then ask which fixes to make.

## Where things stand
- The app's Impeccable pass is finished and live: commits f011a8a and 1054638, deployed to https://x-ing-pro-shop-lab.pages.dev. The app re-critique scored 26/40 (it was 23). The app is not the target this session.
- The front page hasn't been critiqued yet. Recent front-page commits: plain-words "How it picks", grammar fixes, sections grow on short screens.
- `PRODUCT.md` is committed. It holds the product truth for every Impeccable command: two audiences weighted equally, positioning, plans with prices "coming soon", principles, no invented proof, no cited sources on screen.
- Impeccable is installed user-wide with hooks in `~/.claude/settings.json`.

## Next steps
1. Run `/impeccable critique landing/index.html`. The front page is Persuade mode, so heuristics 7 and 10 may be scored n/a.
2. Run the two assessments as two isolated sub-agents (Sonnet, per the sub-agent policy in memory), each in its own browser tab. Write the report, save the snapshot, then ask the targeted questions last.
3. Make no edits until the user picks which fixes to make. Ask before committing and deploying.

## Files to open (read these, don't re-derive)
- `PRODUCT.md` — audiences, claims allowed, plans and prices, "no invented proof" rule.
- `landing/index.html` — the front page itself.
- `landing/tools/loaded-files.txt` — the kit files the page actually loads; everything else under `landing/` that isn't listed is draft-only.
- `build-site.js` — how `dist/` is built (front page at `/`, app at `/app/`).
- `.impeccable/critique/` — app snapshots, so you can match the format; front-page snapshots will land here too.
- `C:\Users\ryuza\.claude\projects\C--Users-ryuza-Documents-X-ING-Pro-Shop-Lab\memory\` — deploy steps, plan decisions, sub-agent policy.

## Environment notes
- Preview: `preview_start` "site-dist" (port 8788) serves the built site. Run `node build-site.js` first if `dist/` is stale. "layout-lab" (port 5317) serves the app source.
- The browser pane is signed in as X-ING Proshop. Never press anything that writes to the account. Even the app's Simple/Advanced toggle saves to the account.
- Impeccable launcher: `/c/Users/ryuza/.claude/skills/impeccable/scripts/impeccable` (`context --target <file>`, `detect --json <file>`, `critique-storage`, `live-server --background` / `live-server stop --keep-inject`).
- No Python on this PC. Use node for scripted edits and `node --check` for syntax.
- The router's DNS drops often. Retry after `Resolve-DnsName api.cloudflare.com` answers; curl needs `--ssl-revoke-best-effort -L`. Deploy: `node build-site.js`, then `npx.cmd -y wrangler@4 pages deploy dist --project-name x-ing-pro-shop-lab --branch main --commit-dirty=true`.
- The user works over Remote Control: write closing messages as if they can't see the next-step box.
