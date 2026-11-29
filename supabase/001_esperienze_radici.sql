-- =====================================================================
-- AGRI-HUB ESPERIENZE — Migrazione SQL 001 (Non Distruttiva)
-- Eseguire in Supabase -> SQL Editor -> New Query -> Run
-- Condivide lo stesso database Supabase di agrihub-pilota e agrihub-inclusione.
-- =====================================================================

-- 1. Prenotazioni per le Giornate del Raccolto e le Vie del Gusto
create table if not exists public.prenotazioni_esperienze (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  tipo_esperienza text not null default 'raccolto' check (tipo_esperienza in ('raccolto', 'via_del_gusto')),
  esperienza_id text not null,
  esperienza_titolo text not null,
  produttore text not null default '',
  data_preferita date not null,
  partecipanti int not null default 2 check (partecipanti between 1 and 50),
  nome text not null,
  email text not null,
  telefono text not null default '',
  lingua text not null default 'it',
  note text not null default '',
  stato text not null default 'in_attesa'
);

alter table public.prenotazioni_esperienze enable row level security;

-- 2. Richieste semi / talee alla Banca dei Semi Custodi (Progetto Radici)
create table if not exists public.richieste_banca_semi (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  cultivar text not null,
  nome_custode text not null,
  email text not null,
  comune text not null default 'Taviano (LE)',
  impegno_restituzione_10 boolean not null default true,
  note text not null default '',
  stato text not null default 'nuova'
);

alter table public.richieste_banca_semi enable row level security;

-- Nessuna policy pubblica di lettura per proteggere email e telefoni dei visitatori;
-- lettura e scrittura vengono gestite server-side tramite API Routes protette (service_role).
