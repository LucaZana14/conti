// Coda senza rete, sincronizzazione solo delle modifiche, cancellazioni visibili agli altri dispositivi.
import { chromium, serve, openApp, check, done, serverRows } from './helpers.mjs';
import { seedRows } from './seed.mjs';
const srv = await serve(); const browser = await chromium.launch();
const { page, errors, ctx } = await openApp(browser, srv.url, { seed: seedRows() });

async function addSpesa(imp, desc) {
  await page.click('#fab'); await page.waitForSelector('#movSheet.show');
  await page.fill('#mImp', imp); await page.fill('#mDesc', desc);
  await page.click('#mSave'); await page.waitForTimeout(300);
}
// 1) offline: la spesa resta in coda e compare subito
await page.evaluate(() => { window.__fake.offline = true; });
await addSpesa('7,50', 'Pranzo offline');
let rows = await serverRows(page);
check(!rows.some(r => r.dati && r.dati.descrizione === 'Pranzo offline'), 'offline: non ancora sul server');
check((await page.locator('#movList').textContent()).includes('Pranzo offline'), 'offline: visibile subito nella lista');
await page.evaluate(() => window.dispatchEvent(new Event('focus')));
await page.waitForTimeout(200);
// sincronizzazione mentre si è offline -> messaggio con la coda
await page.click('nav.dock [data-tab="impostazioni"]'); await page.click('[data-open="account"]'); await page.click('#refreshBtn'); await page.waitForTimeout(300);
const st = await page.locator('#status').textContent();
check(/offline/i.test(st) && /in attesa|salvat/i.test(st), 'offline: avviso con modifiche in coda → ' + st);
// 2) ricarico la pagina ancora offline: la modifica è ancora lì
await page.reload(); await page.waitForFunction(() => document.querySelector('#gate').hidden);
await page.evaluate(() => { window.__fake.offline = true; }); await page.waitForTimeout(400);
await page.click('nav.dock [data-tab="mese"]');
check((await page.locator('#movList').textContent()).includes('Pranzo offline'), 'dopo ricarica: la spesa in coda c\'è ancora');
// 3) torna la rete: parte da sola
await page.evaluate(() => { window.__fake.offline = false; window.dispatchEvent(new Event('online')); });
await page.waitForTimeout(500);
rows = await serverRows(page);
check(rows.some(r => r.dati && r.dati.descrizione === 'Pranzo offline'), 'rete tornata: arrivata sul server');
check(!(await page.locator('#status').isVisible()) || !/offline/i.test(await page.locator('#status').textContent()), 'avviso offline sparito');
// 4) eliminazione = riga segnata, non cancellata
const id = rows.find(r => r.dati && r.dati.descrizione === 'Pranzo offline').id;
await page.locator('#movList .row', { hasText: 'Pranzo offline' }).click(); await page.waitForSelector('#movSheet.show');
await page.click('#mDel'); await page.click('#mDel'); await page.waitForTimeout(400);
rows = await serverRows(page);
check(rows.find(r => r.id === id).dati._del === true, 'eliminazione salvata come riga segnata');
check(!(await page.locator('#movList').textContent()).includes('Pranzo offline'), 'eliminata dalla lista');
// 5) sincronizzazione incrementale: chiede solo le righe nuove e vede le modifiche fatte "da un altro dispositivo"
await page.evaluate(() => { const all = JSON.parse(localStorage.getItem('FAKE_DB')); all.push({ user_id: 'u1', collezione: 'movimenti', id: 'altro', dati: { data: '2026-11-20', mese: '2026-11', tipo: 'uscita', categoria: 'libere', importo: 9, descrizione: 'Dal Mac', voce: 'Altro', conto: 'intesa' }, aggiornato: new Date(Date.now() + 1000).toISOString() }); localStorage.setItem('FAKE_DB', JSON.stringify(all)); window.__fake.calls = []; });
await page.click('nav.dock [data-tab="impostazioni"]'); await page.click('[data-open="account"]');
await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await page.waitForTimeout(400);
const calls = await page.evaluate(() => window.__fake.calls.filter(c => c.op === 'select'));
check(calls.length >= 1 && calls.every(c => c.filters === 1), 'sincronizzazione incrementale (solo righe cambiate)');
await page.click('nav.dock [data-tab="mese"]');
check((await page.locator('#movList').textContent()).includes('Dal Mac'), 'modifica dell\'altro dispositivo arrivata');
// 6) server che rifiuta: la modifica viene annullata e compare l'errore
await page.evaluate(() => { window.__fake.reject = true; });
await addSpesa('1', 'Rifiutata');
await page.waitForTimeout(300);
check(!(await page.locator('#movList').textContent()).includes('Rifiutata'), 'rifiutata dal server: annullata');
check(/rifiutato/.test(await page.locator('#status').textContent()), 'avviso di modifica rifiutata');
check(errors.length === 0, 'nessun errore in console' + (errors.length ? ': ' + errors.join(' | ') : ''));
await ctx.close(); await browser.close(); srv.close(); done();
