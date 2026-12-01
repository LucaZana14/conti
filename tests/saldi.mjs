// Saldi calcolati dai movimenti: migrazione, nuovi movimenti, allineamento con la banca, investimenti, patrimonio.
import { chromium, serve, openApp, check, done, serverRows } from './helpers.mjs';
import { seedRows } from './seed.mjs';
const srv = await serve(); const browser = await chromium.launch();
const { page, errors, ctx } = await openApp(browser, srv.url, { seed: seedRows() });
const eur = s => Number(s.replace(/[^\d,\-−]/g, '').replace('−', '-').replace(',', '.'));
const bal = async id => eur(await page.locator('#acc_' + id).textContent());
await page.waitForTimeout(400);
let rows = await serverRows(page);
const basi = rows.find(r => r.id === 'basi');
check(!!basi, 'migrazione: creato impostazioni/basi');
await page.click('nav.dock [data-tab="conti"]'); await page.waitForTimeout(300);
const prima = { intesa: 2350.5, imprevisti: 1000, fondo: 3200, pac: 1850.25, contanti: 60 };
for (const [id, v] of Object.entries(prima)) check(Math.abs(await bal(id) - v) < 0.005, `migrazione: saldo ${id} invariato (${v})`);
// partenza = saldo - effetti dei movimenti. Intesa: 2350,5 - (1800 - 450 - 42,3 - 150 - 100 - 60 + 1800 - 200) = 2350,5 - 2597,7
check(Math.abs(basi.dati.iniziali.intesa - (2350.5 - 2597.7)) < 0.005, 'saldo di partenza Intesa calcolato bene');
// nuova spesa: il saldo scende senza toccare il documento saldi
const saldiPrima = JSON.stringify(rows.find(r => r.id === 'saldi').dati);
await page.click('nav.dock [data-tab="mese"]');
await page.click('#fab'); await page.waitForSelector('#movSheet.show'); await page.fill('#mImp', '10'); await page.fill('#mDesc', 'Libro'); await page.click('#mSave'); await page.waitForTimeout(400);
await page.click('nav.dock [data-tab="conti"]'); await page.waitForTimeout(200);
check(Math.abs(await bal('intesa') - 2340.5) < 0.005, 'spesa nuova: Intesa 2.340,50');
rows = await serverRows(page);
check(JSON.stringify(rows.find(r => r.id === 'saldi').dati) === saldiPrima, 'il vecchio documento saldi non viene più toccato');
// versamento PAC con categoria di risparmio: esce da Intesa, entra nel PAC
await page.click('#fab'); await page.waitForSelector('#movSheet.show'); await page.fill('#mImp', '150');
await page.locator('#mCatGrid button', { hasText: 'PAC' }).click(); await page.click('#mSave'); await page.waitForTimeout(400);
await page.click('nav.dock [data-tab="conti"]'); await page.waitForTimeout(200);
check(Math.abs(await bal('pac') - 2000.25) < 0.005 && Math.abs(await bal('intesa') - 2190.5) < 0.005, 'versamento PAC: −150 Intesa, +150 PAC');
// allinea con la banca
await page.click('#alignBtn'); await page.waitForSelector('#balSheet.show');
await page.fill('#al_intesa', '2.180,00'); await page.fill('#al_pac', '2100'); await page.click('#bSave'); await page.waitForTimeout(400);
check(Math.abs(await bal('intesa') - 2180) < 0.005, 'allinea: Intesa ora 2.180,00');
check(Math.abs(await bal('fondo') - 3200) < 0.005, 'allinea: conto lasciato vuoto invariato');
const toast = await page.locator('#toastT').textContent();
check(/Conto Intesa −10,50/.test(toast) && /PAC \+99,75.*di rendimento/.test(toast), 'avviso con le differenze → ' + toast);
const inv = await page.locator('#ai_pac').textContent();
check(/rendimento \+99,75/.test(inv), 'PAC: versati e rendimento → ' + inv);
rows = await serverRows(page);
check(rows.find(r => r.id === 'basi').dati.rettifiche.length === 2, 'due differenze salvate');
// elimina una spesa: il saldo torna su
await page.click('nav.dock [data-tab="mese"]');
await page.locator('#movList .row', { hasText: 'Libro' }).click(); await page.waitForSelector('#movSheet.show');
await page.click('#mDel'); await page.click('#mDel'); await page.waitForTimeout(400);
await page.click('nav.dock [data-tab="conti"]'); await page.waitForTimeout(200);
check(Math.abs(await bal('intesa') - 2190) < 0.005, 'eliminata la spesa: Intesa +10');
// foglio del conto: storico differenze ed eliminazione di una differenza
await page.locator('.acc', { hasText: 'Conto Intesa' }).locator('.ed').click(); await page.waitForSelector('#accSheet.show');
check(await page.locator('#aRett .rrow').count() === 1, 'foglio conto: una differenza registrata');
await page.locator('#aRett .rrow button').click(); await page.locator('#aRett .rrow button').click(); await page.waitForTimeout(300);
check(await page.locator('#aRettWrap').isHidden(), 'differenza eliminata');
await page.click('#accSheet [data-close]'); await page.waitForTimeout(300);
check(Math.abs(await bal('intesa') - 2200.5) < 0.005, 'senza la differenza Intesa torna 2.200,50');
// patrimonio
check(await page.locator('#patCard').isVisible(), 'scheda patrimonio visibile');
check(await page.locator('#patChart svg path').count() >= 2, 'grafico patrimonio disegnato');
const facts = await page.locator('#patFacts').textContent();
check(/Oggi/.test(facts), 'patrimonio: totale di oggi → ' + facts);
await page.screenshot({ path: process.env.SHOT || '/tmp/conti-saldi.png', fullPage: true });
check(errors.length === 0, 'nessun errore in console' + (errors.length ? ': ' + errors.join(' | ') : ''));
await ctx.close(); await browser.close(); srv.close(); done();
