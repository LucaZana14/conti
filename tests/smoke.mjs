// Prova di base: l'app si apre, tutte le schede si vedono, nessun errore in console.
import { chromium, serve, openApp, check, done } from './helpers.mjs';
import { seedRows } from './seed.mjs';
const srv = await serve(); const browser = await chromium.launch();
const { page, errors, ctx } = await openApp(browser, srv.url, { seed: seedRows() });
check(await page.locator('#appTitle').textContent() === 'Conti di Prova', 'titolo dalla struttura');
for (const t of ['mese', 'recap', 'confronto', 'conti', 'impostazioni']) {
  await page.click(`nav.dock [data-tab="${t}"]`); await page.waitForTimeout(250);
  check(await page.locator(`#page-${t}`).isVisible(), `scheda ${t} visibile`);
}
await page.click('nav.dock [data-tab="mese"]'); await page.waitForTimeout(200);
check((await page.locator('#movCount').textContent()).includes('movimenti'), 'movimenti del mese contati');
check(errors.length === 0, 'nessun errore in console' + (errors.length ? ': ' + errors.join(' | ') : ''));
await ctx.close(); await browser.close(); srv.close(); done();
