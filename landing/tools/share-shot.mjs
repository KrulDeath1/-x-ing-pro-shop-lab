// Retakes landing/share.jpg (the og:image): the live front page hero at 1200x630, the ball as its still, no side lane.
// Fresh headless Chrome profile, so nothing is signed in. Usage: node tools/share-shot.mjs <out.png> [url], then save as share.jpg.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const OUT = path.resolve(process.argv[2]);
const URL_ = process.argv[3] || 'https://x-ing-pro-shop-lab.pages.dev/?nc=' + Date.now();
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const PORT = 9336;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'xing-share-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; };

try {
  let url; for (let i = 0; i < 50 && !url; i++) { try { url = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(x => x.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!url) await sleep(200); }
  ws = new WebSocket(url); await new Promise(r => ws.addEventListener('open', r));
  ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { const p = pending.get(d.id); pending.delete(d.id); d.error ? p.rej(new Error(d.error.message)) : p.res(d.result); } });
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: URL_ });
  await sleep(9000); // fonts, the 3D ball and the lane roll
  console.log(await ev(`
    const st = document.createElement('style');
    st.textContent = '.progress, .thread, .ball3d__canvas, .ball3d__hint { display: none !important; } .ball3d img { visibility: visible !important; }';
    document.head.appendChild(st);
    await document.fonts.ready; await new Promise(r => setTimeout(r, 800));
    return document.querySelector('#ball3d')?.className + ' | fonts ' + document.fonts.status;
  `));
  const r = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
  fs.writeFileSync(OUT, Buffer.from(r.data, 'base64'));
  console.log('wrote', OUT);
} finally { chrome.kill(); }
