"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { GIORNATE_RACCOLTO } from "@/data/giornate-raccolta";
import {
  Star,
  MessageSquareHeart,
  Send,
  Loader2,
  CheckCircle2,
  MapPin,
} from "lucide-react";

interface Recensione {
  id: number;
  created_at: string;
  esperienza: string;
  autore: string;
  citta: string;
  voto: number;
  commento: string;
}

const OPZIONI_ESPERIENZE = [
  ...GIORNATE_RACCOLTO.map((g) => g.titolo),
  "Le 9 Vie del Gusto & Mappa del Salento",
  "Cultivar Antiche & Banca dei Semi Custodi",
];

export function RecensioniEsperienze() {
  const { t } = useLanguage();
  const [recensioni, setRecensioni] = useState<Recensione[]>([]);
  const [esperienza, setEsperienza] = useState(OPZIONI_ESPERIENZE[0]);
  const [autore, setAutore] = useState("");
  const [citta, setCitta] = useState("");
  const [voto, setVoto] = useState(5);
  const [commento, setCommento] = useState("");
  const [loading, setLoading] = useState(false);
  const [esito, setEsito] = useState<{ ok: boolean; testo: string } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/recensioni")
      .then((r) => r.json())
      .then((json) => {
        if (active && Array.isArray(json.recensioni)) {
          setRecensioni(json.recensioni as Recensione[]);
        }
      })
      .catch(() => {
        // silenzioso
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setEsito(null);
    try {
      const res = await fetch("/api/recensioni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          esperienza,
          autore,
          citta: citta.trim() || "Salento",
          voto,
          commento,
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok && json.recensione) {
        setRecensioni((prev) => [json.recensione as Recensione, ...prev]);
        setEsito({ ok: true, testo: json.message });
        setAutore("");
        setCitta("");
        setCommento("");
        setVoto(5);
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
    <section
      id="opinioni"
      className="mx-auto max-w-6xl px-5 pb-16 sm:px-8"
    >
      <div className="rounded-3xl border border-[#e4dccb] bg-white p-6 sm:p-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#b85d3b] uppercase">
            <MessageSquareHeart className="h-4 w-4" />
            <span>
              {t(
                "Diario dei Visitatori · Opinioni Reali",
                "Visitors' Guestbook · Real Reviews"
              )}
            </span>
          </div>
          <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#1e2b22] sm:text-3xl">
            {t(
              "Racconta la tua esperienza a Taviano",
              "Share your Salento farm experience"
            )}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#546158]">
            {t(
              "Hai partecipato a una Giornata del Raccolto o percorso una Via del Gusto? Lascia la tua opinione per aiutare altri viaggiatori e i produttori locali (nessuna email viene pubblicata).",
              "Joined a Harvest Day or explored one of our Taste Trails? Leave a short review to help future travellers and local farmers (no email is ever published)."
            )}
          </p>
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-12">
          {/* Form Opinione */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-[#e4dccb] bg-[#faf6ef] p-5 lg:col-span-5"
          >
            <label className="block text-xs font-semibold text-[#1e2b22]">
              {t("Esperienza vissuta *", "Experience *")}
              <select
                value={esperienza}
                onChange={(e) => setEsperienza(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#e4dccb] bg-white px-3 py-2 text-xs"
              >
                {OPZIONI_ESPERIENZE.map((op) => (
                  <option key={op} value={op}>
                    {op}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-[#1e2b22]">
                {t("Nome o Famiglia *", "First name / Family *")}
                <input
                  required
                  value={autore}
                  onChange={(e) => setAutore(e.target.value)}
                  placeholder={t("Es. Marco & Sara", "e.g. Claire D.")}
                  className="mt-1 w-full rounded-lg border border-[#e4dccb] bg-white px-3 py-2 text-xs"
                />
              </label>

              <label className="block text-xs font-semibold text-[#1e2b22]">
                {t("Città / Provenienza", "City / Country")}
                <input
                  value={citta}
                  onChange={(e) => setCitta(e.target.value)}
                  placeholder={t("Es. Lecce / Milano", "e.g. London / Rome")}
                  className="mt-1 w-full rounded-lg border border-[#e4dccb] bg-white px-3 py-2 text-xs"
                />
              </label>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#1e2b22]">
                {t("Valutazione *", "Rating *")}
              </span>
              <div className="mt-1.5 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setVoto(n)}
                    aria-label={`${n} stelle`}
                    className="rounded-lg p-1 hover:bg-white"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        n <= voto
                          ? "fill-[#e2b96f] text-[#b68938]"
                          : "text-[#cfc6b4]"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-bold text-[#1e2b22]">
                  {voto}/5
                </span>
              </div>
            </div>

            <label className="block text-xs font-semibold text-[#1e2b22]">
              {t("La tua opinione & consigli per altri visitatori *", "Your review & tips *")}
              <textarea
                required
                rows={3}
                value={commento}
                onChange={(e) => setCommento(e.target.value)}
                placeholder={t(
                  "Cosa ti è piaciuto di più? Cosa consiglieresti a chi verrà dopo di te?",
                  "What did you love most? Any tips for future visitors?"
                )}
                className="mt-1 w-full rounded-lg border border-[#e4dccb] bg-white px-3 py-2 text-xs"
              />
            </label>

            {esito && (
              <div
                role="status"
                className={`rounded-xl border p-3 text-xs font-medium ${
                  esito.ok
                    ? "border-[#2e563f] bg-[#edf4f0] text-[#1e2b22]"
                    : "border-[#d8b49e] bg-[#f8ebe5] text-[#7c371d]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {esito.ok && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2e563f]" />}
                  <span>{esito.testo}</span>
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1e2b22] px-4 py-2.5 text-xs font-semibold text-[#faf6ef] hover:bg-[#b85d3b] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span>{t("Pubblica la tua opinione", "Post your review")}</span>
            </button>
          </form>

          {/* Bacheca Recensioni */}
          <div className="space-y-4 lg:col-span-7">
            {recensioni.map((rec) => (
              <article
                key={rec.id}
                className="rounded-2xl border border-[#efe7d8] bg-[#faf6ef] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#e6f0ea] px-2.5 py-0.5 text-[11px] font-bold text-[#2e563f]">
                    {rec.esperienza}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rec.voto
                            ? "fill-[#e2b96f] text-[#b68938]"
                            : "text-[#d9d0be]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#1e2b22]">
                  &ldquo;{rec.commento}&rdquo;
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#546158]">
                  <span>{rec.autore}</span>
                  <span>·</span>
                  <MapPin className="h-3 w-3 text-[#b85d3b]" />
                  <span>{rec.citta}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
