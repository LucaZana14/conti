/* Finto Supabase per i test: stessa interfaccia usata dall'app (auth + tabella `documenti`),
   dati in localStorage ('FAKE_DB'). window.__fake.offline = true simula l'assenza di rete. */
(function () {
  const KEY = 'FAKE_DB';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const save = rows => localStorage.setItem(KEY, JSON.stringify(rows));
  const F = window.__fake = window.__fake || { offline: false, reject: false, calls: [] };
  let tick = 0;
  const now = () => new Date(Date.now() + (tick++)).toISOString();
  const user = { id: 'u1', email: 'prova@example.com' };
  function result(fn) {
    return new Promise(res => setTimeout(() => {
      if (F.offline) return res({ data: null, error: { message: 'TypeError: Load failed', code: '' }, status: 0 });
      if (F.reject) return res({ data: null, error: { message: 'new row violates row-level security policy', code: '42501' }, status: 403 });
      try { res({ data: fn(), error: null, status: 200 }); } catch (e) { res({ data: null, error: { message: String(e) }, status: 400 }); }
    }, 5));
  }
  function from(table) {
    return {
      select(cols) {
        const filters = []; let rng = null;
        const q = {
          gt(col, v) { filters.push(r => r[col] > v); return q; },
          order() { return q; },
          range(a, b) { rng = [a, b]; return q; },
          then(ok, ko) { F.calls.push({ op: 'select', filters: filters.length });
            const max = F.maxRows || 1000; // come Supabase: mai più di max_rows righe per richiesta
            return result(() => { const all = load().filter(r => filters.every(f => f(r))).sort((x, y) => (x.collezione + '/' + x.id).localeCompare(y.collezione + '/' + y.id));
              const [a, b] = rng || [0, all.length - 1]; return all.slice(a, Math.min(b + 1, a + max)).map(r => ({ ...r })); }).then(ok, ko); },
        };
        return q;
      },
      upsert(rows) {
        rows = Array.isArray(rows) ? rows : [rows];
        F.calls.push({ op: 'upsert', n: rows.length });
        return result(() => { const all = load();
          rows.forEach(r => { const i = all.findIndex(x => x.user_id === r.user_id && x.collezione === r.collezione && x.id === r.id);
            const row = { ...r, aggiornato: now() }; if (i > -1) all[i] = row; else all.push(row); });
          save(all); return null; });
      },
      delete() { return { match(m) { F.calls.push({ op: 'delete' });
        return result(() => { save(load().filter(r => !Object.entries(m).every(([k, v]) => r[k] === v))); return null; }); } }; },
    };
  }
  window.supabase = { createClient() { return {
    from,
    auth: {
      onAuthStateChange() { return { data: { subscription: { unsubscribe() {} } } }; },
      getSession: async () => ({ data: { session: { user } } }),
      signInWithPassword: async () => ({ data: { user }, error: null }),
      signOut: async () => ({ error: null }),
      updateUser: async () => ({ error: null }),
      resetPasswordForEmail: async () => ({ error: null }),
    },
  }; } };
})();
