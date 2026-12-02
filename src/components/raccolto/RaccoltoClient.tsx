"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  GIORNATE_RACCOLTO,
  type GiornataRaccolto,
  type MeseRaccolto,
} from "@/data/giornate-raccolta";
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  CheckCircle2,
  Send,
  Loader2,
  X,
  Sun,
} from "lucide-react";

export function RaccoltoClient() {
  const { lang, t } = useLanguage();
  const [mese, setMese] = useState<"tutti" | MeseRaccolto>("tutti");
  const [tipo, setTipo] = useState<"tutti" | "gratuito" | "esperienziale">("tutti");

  const [selected, setSelected] = useState<GiornataRaccolto | null>(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [partecipanti, setPartecipanti] = useState(2);
  const [dataPref, setDataPref] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [esito, setEsito] = useState<{ ok: boolean; testo: string } | null>(null);

  const filtrate = GIORNATE_RACCOLTO.filter((g) => {
    const okMese = mese === "tutti" || g.mese === mese;
    const okTipo = tipo === "tutti" || g.tipo === tipo;
    return okMese && okTipo;
  });

  async function handlePrenota(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setLoading(true);
    setEsito(null);

    try {
      const res = await fetch("/api/prenotazioni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo_esperienza: "raccolto",
          esperienza_id: selected.id,
          esperienza_titolo: lang === "en" ? selected.titoloEn : selected.titolo,
          produttore: selected.produttore,
          data_preferita: dataPref,
          partecipanti,
          nome,
          email,
          telefono,
          lingua: lang,
          note,
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setEsito({ ok: true, testo: json.message });
        setNome("");
        setEmail("");
        setTelefono("");
        setNote("");
      } else {
        setEsito({
          ok: false,
          testo:
            json.error ||
            t("Controlla i campi e riprova.", "Please check the fields and try again."),
        });
      }
    } catch {
      setEsito({
        ok: false,
        testo: t("Errore di connessione.", "Connection error."),
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-widest text-[#b85d3b] uppercase">
          {t("Esperienze Agricole Km0 · Basso Salento", "Zero-Km Farm Experiences · Southern Salento")}
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1e2b22] sm:text-4xl">
          {t("Le Giornate del Raccolto", "The Harvest Days")}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#546158]">
          {t(
            "Vivi il campo al mattino presto insieme ai produttori di Taviano (Sarcinella, Colaianni, Margari e i floricoltori locali): prenoti online, raccogli con le tue mani e porti a casa i sapori autentici del Salento.",
            "Join Taviano's family farms at sunrise: book online, harvest directly from the trees and fields, and take home the true flavours of Southern Salento."
          )}
        </p>
      </header>

      {/* Come funziona */}
      <section className="mt-7 grid gap-4 rounded-3xl border border-[#e4dccb] bg-[#1e2b22] p-6 text-[#faf6ef] sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            titolo: t("Dove", "Where"),
            desc: t(
              "Campi reali a Taviano e dintorni. Il punto esatto arriva via email dopo la prenotazione.",
              "Real family farms around Taviano. Exact coordinates are emailed upon confirmation."
            ),
          },
          {
            titolo: t("Quando", "When"),
            desc: t(
              "Al mattino presto (06:00–10:00) quando l'aria del Salento è fresca e profumata.",
              "Early mornings (06:00–10:00) while the Salento countryside is cool and fragrant."
            ),
          },
          {
            titolo: t("Cosa portare", "What to bring"),
            desc: t(
              "Scarpe comode, cappello, borraccia d'acqua e una borsa per il tuo raccolto.",
              "Comfortable shoes, sun hat, water bottle, and a basket or tote for your harvest."
            ),
          },
          {
            titolo: t("Formula trasparente", "Fair pricing"),
            desc: t(
              "Molte giornate sono a ingresso gratuito (paghi solo ciò che raccogli); altre includono colazione o laboratorio.",
              "Many days have free entry (pay only for what you pick); workshop days include breakfast or jars."
            ),
          },
        ].map((item) => (
          <div key={item.titolo} className="rounded-2xl bg-white/5 p-4">
            <h2 className="text-xs font-bold tracking-wider text-[#e2b96f] uppercase">
              {item.titolo}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-white/80">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Filtri Mese e Tipologia */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "tutti", it: "Tutti i mesi", en: "All months" },
              { id: "giugno", it: "Giugno", en: "June" },
              { id: "luglio", it: "Luglio", en: "July" },
              { id: "agosto", it: "Agosto", en: "August" },
              { id: "settembre", it: "Settembre", en: "September" },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMese(m.id)}
              aria-pressed={mese === m.id}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold ${
                mese === m.id
                  ? "border-[#1e2b22] bg-[#1e2b22] text-[#faf6ef]"
                  : "border-[#e4dccb] bg-white text-[#1e2b22] hover:bg-[#f1eadd]"
              }`}
            >
              {lang === "en" ? m.en : m.it}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {(
            [
              { id: "tutti", it: "Tutte", en: "All" },
              { id: "gratuito", it: "Ingresso gratuito", en: "Free entry" },
              { id: "esperienziale", it: "Con laboratorio", en: "Workshop" },
            ] as const
          ).map((tp) => (
            <button
              key={tp.id}
              type="button"
              onClick={() => setTipo(tp.id)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                tipo === tp.id
                  ? "border-[#b85d3b] bg-[#fdf5f1] text-[#964427]"
                  : "border-[#e4dccb] bg-white text-[#546158]"
              }`}
            >
              {lang === "en" ? tp.en : tp.it}
            </button>
          ))}
        </div>
      </div>

      {/* Griglia Giornate */}
      <section className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtrate.map((g) => (
          <article
            key={g.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#e4dccb] bg-white"
          >
            <div className="relative h-44 w-full overflow-hidden bg-[#f1eadd]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={g.foto}
                alt={lang === "en" ? g.titoloEn : g.titolo}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span
                className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold ${
                  g.tipo === "gratuito"
                    ? "bg-[#2e563f] text-white"
                    : "bg-[#b68938] text-white"
                }`}
              >
                {g.tipo === "gratuito"
                  ? t("Ingresso gratuito", "Free entry")
                  : t("Esperienza & Degustazione", "Workshop & Tasting")}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#b85d3b] uppercase">
                  {lang === "en" ? g.periodoEn : g.periodo}
                </p>
                <h2 className="font-editorial mt-1 text-xl font-semibold text-[#1e2b22]">
                  {lang === "en" ? g.titoloEn : g.titolo}
                </h2>
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#2e563f]">
                  <MapPin className="h-3.5 w-3.5" />
                  {g.produttore}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#546158]">
                  {lang === "en" ? g.descEn : g.desc}
                </p>

                <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold text-[#3d4a41]">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#faf6ef] px-2 py-1">
                    <Clock className="h-3 w-3 text-[#b85d3b]" />
                    {g.orario}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#faf6ef] px-2 py-1">
                    <Users className="h-3 w-3 text-[#2e563f]" />
                    max {g.maxPartecipanti}
                  </span>
                </div>

                <p className="mt-3 text-xs font-semibold text-[#1e2b22]">
                  {lang === "en" ? g.quotaEn : g.quota}
                </p>

                {/* Cosa consigliamo di portare (feedback studenti) */}
                <div className="mt-3 rounded-xl border border-[#e4dccb] bg-[#faf6ef] p-3">
                  <p className="text-[10px] font-bold tracking-wider text-[#2e563f] uppercase">
                    {t("Cosa consigliamo di portare:", "What to bring:")}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[11px] leading-snug text-[#4b584f]">
                    {(lang === "en" ? g.cosaPortareEn : g.cosaPortare).map(
                      (item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span className="mt-0.5 text-[#b85d3b]">•</span>
                          <span>{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelected(g);
                  setEsito(null);
                }}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1e2b22] px-4 py-2.5 text-xs font-semibold text-[#faf6ef] hover:bg-[#b85d3b]"
              >
                <Sun className="h-4 w-4" />
                <span>{t("Prenota questa giornata", "Book this harvest day")}</span>
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Modale Prenotazione Reale su Supabase */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2b22]/75 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#e4dccb] bg-white p-6 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#b85d3b] uppercase">
                  {selected.produttore}
                </p>
                <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1e2b22]">
                  {lang === "en" ? selected.titoloEn : selected.titolo}
                </h2>
                <p className="mt-1 text-xs text-[#546158]">
                  {lang === "en" ? selected.quotaEn : selected.quota}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Chiudi"
                className="rounded-lg border border-[#e4dccb] p-1.5 text-[#546158] hover:bg-[#faf6ef]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePrenota} className="mt-5 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-[#1e2b22]">
                  {t("Nome e Cognome *", "Full Name *")}
                  <input
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Mario Rossi"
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
                    placeholder="nome@esempio.it"
                    className="mt-1 w-full rounded-xl border border-[#e4dccb] bg-[#faf6ef] px-3 py-2 text-sm"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <label className="block text-xs font-semibold text-[#1e2b22]">
                  {t("Data preferita *", "Preferred date *")}
                  <input
                    required
                    type="date"
                    value={dataPref}
                    onChange={(e) => setDataPref(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#e4dccb] bg-[#faf6ef] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-semibold text-[#1e2b22]">
                  {t("Partecipanti", "Guests")}
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={partecipanti}
                    onChange={(e) => setPartecipanti(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-[#e4dccb] bg-[#faf6ef] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-semibold text-[#1e2b22]">
                  {t("Telefono", "Phone")}
                  <input
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="+39 ..."
                    className="mt-1 w-full rounded-xl border border-[#e4dccb] bg-[#faf6ef] px-3 py-2 text-sm"
                  />
                </label>
              </div>

              <label className="block text-xs font-semibold text-[#1e2b22]">
                {t("Note o gruppo (es. famiglie, scuola, allergie)", "Notes (e.g. family, school group)")}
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
                  className={`rounded-xl border p-3.5 text-xs font-medium ${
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#b85d3b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#964427] disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>
                  <Calendar className="mr-1 inline h-4 w-4" />
                  {t("Invia richiesta di prenotazione", "Send booking request")}
                </span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
