/* Conti — livello dati.
   Tiene in memoria (e in cache sul dispositivo) i documenti dell'utente e li salva su Supabase,
   nella tabella `documenti` (una riga per documento: collezione + id + dati JSON).
   Espone la stessa forma usata dalla pagina: db.collection(nome).doc(id).set/delete/onSnapshot.

   Come funziona:
   - `server`: l'ultimo stato noto del database; `outbox`: le modifiche fatte qui e non ancora confermate.
     Quello che la pagina vede è `server` con sopra `outbox`.
   - Una modifica si vede subito, finisce in `outbox` (salvata anche sul telefono) e parte verso il server.
     Senza rete resta in coda e riparte da sola appena la connessione torna: niente va perso.
     Se invece il server la rifiuta (es. regole di accesso), viene tolta e la pagina viene avvisata con onError.
   - Le eliminazioni non cancellano la riga: la segnano con `{_del:true}`, così anche gli altri dispositivi le vedono.
   - La sincronizzazione scarica solo le righe cambiate dall'ultima volta (colonna `aggiornato`);
     ogni tanto ne fa una completa per sicurezza. */
(function () {
  'use strict';
  const TABLE = 'documenti';
  const COLLECTIONS = ['movimenti', 'ricorrenti', 'impostazioni'];
  const FULL_EVERY = 6 * 3600e3;     // sincronizzazione completa almeno ogni 6 ore
  const MARGIN = 5 * 60e3;           // riprende 5 minuti prima dell'ultimo aggiornamento visto (orologi non allineati)
  const PAGE = 1000;                 // Supabase restituisce al massimo 1000 righe per richiesta: si scarica a pagine
  const TOMB = { _del: true };
  const isTomb = d => !!(d && d._del === true);

  function createStore(client, userId, opts) {
    const onError = (opts && opts.onError) || function () {};
    const onQueue = (opts && opts.onQueue) || function () {};
    const server = new Map();        // "collezione/id" -> dati
    const outbox = new Map();        // "collezione/id" -> { dati (null = eliminato), v }
    const colListeners = new Map();  // collezione -> Set(fn)
    const docListeners = new Map();  // "collezione/id" -> Set(fn)
    const LS_KEY = 'conti-cache-' + userId;
    let loaded = false, cursor = '', lastFull = 0, seq = 0, flushing = null, offline = false;

    try {
      const saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (saved && Array.isArray(saved.rows)) {
        saved.rows.forEach(r => server.set(r.collezione + '/' + r.id, r.dati));
        (saved.outbox || []).forEach(o => outbox.set(o.k, { dati: o.dati, v: ++seq }));
        cursor = saved.cursor || ''; lastFull = Number(saved.lastFull) || 0;
        loaded = true;
      }
    } catch (e) { /* cache non disponibile: si parte dal server */ }

    const split = key => { const i = key.indexOf('/'); return [key.slice(0, i), key.slice(i + 1)]; };
    const view = key => { if (outbox.has(key)) { const o = outbox.get(key); return o.dati === null ? undefined : o.dati; } return server.get(key); };
    const keys = () => new Set([...server.keys(), ...outbox.keys()]);
    function persist() {
      try {
        const rows = [...server].map(([k, v]) => { const [collezione, id] = split(k); return { collezione, id, dati: v }; });
        localStorage.setItem(LS_KEY, JSON.stringify({ rows, outbox: [...outbox].map(([k, o]) => ({ k, dati: o.dati })), cursor, lastFull }));
      } catch (e) { /* spazio pieno o modalità privata: pazienza, resta la copia in memoria */ }
    }
    function colSnap(col) {
      const docs = [];
      for (const k of keys()) { const v = view(k); if (v !== undefined && k.startsWith(col + '/')) docs.push({ id: split(k)[1], data: () => v }); }
      return { docs, size: docs.length, empty: !docs.length };
    }
    function docSnap(key) { const v = view(key); return { id: split(key)[1], exists: v !== undefined, data: () => v }; }
    function notify(col, key) {
      (colListeners.get(col) || []).forEach(fn => fn(colSnap(col)));
      for (const [k, set] of docListeners) {
        if (key ? k === key : k.startsWith(col + '/')) set.forEach(fn => fn(docSnap(k)));
      }
    }
    function notifyAll(cols) {
      const all = cols || new Set([...colListeners.keys(), ...[...docListeners.keys()].map(k => split(k)[0])]);
      all.forEach(c => notify(c));
    }
    const queueInfo = () => ({ pending: outbox.size, offline });
    const tellQueue = () => { try { onQueue(queueInfo()); } catch (e) {} };

    // errori da cui si riprende riprovando più tardi: rete assente, server occupato, sessione da rinnovare
    const retryable = (error, status) => status === 0 || status === 401 || status === 408 || status === 429 || status >= 500 ||
      /fetch|network|load failed|timeout|offline/i.test((error && error.message) || '') || (typeof navigator !== 'undefined' && navigator.onLine === false);
    const rowOf = (key, dati) => { const [collezione, id] = split(key); return { user_id: userId, collezione, id, dati: dati === null ? TOMB : dati, aggiornato: new Date().toISOString() }; };
    async function send(items) {
      const res = await client.from(TABLE).upsert(items.map(b => rowOf(b.k, b.dati)), { onConflict: 'user_id,collezione,id' });
      return { error: res.error, status: res.status };
    }
    function settle(b) { // il server ha confermato
      if (b.dati === null) server.delete(b.k); else server.set(b.k, b.dati);
      const cur = outbox.get(b.k); if (cur && cur.v === b.v) outbox.delete(b.k);
    }
    function reject(b, err) { // il server ha rifiutato: si torna al suo valore
      const cur = outbox.get(b.k); if (cur && cur.v === b.v) { outbox.delete(b.k); notify(split(b.k)[0], b.k); }
      onError(err);
    }
    // invia la coda: tutto insieme in una chiamata; se il server rifiuta, riprova una riga alla volta per scartare solo quelle sbagliate
    function flush() {
      if (flushing) return flushing;
      flushing = (async () => {
        while (outbox.size) {
          const batch = [...outbox].slice(0, 500).map(([k, o]) => ({ k, dati: o.dati, v: o.v }));
          const { error, status } = await send(batch);
          if (!error) { offline = false; batch.forEach(settle); persist(); continue; }
          if (retryable(error, status)) { offline = true; break; }
          for (const b of batch) {
            const r = await send([b]);
            if (!r.error) settle(b); else if (retryable(r.error, r.status)) { offline = true; break; } else reject(b, r.error);
          }
          persist();
          if (offline) break;
        }
      })().finally(() => { flushing = null; tellQueue(); });
      return flushing;
    }
    let flushTimer = null;
    const scheduleFlush = () => { clearTimeout(flushTimer); flushTimer = setTimeout(() => { flush(); }, 30); }; // le modifiche fatte di fila partono insieme
    if (typeof window !== 'undefined') window.addEventListener('online', () => { offline = false; flush(); });

    function queue(col, id, dati) {
      const key = col + '/' + id;
      outbox.set(key, { dati, v: ++seq });
      persist(); notify(col, key); tellQueue(); scheduleFlush();
      return Promise.resolve();
    }
    const write = (col, id, dati) => queue(col, id, dati);
    const remove = (col, id) => queue(col, id, null);

    // scarica dal server: solo le righe cambiate, oppure tutto (opts.full, o se è passato troppo tempo)
    async function refresh(o) {
      if (outbox.size) await flush();
      const full = (o && o.full) || !cursor || !loaded || Date.now() - lastFull > FULL_EVERY;
      const since = full ? null : new Date(Date.parse(cursor) - MARGIN).toISOString(), data = [];
      for (let from = 0; ; from += PAGE) {
        let q = client.from(TABLE).select('collezione,id,dati,aggiornato');
        if (since) q = q.gt('aggiornato', since);
        const { data: page, error, status } = await q.order('collezione').order('id').range(from, from + PAGE - 1);
        if (error) { if (retryable(error, status)) { offline = true; tellQueue(); } throw error; }
        data.push(...(page || [])); if (!page || page.length < PAGE) break;
      }
      offline = false;
      const rows = data || [], touched = new Set();
      if (full) { for (const k of server.keys()) touched.add(split(k)[0]); server.clear(); }
      let max = full ? '' : cursor;
      rows.forEach(r => {
        const k = r.collezione + '/' + r.id; touched.add(r.collezione);
        if (isTomb(r.dati)) server.delete(k); else server.set(k, r.dati);
        if (r.aggiornato && r.aggiornato > max) max = r.aggiornato;
      });
      cursor = max || cursor; if (full) lastFull = Date.now();
      const first = !loaded; loaded = true;
      persist(); tellQueue();
      if (first || full) notifyAll(); else if (touched.size) notifyAll(touched); // senza novità non ridisegna niente
      return { full, changed: rows.length };
    }

    const newId = () => {
      const raw = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
      return raw.replace(/-/g, '').slice(0, 20);
    };
    const clone = d => JSON.parse(JSON.stringify(d));

    function docRef(col, id) {
      const key = col + '/' + id;
      return {
        id, path: key,
        set: d => write(col, id, clone(d)),
        delete: () => remove(col, id),
        get: async () => docSnap(key),
        onSnapshot(fn) {
          if (!docListeners.has(key)) docListeners.set(key, new Set());
          docListeners.get(key).add(fn);
          if (loaded) setTimeout(() => fn(docSnap(key)));
          return () => docListeners.get(key).delete(fn);
        },
      };
    }
    function colRef(col) {
      const q = {
        path: col,
        limit: () => q,
        orderBy: () => q,
        doc: id => docRef(col, id || newId()),
        add: async d => { const r = docRef(col, newId()); await r.set(d); return r; },
        onSnapshot(fn) {
          if (!colListeners.has(col)) colListeners.set(col, new Set());
          colListeners.get(col).add(fn);
          if (loaded) setTimeout(() => fn(colSnap(col)));
          return () => colListeners.get(col).delete(fn);
        },
      };
      return q;
    }

    // Importa un backup (quello esportato dalla pagina): sostituisce i documenti con lo stesso id.
    async function importBackup(obj) {
      if (!obj || typeof obj !== 'object') throw new Error('File non valido');
      const rows = [];
      const now = new Date().toISOString();
      const add = (collezione, id, dati) => {
        if (!id || typeof dati !== 'object' || dati === null) return;
        const { id: _drop, ...rest } = dati;
        rows.push({ user_id: userId, collezione, id: String(id).slice(0, 200), dati: rest, aggiornato: now });
      };
      if (obj.piano) add('impostazioni', 'piano', obj.piano);
      if (obj.saldi) add('impostazioni', 'saldi', obj.saldi);
      if (obj.basi) add('impostazioni', 'basi', obj.basi);
      if (obj.struttura) add('impostazioni', 'struttura', obj.struttura);
      if (Array.isArray(obj.obiettivi)) add('impostazioni', 'obiettivi', { lista: obj.obiettivi });
      (obj.speseAutomatiche || obj.speseFisse || obj.ricorrenti || []).forEach(r => add('ricorrenti', r.id, r));
      (obj.movimenti || []).forEach(m => add('movimenti', m.id, m));
      if (!rows.length) throw new Error('Il file non contiene dati di Conti');
      for (let i = 0; i < rows.length; i += 500) {
        const { error } = await client.from(TABLE).upsert(rows.slice(i, i + 500), { onConflict: 'user_id,collezione,id' });
        if (error) throw error;
      }
      await refresh({ full: true });
      return rows.length;
    }

    function clearLocal() { try { localStorage.removeItem(LS_KEY); } catch (e) {} }

    return {
      collection: colRef,
      doc: p => { const [c, id] = split(p); return docRef(c, id); },
      refresh, flush, importBackup, clearLocal,
      saving: () => outbox.size > 0,
      pending: () => outbox.size,
      isOffline: () => offline,
      hasData: () => loaded,
      COLLECTIONS,
    };
  }

  window.ContiStore = { createStore };
})();
