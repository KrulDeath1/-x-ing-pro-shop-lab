// Builds dist/ for Cloudflare Pages: only the files the website needs.
// Nothing else in this folder (backups, notes, supabase/*.local.json, the taste-skill kit) is published.
//   node build-site.js
//   npx wrangler pages deploy dist --project-name x-ing-pro-shop-lab --branch main
//
//   /            the front page (landing/index.html) and only the kit files it loads (landing/tools/loaded-files.txt)
//   /app/        the app (x-ing-pro-shop-lab.html) and js/cloud.js
const fs = require('fs'), path = require('path');
const root = __dirname, out = path.join(root, 'dist'), landing = path.join(root, 'landing');
const copy = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); };
const copyDir = (from, to) => { for (const e of fs.readdirSync(from, { withFileTypes: true })) { const a = path.join(from, e.name), b = path.join(to, e.name); e.isDirectory() ? copyDir(a, b) : copy(a, b); } };
fs.rmSync(out, { recursive: true, force: true });

// the app at /app/
copy(path.join(root, 'x-ing-pro-shop-lab.html'), path.join(out, 'app', 'index.html'));
copy(path.join(root, 'js', 'cloud.js'), path.join(out, 'app', 'js', 'cloud.js'));
copy(path.join(root, 'js', 'plug-color.js'), path.join(out, 'app', 'js', 'plug-color.js')); // Shop: plug color matching
copy(path.join(root, 'js', 'shopwork.js'), path.join(out, 'app', 'js', 'shopwork.js')); // work board, weekly summary, hand marks
copy(path.join(root, 'js', 'bowler.js'), path.join(out, 'app', 'js', 'bowler.js')); // ball care, games, next ball, event bag
copy(path.join(root, 'js', 'oil-level.js'), path.join(out, 'app', 'js', 'oil-level.js')); // maker oil level per ball
copy(path.join(root, 'js', 'pin-deck.js'), path.join(out, 'app', 'js', 'pin-deck.js')); // ball + 10 pins on the deck
copy(path.join(root, 'js', 'help.js'), path.join(out, 'app', 'js', 'help.js')); // Help articles
copy(path.join(root, 'js', 'sample-bowler.js'), path.join(out, 'app', 'js', 'sample-bowler.js')); // the read-only sample bowler
copyDir(path.join(root, 'help'), path.join(out, 'app', 'help')); // Help pictures (retaken by tools/help-shots, which isn't shipped)
copy(path.join(root, 'js', 'machine-logo.png'), path.join(out, 'app', 'js', 'machine-logo.png')); // logo on the lane machine
copy(path.join(root, 'js', 'pin-carry-table.js'),path.join(out, 'app', 'js', 'pin-carry-table.js')); // strike % / leaves from it

// the front page at /
const list = fs.readFileSync(path.join(landing, 'tools', 'loaded-files.txt'), 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
for (const f of list) copy(path.join(landing, f), path.join(out, f));
copy(path.join(landing, 'share.jpg'), path.join(out, 'share.jpg'));
// each effect and moment the page uses ships whole (stills and fallbacks it may load later)
for (const d of ['assets/moments/word-highlight', 'assets/moments/iris-opens']) copyDir(path.join(landing, d), path.join(out, d));

// old links to the app's file name open the app
fs.writeFileSync(path.join(out, '_redirects'), '/x-ing-pro-shop-lab.html /app/ 301\n');

// public Help at /help/ and /help/<article>/: the app's own js/help.js articles, in the front page's system (assets/system.css)
import('./js/help.js').then(({ GROUPS, ARTICLES }) => {
  const strip = s => s.replace(/<[^>]+>/g, '');
  const li = xs => xs.map(x => `<li>${x}</li>`).join('');
  const page = (title, desc, body) => `<!doctype html>
<html lang="en" data-type="software" data-radius="soft" data-buttons="pill">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc.replace(/"/g, '&quot;')}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/system.css">
<style>
:root { /* the front page's palette and type (landing/index.html) */
  --p-bg: #eef0f3; --p-surface: #e2e5ea; --p-ink: #0b0c0e; --p-muted: #4b515c;
  --p-accent: #1f2de6; --p-accent-ink: #ffffff; --p-action: #1f2de6; --p-action-ink: #ffffff;
  --font-display: "Host Grotesk", system-ui, sans-serif; --font-text: "Host Grotesk", system-ui, sans-serif;
  --display-weight: 500; --display-tracking: -0.035em;
}
html { overflow-x: clip; }
.help-top { display: flex; align-items: center; justify-content: space-between; gap: var(--s-4); padding-block: var(--s-5); }
.help { max-width: 760px; padding-block: var(--s-5) var(--s-9); }
.help h1 { font-size: var(--t-h2); margin: var(--s-4) 0 var(--s-3); }
.help h2 { font-size: var(--t-h3); margin: var(--s-7) 0 var(--s-3); }
.help a:not(.btn) { color: var(--action); text-decoration: underline; text-underline-offset: 3px; }
.help ul, .help ol { padding-left: 1.4em; list-style: disc; }
.help ol { list-style: decimal; }
.help li + li { margin-top: var(--s-3); }
.help-steps img { margin-top: var(--s-3); border: 1px solid var(--p-surface); border-radius: var(--r-sm); max-height: 420px; width: auto; }
.help-list { list-style: none !important; padding: 0 !important; border-top: 1px solid var(--p-surface); }
.help-list li { margin: 0 !important; border-bottom: 1px solid var(--p-surface); }
.help-list a { display: block; padding: var(--s-4) 0; color: var(--ink) !important; text-decoration: none !important; }
.help-list a:hover b { text-decoration: underline; }
.help-list span { display: block; color: var(--muted); }
.help details { margin-top: var(--s-5); }
</style>
</head>
<body>
<header class="wrap help-top"><a class="nav__logo" href="/"><span class="mark mark--initial" aria-hidden="true">X</span>X-ING</a><a class="btn btn--primary" href="/app/">Open the app</a></header>
<main class="wrap help">
${body}
</main>
</body>
</html>
`;
  const list = GROUPS.map(g => {
    const as = ARTICLES.filter(a => a.role === g.role);
    return as.length ? `<h2>${g.title}</h2><ul class="help-list">${as.map(a => `<li><a href="/help/${a.id}/"><b>${a.title}</b><span>${a.for}</span></a></li>`).join('')}</ul>` : '';
  }).join('');
  const write = (rel, html) => { fs.mkdirSync(path.join(out, rel), { recursive: true }); fs.writeFileSync(path.join(out, rel, 'index.html'), html); };
  write('help', page('Help: X-ING Pro Shop Lab', 'How to use each part of the X-ING drilling layout app, step by step.',
    `<h1>Help</h1><p class="t-lead">How to use each part of the app, step by step.</p>${list}`));
  const img = s => s.img ? `<picture>${s.imgPhone ? `<source media="(max-width: 900px)" srcset="/app/${s.imgPhone}">` : ''}<img src="/app/${s.img}" alt="" loading="lazy"></picture>` : '';
  for (const a of ARTICLES) write(path.join('help', a.id), page(`${strip(a.title)}: X-ING help`, strip(a.for),
    `<a href="/help/">All help</a>
<h1>${a.title}</h1><p class="t-lead">${a.for}</p>${a.plan !== 'free' ? `<p class="muted">Needs the ${a.plan === 'shop' ? 'Shop' : 'Pro'} plan.</p>` : ''}
${a.need.length ? `<h2>Before you start</h2><ul>${li(a.need)}</ul>` : ''}
<h2>Steps</h2><ol class="help-steps">${a.steps.map(s => `<li>${s.text}${img(s)}</li>`).join('')}</ol>
<h2>What you’ll see</h2><ul>${li(a.see)}</ul>
<h2>If it looks wrong</h2><ul>${li(a.wrong)}</ul>
${a.lefty ? `<p>${a.lefty}</p>` : ''}
${a.drillers ? `<details><summary>For drillers</summary><p>${a.drillers}</p></details>` : ''}
<p style="margin-top:var(--s-7)"><a class="btn btn--primary" href="/app/#help/${a.id}">Open this in the app</a></p>`));
}).then(() => {

let n = 0, bytes = 0; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else { n++; bytes += fs.statSync(p).size; } } })(out);
console.log(`dist/ ready: ${n} files, ${(bytes / 1048576).toFixed(1)} MB`);
}).catch(e => { console.error(e); process.exit(1); });
