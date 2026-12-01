// Spese con data futura: "in arrivo", toccano il saldo solo dal giorno dell'addebito.
import { chromium, serve, openApp, check, done } from './helpers.mjs';
import { seedRows } from './seed.mjs';
const srv = await serve(); const browser = await chromium.launch();
const eur = s => Number(s.replace(/[^\d,\-−]/g, '').replace('−', '-').replace(',', '.'));
// seed: saldo salvato con la vecchia versione, che comprendeva già una spesa futura (PayPal del 3 dicembre)
const seed = seedRows();
seed.find(r => r.id === 'saldi').dati.intesa = 2350.5 - 72.78;
seed.push({ user_id: 'u1', collezione: 'movimenti', id: 'pp', aggiornato: '2026-11-01T10:00:00.000Z', dati: { data: '2026-12-03', mese: '2026-12', tipo: 'uscita', categoria: 'libere', voce: 'Altro', importo: 72.78, descrizione: 'PayPal', conto: 'intesa', creato: '2026-11-28T08:00:00Z' } });
let { page, errors, ctx } = await openApp(browser, srv.url, { seed });
await page.waitForTimeout(400);
await page.click('nav.dock [data-tab="conti"]'); await page.waitForTimeout(200);
check(Math.abs(eur(await page.locator('#acc_intesa').textContent()) - 2350.5) < 0.005, 'oggi (28/11) la spesa del 3/12 non conta: Intesa 2.350,50');
check(/In arrivo −72,78/.test(await page.locator('#ai_intesa').textContent()), 'conto: "In arrivo −72,78"');
await page.click('nav.dock [data-tab="mese"]');
check(/In arrivo −72,78/.test(await page.locator('#wUpd').textContent()), 'Mese: riepilogo in arrivo → ' + await page.locator('#wUpd').textContent());
// spesa nuova con data futura
await page.click('#fab'); await page.waitForSelector('#movSheet.show'); await page.fill('#mImp', '10'); await page.fill('#mDesc', 'Futura');
await page.click('#mMore summary'); await page.fill('#mData', '2026-11-30'); await page.click('#mSave'); await page.waitForTimeout(300);
check(/conta sul saldo dal 30 novembre/.test(await page.locator('#toastT').textContent()), 'avviso: conta dal 30 novembre');
check((await page.locator('#movList .row', { hasText: 'Futura' }).textContent()).includes('In arrivo'), 'etichetta In arrivo nella lista');
await page.click('nav.dock [data-tab="conti"]'); await page.waitForTimeout(200);
check(Math.abs(eur(await page.locator('#acc_intesa').textContent()) - 2350.5) < 0.005, 'saldo ancora 2.350,50');
const e1 = errors.length; await ctx.close();
// il 4 dicembre entrambe contano
({ page, errors, ctx } = await openApp(browser, srv.url, { seed, now: '2026-12-04T12:00:00+01:00' }));
await page.waitForTimeout(400); await page.click('nav.dock [data-tab="conti"]'); await page.waitForTimeout(200);
check(Math.abs(eur(await page.locator('#acc_intesa').textContent()) - (2350.5 - 72.78)) < 0.005, 'il 4/12 la spesa del 3/12 conta');
check(!/In arrivo/.test(await page.locator('#ai_intesa').textContent()), 'niente più in arrivo');
check(e1 + errors.length === 0, 'nessun errore in console' + (errors.length ? ': ' + errors.join(' | ') : ''));
await ctx.close(); await browser.close(); srv.close(); done();
