-- ================================================================
-- AGRI-HUB ESPERIENZE — Diario delle Opinioni dei Visitatori
-- Tabella pubblica per condividere recensioni e impressioni sulle
-- Vie del Gusto e sulle Giornate del Raccolto (senza email pubbliche).
-- Esegui una sola volta in Supabase > SQL Editor.
-- ================================================================

CREATE TABLE IF NOT EXISTS public.recensioni_esperienze (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  esperienza TEXT NOT NULL,
  autore TEXT NOT NULL,
  citta TEXT NOT NULL DEFAULT 'Salento',
  voto INTEGER NOT NULL CHECK (voto >= 1 AND voto <= 5),
  commento TEXT NOT NULL,
  pubblicata BOOLEAN NOT NULL DEFAULT true
);

ALTER TABLE public.recensioni_esperienze ENABLE ROW LEVEL SECURITY;

INSERT INTO public.recensioni_esperienze (esperienza, autore, citta, voto, commento, pubblicata)
SELECT * FROM (VALUES
  (
    'Dal Campo alla Frisella · Grano & Olio EVO',
    'Marco & Giulia',
    'Bologna',
    5,
    'Mattinata indimenticabile tra il forno e il campo di grano! Consigliatissimo portare scarpe comode e una borsa in tela per riportare a casa friselle e olio nuovo.',
    true
  ),
  (
    'Raccolta Albicocche Salentine',
    'Famiglia De Luca',
    'Lecce',
    5,
    'I nostri bambini si sono divertiti tantissimo a raccogliere direttamente dagli alberi alle 7 del mattino. Profumo e dolcezza impossibili da trovare al supermercato.',
    true
  ),
  (
    'Mattina all''Alba tra i Garofani',
    'Claire D.',
    'Lyon (FR)',
    5,
    'Authentic Taviano! Walking through the carnation greenhouses at sunrise and learning the history of the City of Flowers was the highlight of our Salento trip.',
    true
  )
) AS v(esperienza, autore, citta, voto, commento, pubblicata)
WHERE NOT EXISTS (SELECT 1 FROM public.recensioni_esperienze LIMIT 1);
