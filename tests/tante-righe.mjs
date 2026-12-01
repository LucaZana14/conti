// Più di 1000 documenti: devono arrivare tutti (Supabase ne restituisce al massimo 1000 per richiesta).
import { chromium, serve, openApp, check, done } from './helpers.mjs';
import { seedRows } from './seed.mjs';
const seed = seedRows();
for (let i = 0; i < 2300; i++) { const d = `2026-${String(1 + (i % 11)).padStart(2, '0')}-10`; seed.push({ user_id: 'u1', collezione: 'movimenti', id: 'x' + String(i).padStart(5, '0'), aggiornato: '2026-11-01T10:00:00.000Z', dati: { data: d, mese: d.slice(0, 7), tipo: 'uscita', categoria: 'libere', voce: 'Altro', importo: 1, descrizione: 'Riga ' + i, conto: 'intesa' } }); }
const srv = await serve(); const browser = await chromium.launch();
const { page, errors, ctx } = await openApp(browser, srv.url, { seed });
await page.evaluate(() => localStorage.removeItem('conti-cache-u1')); await page.reload(); await page.waitForFunction(() => document.querySelector('#gate').hidden); await page.waitForTimeout(800);
await page.click('#movMore').catch(() => {}); await page.check('#qAll'); await page.waitForTimeout(300);
const n = Number((await page.locator('#movCount').textContent()).replace(/\D/g, ''));
check(n === 2309, 'tutti i movimenti caricati: ' + n);
check(errors.length === 0, 'nessun errore in console' + (errors.length ? ': ' + errors.join(' | ') : ''));
await ctx.close(); await browser.close(); srv.close(); done();
