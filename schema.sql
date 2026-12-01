-- Conti — database su Supabase.
-- Si incolla tutto in Supabase → SQL Editor → New query → Run. Si può rieseguire senza danni:
-- non cancella dati, sistema solo tabella, regole di accesso, indice e orario di aggiornamento.

-- 1) La tabella: una riga per documento (movimento, spesa fissa, impostazione) di ciascun utente.
create table if not exists public.documenti (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  collezione text        not null,
  id         text        not null,
  dati       jsonb       not null,
  aggiornato timestamptz not null default now(),
  primary key (user_id, collezione, id)
);

-- se la tabella c'era già: utente e orario predefiniti
alter table public.documenti alter column user_id set default auth.uid();
alter table public.documenti alter column aggiornato set default now();

-- 2) Regole di accesso (RLS): ognuno vede e modifica solo le proprie righe.
--    Prima si tolgono tutte le regole esistenti su questa tabella (anche quelle con nomi diversi),
--    così non ne resta nessuna più permissiva di queste.
alter table public.documenti enable row level security;
do $$
declare p record;
begin
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'documenti' loop
    execute format('drop policy %I on public.documenti', p.policyname);
  end loop;
end $$;
create policy "leggo i miei"     on public.documenti for select to authenticated using ((select auth.uid()) = user_id);
create policy "aggiungo i miei"  on public.documenti for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "modifico i miei"  on public.documenti for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "elimino i miei"   on public.documenti for delete to authenticated using ((select auth.uid()) = user_id);

-- Chi non ha fatto l'accesso (chiave pubblica da sola) non può fare nulla su questa tabella.
revoke all on public.documenti from anon;
grant select, insert, update, delete on public.documenti to authenticated;

-- 3) Orario di aggiornamento deciso dal server (non dal telefono): serve alla sincronizzazione
--    che scarica solo le righe cambiate, anche se l'orologio di un dispositivo è avanti o indietro.
create or replace function public.documenti_aggiornato() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.aggiornato := now();
  return new;
end $$;
drop trigger if exists documenti_aggiornato on public.documenti;
create trigger documenti_aggiornato before insert or update on public.documenti
  for each row execute function public.documenti_aggiornato();

-- 4) Indice per la sincronizzazione incrementale ("dammi le righe cambiate dopo...").
create index if not exists documenti_user_aggiornato on public.documenti (user_id, aggiornato);

-- 5) Controllo finale: devono comparire le 4 regole qui sopra, e rls_attivo = true.
select p.policyname, p.cmd, p.roles, c.relrowsecurity as rls_attivo
from pg_policies p join pg_class c on c.relname = p.tablename
where p.schemaname = 'public' and p.tablename = 'documenti'
order by p.cmd;
