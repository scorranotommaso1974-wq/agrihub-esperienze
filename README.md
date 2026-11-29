# Agri-Hub Esperienze — Taviano & Basso Salento

Terzo portale dell'**Ecosistema Agri-Hub Taviano**, bilingue **Italiano / Inglese (`IT / EN`)**, dedicato a **turismo lento, Vie del Gusto, Giornate del Raccolto e riscoperta delle radici salentine**. Condivide lo stesso database Supabase di `agrihub-pilota` e `agrihub-inclusione`.

## Moduli inclusi

1. **`/` — Home Esperienziale**: hero del Basso Salento, manifesto di destagionalizzazione costa–entroterra (*Marina di Mancaversa ↔ Taviano*), audio-racconto del territorio e barra ecosistema a 3 portali.
2. **`/vie` — Le 9 Vie del Gusto & Mappa Interattiva**: mappa **Leaflet** con OpenStreetMap + vista satellitare Esri (zero watermark CARTO), schede dettagliate con foto reali dal tuo Supabase Storage, tappe, audio-guida e **Cartello QR Stampabile** per la segnaletica fisica in campo.
3. **`/raccolto` — Le 11 Giornate del Raccolto**: calendario stagionale con i produttori di Taviano (*Sarcinella, Colaianni, Margari, Floricoltori locali*) e prenotazione online salvata in `public.prenotazioni_esperienze`.
4. **`/radici` — Riscoperta delle Radici & Banca dei Semi Custodi**: 12 cultivar antiche salentine, storia di Taviano *Città dei Fiori*, richiesta semi con impegno etico del 10% (`public.richieste_banca_semi`) e racconti sincronizzati da `saperi_salentini`.

## Deploy gratuito su Vercel (5 minuti)

1. Esegui `supabase/001_esperienze_radici.sql` su **Supabase → SQL Editor → New Query → Run**.
2. Crea un nuovo repository GitHub `agrihub-esperienze` e carica questa cartella.
3. Importa il repository su **Vercel** (piano Hobby gratuito) impostando le stesse variabili:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_PILOTA_URL=https://agrihub-pilota.vercel.app`
   - `NEXT_PUBLIC_INCLUSIONE_URL=https://agrihub-inclusione.vercel.app`
