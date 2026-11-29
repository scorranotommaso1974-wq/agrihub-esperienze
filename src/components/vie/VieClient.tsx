"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import { useLanguage } from "@/context/LanguageContext";
import { VIE_DEL_GUSTO, type ViaDelGusto } from "@/data/vie-del-gusto";
import {
  Clock,
  Route,
  Calendar,
  QrCode,
  Printer,
  Headphones,
  ExternalLink,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const VieMap = dynamic(() => import("@/components/vie/VieMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] w-full items-center justify-center rounded-2xl border border-[#e4dccb] bg-[#f1eadd] text-sm text-[#546158] sm:h-[440px]">
      Caricamento mappa interattiva di Taviano...
    </div>
  ),
});

const INCLUSIONE_URL =
  process.env.NEXT_PUBLIC_INCLUSIONE_URL || "https://agrihub-inclusione.vercel.app";

export function VieClient() {
  const { lang, t } = useLanguage();
  const [categoria, setCategoria] = useState<string>("tutte");
  const [selectedId, setSelectedId] = useState<string>(VIE_DEL_GUSTO[0].id);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const vieFiltrate =
    categoria === "tutte"
      ? VIE_DEL_GUSTO
      : VIE_DEL_GUSTO.filter((v) => v.categoria === categoria);

  const selectedVia: ViaDelGusto =
    VIE_DEL_GUSTO.find((v) => v.id === selectedId) ?? VIE_DEL_GUSTO[0];

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  // Genera QR stampabile per il cartello fisico della tappa
  useEffect(() => {
    let active = true;
    const baseUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/vie#${selectedVia.id}`
        : `https://agrihub-esperienze.vercel.app/vie#${selectedVia.id}`;

    QRCode.toDataURL(baseUrl, {
      width: 220,
      margin: 2,
      color: { dark: "#1e2b22", light: "#ffffff" },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });

    return () => {
      active = false;
    };
  }, [selectedVia.id]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-bold tracking-widest text-[#b85d3b] uppercase">
          {t("Turismo Lento · Taviano & Basso Salento", "Slow Tourism · Taviano & Southern Salento")}
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#1e2b22] sm:text-4xl">
          {t("Le 9 Vie del Gusto & Mappa Interattiva", "The 9 Taste Trails & Interactive Map")}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#546158]">
          {t(
            "Seleziona un punto sulla mappa (OpenStreetMap o Satellite) oppure scegli un itinerario qui sotto per scoprire le tappe, i produttori e il cartello QR stampabile.",
            "Click a pin on the map (Map or Satellite view) or choose an itinerary below to explore stops, local producers, and printable QR trail signs."
          )}
        </p>
      </header>

      {/* Filtri categoria */}
      <div className="no-print mt-7 flex flex-wrap gap-2">
        {[
          { id: "tutte", label: t("Tutte le 9 Vie", "All 9 Trails") },
          { id: "filiera", label: t("Filiere Tipiche", "Local Supply Chains") },
          { id: "slowfood", label: t("Slow Food & Orti", "Slow Food & Gardens") },
          { id: "dop", label: t("DOP, Olio & Vino", "PDO, Olive Oil & Wine") },
          { id: "lento", label: t("Sentieri & Accessibili", "Slow Lanes & Accessible") },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setCategoria(f.id)}
            aria-pressed={categoria === f.id}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
              categoria === f.id
                ? "border-[#1e2b22] bg-[#1e2b22] text-[#faf6ef]"
                : "border-[#e4dccb] bg-white text-[#1e2b22] hover:bg-[#f1eadd]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Mappa Interattiva OSM + Satellite */}
      <section className="no-print mt-6">
        <VieMap
          vie={vieFiltrate}
          selectedId={selectedVia.id}
          lang={lang}
          onSelect={handleSelect}
        />
      </section>

      {/* Griglia 9 Itinerari */}
      <section className="no-print mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {vieFiltrate.map((v) => {
          const active = v.id === selectedVia.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedId(v.id)}
              className={`group flex flex-col overflow-hidden rounded-3xl border bg-white text-left transition-colors ${
                active
                  ? "border-2 border-[#b85d3b] shadow-sm"
                  : "border-[#e4dccb] hover:border-[#b68938]"
              }`}
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#f1eadd]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={v.foto}
                  alt={lang === "en" ? v.titoloEn : v.titolo}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  className="absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold text-white"
                  style={{ backgroundColor: v.colore }}
                >
                  {lang === "en" ? v.stagioneEn : v.stagione}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#1e2b22]">
                    {lang === "en" ? v.titoloEn : v.titolo}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#b85d3b]">
                    {lang === "en" ? v.sottotitoloEn : v.sottotitolo}
                  </p>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#546158]">
                    {lang === "en" ? v.descEn : v.desc}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#f1eadd] pt-3 text-[11px] font-semibold text-[#3d4a41]">
                  <span className="inline-flex items-center gap-1">
                    <Route className="h-3.5 w-3.5 text-[#b85d3b]" />
                    {v.km}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#2e563f]" />
                    {v.durata}
                  </span>
                  <span>· {lang === "en" ? v.difficoltaEn : v.difficolta}</span>
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Scheda Dettagliata Itinerario Selezionato + Cartello QR Stampabile */}
      <section
        id={selectedVia.id}
        className="mt-12 rounded-3xl border border-[#e4dccb] bg-white p-6 sm:p-9"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: selectedVia.colore }}
            >
              <Calendar className="h-3.5 w-3.5" />
              {lang === "en" ? selectedVia.stagioneEn : selectedVia.stagione} ·{" "}
              {selectedVia.km} · {selectedVia.durata}
            </span>

            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#1e2b22]">
              {lang === "en" ? selectedVia.titoloEn : selectedVia.titolo}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4b584f]">
              {lang === "en" ? selectedVia.descEn : selectedVia.desc}
            </p>

            {/* Prodotti */}
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedVia.prodotti.map((p) => (
                <span
                  key={p}
                  className="rounded-lg bg-[#f1eadd] px-3 py-1 text-xs font-semibold text-[#1e2b22]"
                >
                  {p}
                </span>
              ))}
            </div>

            {/* Audio Podcast (se presente, es. Via dei Sentieri) */}
            {selectedVia.audioUrl && (
              <div className="no-print mt-6 rounded-2xl border border-[#e4dccb] bg-[#faf6ef] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#b85d3b] uppercase">
                  <Headphones className="h-4 w-4" />
                  <span>{t("Audio-guida del sentiero", "Trail audio story")}</span>
                </div>
                <audio controls preload="none" className="mt-2.5 w-full">
                  <source src={selectedVia.audioUrl} type="audio/mp4" />
                </audio>
              </div>
            )}

            {/* Tappe del percorso */}
            <h3 className="font-editorial mt-7 text-xl font-semibold text-[#1e2b22]">
              {t("Le Tappe del Percorso", "Itinerary Stops")}
            </h3>
            <ol className="mt-4 space-y-4">
              {selectedVia.tappe.map((tappa, idx) => (
                <li
                  key={tappa.nome}
                  className="rounded-2xl border border-[#ece4d5] bg-[#faf6ef] p-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: selectedVia.colore }}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-[#546158] uppercase">
                        {lang === "en" ? tappa.tipoEn : tappa.tipo}
                      </p>
                      <h4 className="text-base font-bold text-[#1e2b22]">
                        {lang === "en" ? tappa.nomeEn : tappa.nome}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#4b584f]">
                        {lang === "en" ? tappa.descEn : tappa.desc}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            {/* Link utili (ThingLink 360 / Agri-Hub Inclusione) */}
            <div className="no-print mt-6 flex flex-wrap gap-3">
              {selectedVia.thinglinkUrl && (
                <a
                  href={selectedVia.thinglinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#2e563f] bg-[#edf4f0] px-4 py-2 text-xs font-semibold text-[#2e563f] hover:bg-[#dfece5]"
                >
                  <span>{t("Apri Panorama 360° ThingLink", "Open 360° ThingLink View")}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {selectedVia.linkInclusione && (
                <a
                  href={`${INCLUSIONE_URL}/sensoriale`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2e563f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e2b22]"
                >
                  <span>{t("Apri Percorsi Sensoriali su Agri-Hub Inclusione", "Open Sensory Trails Portal")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Cartello QR Stampabile per Segnaletica Fisica */}
          <aside className="flex flex-col items-center justify-between rounded-3xl border border-[#e4dccb] bg-[#faf6ef] p-6 text-center lg:col-span-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#b85d3b] uppercase">
                <QrCode className="h-4 w-4" />
                <span>{t("Segnaletica Fisica QR", "Printable Trail QR Sign")}</span>
              </div>
              <h3 className="font-editorial mt-2 text-lg font-semibold text-[#1e2b22]">
                {lang === "en" ? selectedVia.titoloEn : selectedVia.titolo}
              </h3>
              <p className="mt-1 text-xs text-[#546158]">
                {t(
                  "Stampa questo codice QR e applicalo su serre, muretti o bacheche: i visitatori aprono subito tappe e audio-guida.",
                  "Print and mount this QR code at trailheads or farms so visitors can open route stops immediately."
                )}
              </p>

              <div className="mt-5 inline-flex rounded-2xl border border-[#e4dccb] bg-white p-3">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt={`QR Code ${selectedVia.titolo}`}
                    className="h-44 w-44"
                  />
                ) : (
                  <div className="flex h-44 w-44 items-center justify-center text-xs text-[#546158]">
                    QR...
                  </div>
                )}
              </div>

              <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2e563f]">
                <MapPin className="h-3.5 w-3.5" />
                Taviano (LE) · {selectedVia.lat.toFixed(4)}, {selectedVia.lng.toFixed(4)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="no-print mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1e2b22] px-4 py-2.5 text-xs font-semibold text-[#faf6ef] hover:bg-[#2e563f]"
            >
              <Printer className="h-4 w-4" />
              <span>{t("Stampa Cartello QR", "Print QR Trail Sign")}</span>
            </button>
          </aside>
        </div>
      </section>
    </div>
  );
}
