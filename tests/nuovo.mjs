// Account nuovo: configurazione guidata e saldi iniziali con il nuovo calcolo.
import { chromium, serve, openApp, check, done, serverRows } from './helpers.mjs';
const srv = await serve(); const browser = await chromium.launch();
const { page, errors, ctx } = await openApp(browser, srv.url, { seed: [] });
await page.waitForSelector('#setup:not([hidden])', { timeout: 4000 });
await page.fill('#w1Nome', 'Nuovo'); await page.fill('#w1Stip', '1500'); await page.click('#wNext');
await page.fill('#w2Saldo', '800'); await page.fill('#w2Cash', '40'); await page.click('#wNext');
await page.click('#wNext'); await page.waitForTimeout(400); await page.click('#wNext'); await page.waitForTimeout(300);
await page.click('nav.dock [data-tab="conti"]'); await page.waitForTimeout(300);
const t = async id => (await page.locator('#acc_' + id).textContent()).replace(/\s/g, ' ');
check((await t('conto')).startsWith('800,00'), 'saldo conto 800 → ' + await t('conto'));
check((await t('contanti')).startsWith('40,00'), 'contanti 40');
const rows = await serverRows(page);
check(rows.find(r => r.id === 'basi').dati.iniziali.conto === 800, 'saldo iniziale nelle basi');
check(errors.length === 0, 'nessun errore in console' + (errors.length ? ': ' + errors.join(' | ') : ''));
await ctx.close(); await browser.close(); srv.close(); done();
