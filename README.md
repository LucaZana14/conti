# Conti

Bilancio personale come web app (si installa su iPhone dalla schermata Home). File statici su GitHub Pages, dati su Supabase.

## File

| File | Cosa fa |
|---|---|
| `index.html` | struttura delle pagine e dei fogli |
| `app.css` | aspetto (tema chiaro/scuro, Liquid Glass) |
| `app.js` | tutta la logica dell'app |
| `store.js` | livello dati: cache sul telefono, coda offline, sincronizzazione con Supabase |
| `config.js` | URL e chiave pubblica di Supabase |
| `sw.js` | service worker: app disponibile offline. **A ogni rilascio aumenta `VERSION`** |
| `schema.sql` | tabella e regole di accesso del database (si esegue nel SQL Editor di Supabase) |
| `scripts/backup.mjs` + `.github/workflows/backup.yml` | backup settimanale cifrato |
| `tests/` | prove automatiche con un finto Supabase |

Le spese con data futura sono "in arrivo": compaiono nella lista ma toccano il saldo solo dal giorno della loro data.

## Come sono fatti i dati

Una sola tabella, `documenti` (`user_id`, `collezione`, `id`, `dati` JSON, `aggiornato`), con tre collezioni:
`movimenti`, `ricorrenti` (spese fisse) e `impostazioni` (`struttura`, `piano`, `basi`, `obiettivi`, `backup`).

- **Saldi**: si calcolano, non si salvano. Saldo = `basi.iniziali[conto]` + effetto di tutti i movimenti + `basi.rettifiche`
  (le differenze registrate con *Allinea con la banca*; per gli investimenti sono il rendimento).
  Il vecchio documento `impostazioni/saldi` serve solo alla migrazione fatta una volta.
- **Eliminazioni**: la riga resta con `dati = {"_del": true}`, così la vedono anche gli altri dispositivi.
- **Offline**: le modifiche restano in coda sul telefono e partono quando torna la rete.
- **Sincronizzazione**: scarica solo le righe con `aggiornato` più recente dell'ultima volta (una completa ogni 6 ore), a pagine da 1000.

## Inserimento rapido da link

`index.html?nuovo=uscita&importo=12,50&desc=Pranzo&cat=libere&voce=Ristoranti e cene&conto=intesa` apre il foglio già compilato.
`nuovo` può essere `uscita`, `entrata` o `trasferimento` (con `conto` e `a`). Categoria, sottocategoria e conto si possono scrivere per nome.

## Prove

Serve Node con Playwright (`npm i -g playwright && npx playwright install chromium` se non c'è):

```bash
for t in tests/*.mjs; do case $t in *helpers*|*seed*) continue;; esac; node $t || break; done
```
