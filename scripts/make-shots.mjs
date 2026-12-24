// Makes the still product pictures on the homepage (public/img/home/*.webp) from the working demos
// on the feature pages, so the pictures always match the real UI. Start the dev server, then run
// `npm run shots`. Pass names to redo only some: `npm run shots -- pos payroll`.
// Needs Google Chrome installed. Backgrounds are transparent, at 2x.
import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const ORIGIN = process.env.SHOTS_URL || 'http://localhost:4321';
const OUT = 'public/img/home';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9777;

// name, feature page, element to capture, viewport width, and steps that bring the demo to the state to show.
const byText = (sel, re) => `[...document.querySelectorAll('${sel}')].find((b) => ${re}.test(b.textContent))?.click()`;
const shots = [
  { name: 'booking-page', page: 'online-booking', sel: '.fp-hero__demo .bp', w: 1360 },
  { name: 'checkout-phone', page: 'no-show-protection', sel: '.fp-hero__demo .ck2--phone', w: 1360 },
  { name: 'pos', page: 'point-of-sale', sel: '.fp-hero__demo .rg', w: 1240 },
  { name: 'terminal', page: 'integrated-payments', sel: '.fp-hero__demo .tm__dev', w: 1360 },
  { name: 'clip-chat', page: 'clip-ai-communication', sel: '.cc__win', w: 1360, steps: [byText('.cc button', '/reschedule/i'), 'new Promise((r) => setTimeout(r, 3500))', byText('.cc button', '/04:00 PM/')], wait: 3500 },
  { name: 'clip-text', page: 'clip-ai-communication', sel: '.tt__win', w: 1360, wait: 4000 },
  { name: 'payroll', page: 'payroll-management', sel: '.fp-hero__demo .pm-wrap', w: 1240 },
  { name: 'no-show', page: 'no-show-protection', sel: '.feature__stage .cw', w: 1360, hide: '.cw__from' },
  { name: 'walk-in', page: 'walk-in-management', sel: '.fp-hero__demo .kd', w: 1240 },
  { name: 'branded-app', page: 'custom-branded-app', sel: '.bp__phone', w: 1360, hide: '.bp__hint' },
  { name: 'store', page: 'product-store', sel: '.fp-hero__demo .ps__frame', w: 1000,
    // Scrolled past the banner, so the products sit right under the shop's header.
    steps: [`(() => { const b = document.querySelector('.fp-hero__demo .ps__body'); const top = (q) => b.querySelector(q).getBoundingClientRect(); b.scrollTop = 120; b.scrollTop += top('.ps__hero').bottom - top('.ps__head').bottom; })()`] },
  { name: 'store-phone', page: 'product-store', sel: '.ps--phone .ps__frame', w: 1360,
    // Bestsellers start at the third product, so the phone shows others than the desktop store beside it.
    steps: [`[...document.querySelectorAll('.ps--phone .ps__rail > li')].slice(0, 2).forEach((c) => (c.style.display = 'none'))`] },
  { name: 'rebook', page: 'automations', sel: '.feature__stage .rf', w: 1360, wait: 3500, hide: '.rf__from' },
  { name: 'pricing', page: 'dynamic-pricing', sel: '.feature__stage .dt', w: 1360 },
];

const only = process.argv.slice(2);
const todo = only.length ? shots.filter((s) => only.includes(s.name)) : shots;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = await mkdtemp(join(tmpdir(), 'bos-shots-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
for (let i = 0; i < 50; i++) { try { await fetch(`http://127.0.0.1:${PORT}/json/version`); break; } catch { await sleep(200); } }

async function tab() {
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const waiting = new Map();
  ws.onmessage = (e) => { const d = JSON.parse(e.data); waiting.get(d.id)?.(d); waiting.delete(d.id); };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const n = ++id;
    waiting.set(n, (d) => (d.error ? rej(new Error(`${method}: ${d.error.message}`)) : res(d.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const run = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? 'page script failed');
    return r.result.value;
  };
  return { send, run, close: () => ws.close() };
}

async function shoot(s) {
  const t = await tab();
  try {
    await t.send('Emulation.setDeviceMetricsOverride', { width: s.w, height: 1000, deviceScaleFactor: 2, mobile: false });
    await t.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    await t.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    await t.send('Page.navigate', { url: `${ORIGIN}/features/${s.page}` });
    await sleep(1500);
    // Bring the demo on screen so anything that starts on sight gets going.
    await t.run(`document.querySelector(${JSON.stringify(s.sel)}).scrollIntoView({ block: 'center', behavior: 'instant' })`);
    await sleep(1200);
    for (const step of s.steps ?? []) { await t.run(step); await sleep(700); }
    await sleep(s.wait ?? 600);
    // Leave only the demo: clear what sits behind it and hide everything beside it.
    const clip = await t.run(`(() => {
      const el = document.querySelector(${JSON.stringify(s.sel)});
      el.style.boxShadow = 'none';
      for (let n = el; n !== document.documentElement; n = n.parentElement) {
        for (const c of n.parentElement.children) if (c !== n) c.style.setProperty('visibility', 'hidden', 'important');
        n.parentElement.style.setProperty('background', 'none', 'important');
        n.parentElement.style.setProperty('box-shadow', 'none', 'important');
        n.parentElement.style.setProperty('backdrop-filter', 'none', 'important');
      }
      const st = document.createElement('style');
      st.textContent = '.feature::before,.feature::after{display:none!important} .demo-note${s.hide ? `,${s.hide}` : ''}{visibility:hidden!important}';
      document.head.append(st);
      const r = el.getBoundingClientRect();
      return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
    })()`);
    await sleep(400);
    const { data } = await t.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...clip, scale: 1 } });
    // Trim the see-through edge, then save.
    const { info } = await sharp(Buffer.from(data, 'base64')).trim({ threshold: 1 }).webp({ quality: 86, alphaQuality: 90 }).toBuffer({ resolveWithObject: true })
      .then(async (r) => { await sharp(r.data).toFile(join(OUT, `${s.name}.webp`)); return r; });
    console.log(`${s.name}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
  } catch (e) {
    console.error(`${s.name}: ${e.message}`);
    process.exitCode = 1;
  } finally { t.close(); }
}

await mkdir(OUT, { recursive: true });
const queue = [...todo];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await shoot(queue.shift()); }));
chrome.kill();
await sleep(500);
await rm(profile, { recursive: true, force: true }).catch(() => {});
