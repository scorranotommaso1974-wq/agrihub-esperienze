"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { CULTIVAR_STORICHE, type CultivarStorica } from "@/data/radici-cultivar";
import {
  Sprout,
  Droplets,
  Calendar,
  BookOpen,
  ExternalLink,
  Send,
  CheckCircle2,
  Loader2,
  X,
  Sparkles,
} from "lucide-react";

export interface SapereLocale {
  id: number;
  titolo: string;
  coltura: string;
  stagione: string;
  testimone: string;
  localita: string;
  racconto_originale: string;
}

export function RadiciClient({ saperi }: { saperi: SapereLocale[] }) {
  const { lang, t } = useLanguage();
  const [filtroStato, setFiltroStato] = useState("TUTTE");
  const [selectedCultivar, setSelectedCultivar] =
    useState<CultivarStorica | null>(null);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [comune, setComune] = useState("Taviano (LE)");
  const [impegno10, setImpegno10] = useState(true);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [esito, setEsito] = useState<{ ok: boolean; testo: string } | null>(null);

  const cultivarFiltrate =
    filtroStato === "TUTTE"
      ? CULTIVAR_STORICHE
      : CULTIVAR_STORICHE.filter((c) => c.stato === filtroStato);

  async function handleRichiestaSemi(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCultivar) return;
    setLoading(true);
    setEsito(null);

    try {
      const res = await fetch("/api/banca-semi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cultivar: selectedCultivar.nome,
          nome_custode: nome,
          email,
          comune,
          impegno_restituzione_10: impegno10,
          note,
          lingua: lang,
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setEsito({ ok: true, testo: json.message });
        setNome("");
        setEmail("");
        setNote("");
      } else {
        setEsito({ ok: false, testo: json.error || "Errore nella richiesta." });
      }
    } catch {
      setEsito({ ok: false, testo: "Errore di connessione." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-widest text-[#b85d3b] uppercase">
          {t("Turismo delle Radici · Biodiversità Salentina", "Roots Tourism · Salento Biodiversity")}
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1e2b22] sm:text-4xl">
          {t(
            "Cultivar Antiche, Banca dei Semi & Storia di Taviano",
            "Heirloom Cultivars, Seed Bank & Taviano's Roots"
          )}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#546158]">
          {t(
            "Custodiamo 12 varietà agricole storiche del Basso Salento, la memoria della Città dei Fiori e i racconti vivi degli agricoltori custodi. Richiedi i semi alla Banca e restituisci il 10% del raccolto per i prossimi custodi.",
            "Discover 12 rare Salento heritage cultivars, Taviano's story as the City of Flowers, and living farmers' memories. Request seeds from our Custodian Bank and return 10% of the harvest for future growers."
          )}
        </p>
      </header>

      {/* Storia di Taviano Città dei Fiori (da Storia.html) */}
      <section className="mt-8 rounded-3xl border border-[#e4dccb] bg-white p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold tracking-widest text-[#2e563f] uppercase">
              {t("Memoria Storica · Taviano Città dei Fiori", "Historical Memory · Taviano, City of Flowers")}
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#1e2b22]">
              {t(
                "Dalla Vendita all'Araba al Turismo Lento & Digitale",
                "From Historic Dawn Trading to Slow & Digital Heritage"
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4b584f]">
              {t(
                "Per decenni Taviano è stata il cuore pulsante della floricoltura e dell'ortofrutta del Basso Salento, celebre per i suoi garofani e il rito collettivo del mercato all'alba. Oggi il digitale non cancella questa tradizione: la custodisce, la racconta ai viaggiatori e trasmette il valore delle nostre radici alle nuove generazioni.",
                "For decades Taviano has been the beating heart of Salento's floriculture and produce economy, renowned for its dawn flower market and carnations. Today digital storytelling preserves this heritage, sharing our roots with travellers and future generations."
              )}
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-[#e4dccb] bg-[#faf6ef] p-5 lg:col-span-4">
            <p className="text-xs font-bold text-[#1e2b22] uppercase">
              {t("Archivio Storico & Foto d'Epoca", "Historical Archive & Vintage Photos")}
            </p>
            <p className="text-xs leading-relaxed text-[#546158]">
              {t(
                "Consulta le mappe storiche, le gallerie fotografiche e i documenti del Mercato di Taviano.",
                "Explore vintage photos, maps and historical records of Taviano's market."
              )}
            </p>
            <a
              href="https://sites.google.com/view/mercato-taviano/home-page"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1e2b22] px-4 py-2.5 text-xs font-semibold text-[#faf6ef] hover:bg-[#2e563f]"
            >
              <span>{t("Apri Archivio Documentale", "Open Historical Archive")}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Patto Etico della Banca dei Semi (10%) */}
      <section className="mt-8 rounded-3xl border border-[#cfe0d7] bg-[#edf4f0] p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#2e563f]" />
            <div>
              <h2 className="text-base font-bold text-[#1e2b22]">
                {t(
                  "Banca dei Semi Custodi — La Regola del 10%",
                  "Custodian Seed Bank — The 10% Pledge"
                )}
              </h2>
              <p className="mt-1 text-sm text-[#354c3f]">
                {t(
                  "Chi riceve i semi o le talee di una cultivar storica si impegna a coltivarla con cura e a restituire il 10% dei semi prodotti alla fine della stagione. Così le radici restano vive.",
                  "Anyone receiving heritage seeds pledges to grow them with care and return 10% of the harvested seeds at season's end — keeping Salento's roots alive."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filtri Cultivar */}
      <div className="mt-8 flex flex-wrap gap-2">
        {[
          { id: "TUTTE", label: t("Tutte le 12 Cultivar", "All 12 Cultivars") },
          { id: "A rischio", label: t("A rischio estinzione", "At risk") },
          { id: "Slow Food", label: "Slow Food" },
          { id: "Autoctona", label: t("Autoctone", "Native") },
          { id: "Dimenticata", label: t("Frutti dimenticati", "Forgotten fruits") },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFiltroStato(f.id)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              filtroStato === f.id
                ? "border-[#1e2b22] bg-[#1e2b22] text-[#faf6ef]"
                : "border-[#e4dccb] bg-white text-[#1e2b22] hover:bg-[#f1eadd]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Griglia 12 Cultivar Storiche */}
      <section className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cultivarFiltrate.map((c) => (
          <article
            key={c.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#e4dccb] bg-white"
          >
            <div className="relative h-44 w-full overflow-hidden bg-[#f1eadd]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.foto}
                alt={lang === "en" ? c.nomeEn : c.nome}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span
                className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase ${
                  c.stato === "A rischio"
                    ? "bg-[#b85d3b] text-white"
                    : c.stato === "Slow Food"
                      ? "bg-[#2e563f] text-white"
                      : "bg-[#1e2b22] text-[#faf6ef]"
                }`}
              >
                {lang === "en" ? c.statoEn : c.stato}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#1e2b22]">
                  {lang === "en" ? c.nomeEn : c.nome}
                </h3>
                <p className="mt-0.5 text-xs italic text-[#7a6b55]">{c.latino}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#546158]">
                  {lang === "en" ? c.descrizioneEn : c.descrizione}
                </p>

                <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium text-[#3d4a41]">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#faf6ef] px-2 py-1">
                    <Droplets className="h-3 w-3 text-[#3b6b82]" />
                    {t("Acqua:", "Water:")} {c.acqua}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#faf6ef] px-2 py-1">
                    <Calendar className="h-3 w-3 text-[#b68938]" />
                    {c.raccolta}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedCultivar(c);
                  setEsito(null);
                }}
                className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#2e563f] bg-[#edf4f0] px-4 py-2.5 text-xs font-semibold text-[#2e563f] hover:bg-[#2e563f] hover:text-white"
              >
                <Sprout className="h-4 w-4" />
                <span>{t("Richiedi semi alla Banca", "Request seeds from Bank")}</span>
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Racconti Live dai Saperi Salentini (tabella condivisa su Supabase!) */}
      {saperi.length > 0 && (
        <section className="mt-14">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#2e563f] uppercase">
            <BookOpen className="h-4 w-4" />
            <span>
              {t(
                "Archivio Vivo · Sincronizzato con Saperi Salentini",
                "Living Memory · Synced with Salento Farmers' Archive"
              )}
            </span>
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1e2b22]">
            {t("Voci dagli Agricoltori Custodi", "Voices of Custodian Farmers")}
          </h2>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {saperi.map((s) => (
              <article
                key={s.id}
                className="rounded-3xl border border-[#e4dccb] bg-white p-6"
              >
                <span className="rounded-lg bg-[#f1eadd] px-2.5 py-1 text-xs font-bold text-[#2e563f]">
                  {s.coltura} · {s.stagione}
                </span>
                <h3 className="font-editorial mt-3 text-xl font-semibold text-[#1e2b22]">
                  {s.titolo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b584f]">
                  &ldquo;{s.racconto_originale}&rdquo;
                </p>
                <p className="mt-3 text-xs font-semibold text-[#b85d3b]">
                  — {s.testimone}, {s.localita}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Modale Richiesta Semi Custodi */}
      {selectedCultivar && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2b22]/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#e4dccb] bg-white p-6 sm:p-7">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#2e563f] uppercase">
                  {t("Banca dei Semi Custodi", "Custodian Seed Bank")}
                </p>
                <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1e2b22]">
                  {lang === "en" ? selectedCultivar.nomeEn : selectedCultivar.nome}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCultivar(null)}
                aria-label="Chiudi"
                className="rounded-lg border border-[#e4dccb] p-1.5 text-[#546158]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleRichiestaSemi} className="mt-5 space-y-3.5">
              <label className="block text-xs font-semibold text-[#1e2b22]">
                {t("Nome e Cognome *", "Full Name *")}
                <input
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#e4dccb] bg-[#faf6ef] px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-xs font-semibold text-[#1e2b22]">
                {t("Email *", "Email *")}
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#e4dccb] bg-[#faf6ef] px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-xs font-semibold text-[#1e2b22]">
                {t("Comune / Zona", "Town / Area")}
                <input
                  value={comune}
                  onChange={(e) => setComune(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#e4dccb] bg-[#faf6ef] px-3 py-2 text-sm"
                />
              </label>

              <label className="flex items-start gap-2 rounded-xl bg-[#edf4f0] p-3 text-xs text-[#1f4234]">
                <input
                  type="checkbox"
                  checked={impegno10}
                  onChange={(e) => setImpegno10(e.target.checked)}
                  className="mt-0.5 accent-[#2e563f]"
                />
                <span>
                  {t(
                    "Mi impegno a restituire il 10% dei semi prodotti alla Banca dei Semi Custodi di Taviano.",
                    "I pledge to return 10% of the harvested seeds to Taviano's Custodian Seed Bank."
                  )}
                </span>
              </label>

              <label className="block text-xs font-semibold text-[#1e2b22]">
                {t("Note (orto, terreno, scuola)", "Notes (garden, farm, school)")}
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#e4dccb] bg-[#faf6ef] px-3 py-2 text-sm"
                />
              </label>

              {esito && (
                <div
                  role="status"
                  className={`rounded-xl border p-3 text-xs font-medium ${
                    esito.ok
                      ? "border-[#2e563f] bg-[#edf4f0] text-[#1f4234]"
                      : "border-[#d8b49e] bg-[#fdf5f1] text-[#8f3f21]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {esito.ok && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    <span>{esito.testo}</span>
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2e563f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1e2b22] disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>{t("Invia richiesta semi", "Submit seed request")}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
