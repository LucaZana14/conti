// Promemoria backup, backup completo con le basi, reimportazione, ricerca per importo.
import { chromium, serve, openApp, check, done, serverRows } from './helpers.mjs';
import { seedRows } from './seed.mjs';
import fs from 'node:fs';
const seed = seedRows();
seed.push({ user_id: 'u1', collezione: 'movimenti', id: 'z1', aggiornato: '2026-11-01T10:00:00.000Z', dati: { data: '2026-11-03', mese: '2026-11', tipo: 'uscita', categoria: 'libere', voce: 'Altro', importo: 19.99, descrizione: 'Abbonamento', conto: 'intesa' } });
const srv = await serve(); const browser = await chromium.launch();
const { page, errors, ctx } = await openApp(browser, srv.url, { seed });
check(await page.locator('#bkCard').isVisible(), 'promemoria backup visibile (mai fatto)');
// ricerca per importo
await page.click('#movMore'); await page.fill('#qText', '19,99'); await page.waitForTimeout(300);
check((await page.locator('#movList').textContent()).includes('Abbonamento') && await page.locator('#movList .row').count() === 1, 'ricerca per importo');
await page.fill('#qText', '');
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#bkNow')]);
const file = await dl.path(); const bk = JSON.parse(fs.readFileSync(file, 'utf8'));
check(!!bk.basi && bk.basi.iniziali && 'intesa' in bk.basi.iniziali, 'il backup contiene i saldi di partenza');
await page.waitForTimeout(300);
check(await page.locator('#bkCard').isHidden(), 'promemoria sparito dopo il backup');
let rows = await serverRows(page);
check(!!rows.find(r => r.id === 'struttura').dati.ultimoBackup, 'data del backup salvata (vale per tutti i dispositivi)');
// reimportazione: elimino un movimento e lo riprendo dal backup
await page.evaluate(() => { const all = JSON.parse(localStorage.getItem('FAKE_DB')).filter(r => r.id !== 'm3'); localStorage.setItem('FAKE_DB', JSON.stringify(all)); });
await page.click('nav.dock [data-tab="impostazioni"]'); await page.click('[data-open="dati"]');
await page.setInputFiles('#impFile', file); await page.waitForTimeout(600);
check(/Importati/.test(await page.locator('#expMsg').textContent()), 'importazione riuscita');
rows = await serverRows(page);
check(rows.some(r => r.id === 'm3'), 'movimento ripreso dal backup');
check(errors.length === 0, 'nessun errore in console' + (errors.length ? ': ' + errors.join(' | ') : ''));
await ctx.close(); await browser.close(); srv.close(); done();
