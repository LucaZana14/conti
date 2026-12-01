import { row } from './helpers.mjs';
// dati di esempio simili a quelli reali: conti Intesa + salvadanai + Trade Republic
export function seedRows() {
  const struttura = {
    nome: 'Prova',
    categorie: [
      { id: 'casa', nome: 'Casa', desc: '', g: 'spesa', colore: 'blue' },
      { id: 'bollette', nome: 'Bollette', desc: '', g: 'spesa', colore: 'orange', variabile: true },
      { id: 'libere', nome: 'Spese libere', desc: '', g: 'spesa', colore: 'purple' },
      { id: 'fondo', nome: 'Fondo emergenze', desc: '', g: 'risp', colore: 'indigo' },
      { id: 'pac', nome: 'PAC', desc: '', g: 'risp', colore: 'pink' }],
    conti: [
      { id: 'intesa', nome: 'Conto Intesa', dove: 'Intesa · XME', colore: 'blue', principale: true },
      { id: 'imprevisti', nome: 'Cuscinetto imprevisti', dove: 'Intesa · salvadanaio', colore: 'orange', obiettivo: 1000 },
      { id: 'fondo', nome: 'Fondo emergenze', dove: 'Trade Republic', colore: 'indigo', obiettivo: 5000 },
      { id: 'pac', nome: 'PAC', dove: 'Trade Republic · valore attuale', colore: 'pink' },
      { id: 'contanti', nome: 'Contanti', dove: 'Portafoglio', colore: 'green', contanti: true }],
    voci: ['Spesa alimentare', 'Bar e caffè', 'Ristoranti e cene', 'Altro'],
    divise: { attiva: true, nome: 'Coinquilino' }, setupDone: true, tips: { libere: true, fisse: true, gesti: true, nm: true },
  };
  const mov = (id, data, tipo, categoria, importo, extra = {}) => row('movimenti', id, { data, mese: data.slice(0, 7), tipo, categoria, importo, descrizione: extra.descrizione || categoria, voce: '', conto: 'intesa', metodo: 'conto', creato: data + 'T09:00:00.000Z', ...extra });
  return [
    row('impostazioni', 'struttura', struttura),
    row('impostazioni', 'piano', { stipendio: 1800, budget: { casa: 500, bollette: 80, fondo: 200, pac: 150 }, inizio: '2026-09', libereAuto: true }),
    // saldi attuali (già comprensivi dei movimenti qui sotto)
    row('impostazioni', 'saldi', { intesa: 2350.5, imprevisti: 1000, fondo: 3200, pac: 1850.25, contanti: 60, aggiornato: '2026-11-20T10:00:00.000Z' }),
    row('ricorrenti', 'affitto', { nome: 'Affitto', importo: 450, categoria: 'casa', voce: '', giorno: 5, ogniMesi: 1, daMese: '2026-09', conto: 'intesa', attiva: true, creato: '2026-09-01T00:00:00.000Z' }),
    mov('m1', '2026-11-27', 'entrata', 'stipendio', 1800, { descrizione: 'Stipendio novembre' }),
    mov('auto_affitto_2026-11', '2026-11-05', 'uscita', 'casa', 450, { descrizione: 'Affitto', auto: true, ricorrente: 'affitto' }),
    mov('m3', '2026-11-12', 'uscita', 'libere', 42.3, { descrizione: 'Esselunga', voce: 'Spesa alimentare' }),
    mov('m4', '2026-11-14', 'uscita', 'libere', 3.2, { descrizione: 'Caffè', voce: 'Bar e caffè', conto: 'contanti', metodo: 'contanti' }),
    mov('m5', '2026-11-15', 'uscita', 'pac', 150, { descrizione: 'PAC novembre' }),
    mov('m6', '2026-11-16', 'trasferimento', 'trasferimento', 100, { descrizione: 'Al cuscinetto', conto: 'intesa', contoA: 'imprevisti' }),
    mov('m7', '2026-10-10', 'uscita', 'libere', 60, { descrizione: 'Cena', voce: 'Ristoranti e cene', quota: 30 }),
    mov('m8', '2026-10-27', 'entrata', 'stipendio', 1800, { descrizione: 'Stipendio ottobre' }),
    mov('m9', '2026-10-20', 'uscita', 'fondo', 200, { descrizione: 'Fondo ottobre' }),
  ];
}
