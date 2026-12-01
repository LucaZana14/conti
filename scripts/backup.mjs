// Backup di Conti: entra con il tuo account, scarica i tuoi dati da Supabase e li scrive
// nello stesso formato del "Backup completo (JSON)" dell'app (reimportabile da Impostazioni → Dati e backup).
// Uso: node scripts/backup.mjs <file-di-uscita.json>
// Variabili: BACKUP_EMAIL, BACKUP_PASSWORD (obbligatorie); SUPABASE_URL e SUPABASE_KEY (facoltative: altrimenti da config.js).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfg = fs.readFileSync(path.join(root, 'config.js'), 'utf8');
const pick = k => (cfg.match(new RegExp(k + "\\s*:\\s*'([^']+)'")) || [])[1];
const URL_ = (process.env.SUPABASE_URL || pick('supabaseUrl') || '').replace(/\/$/, '');
const KEY = process.env.SUPABASE_KEY || pick('supabaseAnonKey');
const { BACKUP_EMAIL: email, BACKUP_PASSWORD: password } = process.env;
const out = process.argv[2];
if (!URL_ || !KEY || !email || !password || !out) { console.error('Mancano SUPABASE_URL/KEY, BACKUP_EMAIL, BACKUP_PASSWORD o il file di uscita.'); process.exit(2); }

async function call(p, opts = {}) {
  const res = await fetch(URL_ + p, { ...opts, headers: { apikey: KEY, 'content-type': 'application/json', ...(opts.headers || {}) } });
  const text = await res.text();
  if (!res.ok) throw new Error(`${opts.method || 'GET'} ${p.split('?')[0]} → ${res.status} ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
}
const auth = await call('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) });
const H = { Authorization: 'Bearer ' + auth.access_token };
const userId = auth.user.id;

// a pagine da 1000: Supabase non ne restituisce di più per richiesta
const rows = [];
for (let off = 0; ; off += 1000) {
  const page = await call(`/rest/v1/documenti?select=collezione,id,dati,aggiornato&order=collezione.asc,id.asc&limit=1000&offset=${off}`, { headers: H });
  rows.push(...page); if (page.length < 1000) break;
}
const live = rows.filter(r => !(r.dati && r.dati._del === true));
const imp = id => (live.find(r => r.collezione === 'impostazioni' && r.id === id) || {}).dati || null;
const backup = {
  esportato: new Date().toISOString(), origine: 'backup automatico',
  struttura: imp('struttura'), piano: imp('piano'), saldi: imp('saldi'), basi: imp('basi'),
  obiettivi: (imp('obiettivi') || {}).lista || [],
  speseAutomatiche: live.filter(r => r.collezione === 'ricorrenti').map(r => ({ id: r.id, ...r.dati })),
  movimenti: live.filter(r => r.collezione === 'movimenti').map(r => ({ id: r.id, ...r.dati })),
};
fs.writeFileSync(out, JSON.stringify(backup, null, 2));
// l'app mostra quando è stato fatto l'ultimo backup automatico
const now = new Date().toISOString();
await call('/rest/v1/documenti?on_conflict=user_id,collezione,id', { method: 'POST', headers: { ...H, Prefer: 'resolution=merge-duplicates,return=minimal' },
  body: JSON.stringify({ user_id: userId, collezione: 'impostazioni', id: 'backup', dati: { ultimo: now, movimenti: backup.movimenti.length }, aggiornato: now }) });
console.log(`Backup pronto: ${backup.movimenti.length} movimenti, ${backup.speseAutomatiche.length} spese fisse.`);
