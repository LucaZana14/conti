import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
// Playwright: quello del progetto se c'è, altrimenti quello installato globalmente
const { chromium } = require('playwright');
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };

export async function serve() {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => srv.listen(0, r));
  return { url: `http://127.0.0.1:${srv.address().port}/`, close: () => srv.close() };
}

// apre l'app con il finto Supabase; `seed` = righe iniziali della tabella documenti
export async function openApp(browser, base, { seed = null, viewport = { width: 390, height: 844 }, hash = '', now = '2026-11-28T12:00:00+01:00' } = {}) {
  const ctx = await browser.newContext({ viewport, hasTouch: true, isMobile: true, locale: 'it-IT', timezoneId: 'Europe/Rome' });
  if (now) await ctx.clock.setFixedTime(new Date(now)); // data fissa: i test non dipendono dal giorno in cui girano
  await ctx.route(/cdn\.jsdelivr\.net\/npm\/@supabase/, r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(path.join(ROOT, 'tests/fake-supabase.js'), 'utf8') }));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  if (seed) await page.addInitScript(rows => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('FAKE_DB', JSON.stringify(rows)); sessionStorage.setItem('seeded', '1'); } }, seed);
  await page.goto(base + 'index.html' + hash);
  await page.waitForFunction(() => document.querySelector('#gate') && document.querySelector('#gate').hidden);
  await page.waitForTimeout(300);
  return { ctx, page, errors };
}

export const row = (collezione, id, dati, aggiornato = '2026-11-01T10:00:00.000Z') => ({ user_id: 'u1', collezione, id, dati, aggiornato });
export const serverRows = page => page.evaluate(() => JSON.parse(localStorage.getItem('FAKE_DB') || '[]'));

let failed = 0;
export function check(cond, msg) { if (cond) console.log('  ok  ' + msg); else { failed++; console.log('  NO  ' + msg); } }
export function done() { if (failed) { console.log(`\n${failed} controlli falliti`); process.exit(1); } console.log('\nTutti i controlli passati'); }
export { chromium };
