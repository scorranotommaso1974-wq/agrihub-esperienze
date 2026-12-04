"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  PRODOTTI_FILTRO_RICETTE,
  RICETTE_SALENTINE,
} from "@/data/ricette-salentine";
import {
  ChefHat,
  Clock,
  Sparkles,
  PlayCircle,
  Check,
  Sprout,
  ShieldAlert,
} from "lucide-react";

export function RicettarioSalentino() {
  const { lang, t } = useLanguage();
  const [selezionati, setSelezionati] = useState<string[]>([]);
  const [videoApertoId, setVideoApertoId] = useState<string | null>(null);

  function toggleProdotto(id: string) {
    setSelezionati((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const ricetteFiltrate =
    selezionati.length === 0
      ? RICETTE_SALENTINE
      : RICETTE_SALENTINE.filter((r) =>
          selezionati.some((sel) => r.prodottiChiave.includes(sel))
        );

  return (
    <section
      id="ricettario"
      className="mx-auto max-w-6xl px-5 pb-16 sm:px-8"
    >
      <div className="rounded-3xl border border-[#e4dccb] bg-white p-6 sm:p-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#b85d3b] uppercase">
            <ChefHat className="h-4 w-4" />
            <span>
              {t(
                "Dalla Terra alla Tavola · Cultivar & Prati Edibili Sicuri",
                "From Field to Table · Cultivars & Safe Edible Meadows"
              )}
            </span>
          </div>
          <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#1e2b22] sm:text-3xl">
            {t(
              "Ricettario Tipico Salentino per Prodotto & Erbe di Campo",
              "Salento Recipe Finder by Cultivar & Edible Meadow Greens"
            )}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#546158]">
            {t(
              "Seleziona uno o più prodotti raccolti a Taviano (Patata Sieglinde, Carota di Sant'Ippazio, Cavolo Mugnulo, Erbe di Campo coltivate, Frisella, Olio EVO…): il portale ti propone subito le ricette tipiche con i consigli e i video dei produttori locali.",
              "Select one or more Salento ingredients you harvested or bought in Taviano: discover authentic family recipes with step-by-step guides, farmers' secrets, and producer videos."
            )}
          </p>
        </div>

        {/* Avviso Sicurezza Prati Edibili — Zero Fai-da-Te */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border-2 border-[#d97706]/45 bg-[#fffbeb] p-4 text-xs leading-relaxed text-[#78350f]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" />
          <div>
            <p className="font-bold text-[#92400e] uppercase">
              {t(
                "Sicurezza sui Prati Edibili & Erbe Spontanee — No al Fai-da-Te",
                "Edible Meadow Safety Notice — Never Forage Unsupervised"
              )}
            </p>
            <p className="mt-1">
              {t(
                "Proprio come per i funghi, alcune piante selvatiche del Mediterraneo sono tossiche e facilmente confondibili con le specie commestibili. Non raccogliere né consumare mai erbe spontanee in autonomia o affidandoti ad app fotografiche: scegli sempre erbe provenienti da prati edibili coltivati e tracciati al Mercato di Taviano oppure partecipa esclusivamente a passeggiate botaniche guidate da esperti abilitati.",
                "Just like wild mushrooms, several Mediterranean wild plants are toxic and can closely resemble edible greens. Never pick or eat wild plants on your own or rely on photo-ID apps: always buy traced cultivated greens from local Taviano growers or join guided walks led by certified botanists."
              )}
            </p>
          </div>
        </div>

        {/* Selettore Prodotti */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold tracking-wider text-[#2e563f] uppercase">
              {t(
                "1. Scegli i prodotti che hai nel cestino:",
                "1. Pick the ingredients in your basket:"
              )}
            </p>
            {selezionati.length > 0 && (
              <button
                type="button"
                onClick={() => setSelezionati([])}
                className="text-xs font-semibold text-[#b85d3b] underline"
              >
                {t("Mostra tutte le ricette", "Show all recipes")}
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {PRODOTTI_FILTRO_RICETTE.map((p) => {
              const active = selezionati.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => toggleProdotto(p.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#2e563f] bg-[#2e563f] text-white"
                      : "border-[#e4dccb] bg-[#faf6ef] text-[#1e2b22] hover:border-[#2e563f]"
                  }`}
                >
                  {active ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Sprout className="h-3.5 w-3.5 text-[#2e563f]" />
                  )}
                  <span>{lang === "en" ? p.en : p.it}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Griglia Ricette */}
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {ricetteFiltrate.map((r) => {
            const ingredienti = lang === "en" ? r.ingredientiEn : r.ingredienti;
            const passaggi = lang === "en" ? r.passaggiEn : r.passaggi;
            const isVideoOpen = videoApertoId === r.id;

            return (
              <article
                key={r.id}
                className="flex flex-col justify-between rounded-2xl border border-[#e4dccb] bg-[#faf6ef] p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#2e563f]">
                      {r.produttore}
                    </span>
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-[#546158]">
                      <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5">
                        <Clock className="h-3 w-3 text-[#b85d3b]" />
                        {r.tempo}
                      </span>
                      <span className="rounded-md bg-white px-2 py-0.5">
                        {lang === "en" ? r.difficoltaEn : r.difficolta}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-editorial mt-2 text-xl font-semibold text-[#1e2b22]">
                    {lang === "en" ? r.titoloEn : r.titolo}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4b584f]">
                    {lang === "en" ? r.descrizioneEn : r.descrizione}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {r.prodottiChiave.map((pk) => (
                      <span
                        key={pk}
                        className="rounded-md bg-[#edf4f0] px-2 py-0.5 text-[10px] font-bold text-[#2e563f]"
                      >
                        {pk}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-3 rounded-xl bg-white p-4 text-xs sm:grid-cols-2">
                    <div>
                      <p className="font-bold text-[#1e2b22]">
                        {t("Ingredienti", "Ingredients")}
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#4b584f]">
                        {ingredienti.map((ing) => (
                          <li key={ing}>{ing}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-bold text-[#1e2b22]">
                        {t("Preparazione", "Method")}
                      </p>
                      <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[#4b584f]">
                        {passaggi.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-[#cfe0d7] bg-[#edf4f0] p-3 text-xs text-[#234230]">
                    <p className="inline-flex items-center gap-1.5 font-bold">
                      <Sparkles className="h-3.5 w-3.5 text-[#b85d3b]" />
                      <span>
                        {t("Il segreto del produttore:", "Farmer's secret:")}
                      </span>
                    </p>
                    <p className="mt-1 leading-relaxed">
                      {lang === "en" ? r.segretoProduttoreEn : r.segretoProduttore}
                    </p>
                  </div>
                </div>

                {/* Video Tutorial Produttore */}
                <div className="mt-4 border-t border-[#e4dccb] pt-3">
                  {r.videoUrl ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setVideoApertoId(isVideoOpen ? null : r.id)
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-[#1e2b22] px-4 py-2 text-xs font-semibold text-[#faf6ef] hover:bg-[#b85d3b]"
                      >
                        <PlayCircle className="h-4 w-4" />
                        <span>
                          {isVideoOpen
                            ? t("Chiudi video del produttore", "Close producer video")
                            : t("Guarda video tutorial del produttore", "Watch producer video tutorial")}
                        </span>
                      </button>
                      {isVideoOpen && (
                        <div className="mt-3 aspect-video overflow-hidden rounded-xl border border-[#e4dccb]">
                          <iframe
                            src={r.videoUrl}
                            title={r.titolo}
                            className="h-full w-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#546158]">
                      <PlayCircle className="h-3.5 w-3.5 text-[#b85d3b]" />
                      <span>
                        {t(
                          "Video-ricetta in produzione con gli agricoltori custodi di Taviano.",
                          "Video tutorial in production with Taviano's custodian farmers."
                        )}
                      </span>
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
