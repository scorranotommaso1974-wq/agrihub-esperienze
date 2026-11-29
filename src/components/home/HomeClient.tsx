"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  Compass,
  Sun,
  Sprout,
  ArrowRight,
  Headphones,
  Calendar,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const PODCAST_URL =
  "https://tevlgufdcqshlbvwfhey.supabase.co/storage/v1/object/public/agri.assets/Dai_fiori_agli_ombrelloni_in_quattro_scatti.m4a";
const PILOTA_URL =
  process.env.NEXT_PUBLIC_PILOTA_URL || "https://agrihub-pilota.vercel.app";
const INCLUSIONE_URL =
  process.env.NEXT_PUBLIC_INCLUSIONE_URL || "https://agrihub-inclusione.vercel.app";

export function HomeClient() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      {/* Hero Editoriale Salento */}
      <section className="overflow-hidden rounded-3xl border border-[#e4dccb] bg-white">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center p-8 sm:p-11 lg:col-span-6">
            <p className="text-xs font-bold tracking-widest text-[#b85d3b] uppercase">
              {t(
                "Taviano & Marina di Mancaversa · Basso Salento",
                "Taviano & Marina di Mancaversa · Southern Salento"
              )}
            </p>
            <h1 className="font-editorial mt-3 text-4xl leading-[1.08] font-semibold text-[#1e2b22] sm:text-5xl">
              {t(
                "Dove il Mare Incontra le Radici della Terra",
                "Where the Ionian Sea Meets Ancient Roots"
              )}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#546158]">
              {t(
                "Cammina lungo le 9 Vie del Gusto tra muretti a secco e serre di garofani, raccogli i frutti direttamente con gli agricoltori di Taviano e scopri le 12 cultivar antiche custodite nel nostro territorio.",
                "Walk 9 slow Taste Trails between UNESCO dry-stone walls and fragrant flower greenhouses, join authentic morning Harvest Days with Taviano farmers, and discover 12 heirloom Salento cultivars."
              )}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/vie"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1e2b22] px-5 py-3 text-sm font-semibold text-[#faf6ef] hover:bg-[#2e563f]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{t("Esplora le Vie del Gusto", "Explore Taste Trails")}</span>
              </Link>
              <Link
                href="/raccolto"
                className="inline-flex items-center gap-2 rounded-xl border border-[#b85d3b] bg-[#fdf5f1] px-5 py-3 text-sm font-semibold text-[#964427] hover:bg-[#faeae2]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{t("Prenota una Raccolta", "Book a Harvest Day")}</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:col-span-6 lg:min-h-[430px]">
            <Image
              src="/images/salento-esperienze-hero.jpg"
              alt="Tavola rurale salentina su terrazza di masseria tra uliveti, muretti a secco e Mar Ionio con pomodori, olio EVO, fichi, garofani e friselle"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Manifesto Destagionalizzazione + Audio Podcast Reale */}
      <section className="mt-10 rounded-3xl border border-[#dfd5c1] bg-[#f1eadd] p-6 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#2e563f] uppercase">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>
                {t(
                  "Destagionalizzazione · Febbraio — Novembre",
                  "Year-Round Slow Travel · February — November"
                )}
              </span>
            </div>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#1e2b22]">
              {t(
                "Dai Fiori agli Ombrelloni: un Salento vivo tutto l'anno",
                "From Flower Greenhouses to the Sea: Salento Beyond Summer"
              )}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4b584f]">
              {t(
                "A soli 6 km dalle spiagge di Marina di Mancaversa, la campagna di Taviano offre esperienze autentiche in ogni mese: i garofani a primavera, pomodori e angurie gialle d'estate, vendemmia, fichi e olio nuovo in autunno.",
                "Just 6 km inland from Marina di Mancaversa's coast, Taviano's countryside welcomes visitors across all four seasons: spring carnations, summer heirloom tomatoes, autumn grape harvests and new extra virgin olive oil."
              )}
            </p>
          </div>

          <div className="rounded-2xl border border-[#dcd2be] bg-white p-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#b85d3b] uppercase">
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>{t("Audio-Racconto del Territorio", "Local Audio Story")}</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[#1e2b22]">
              Dai fiori agli ombrelloni in quattro scatti
            </p>
            <audio controls preload="none" className="mt-3 w-full">
              <source src={PODCAST_URL} type="audio/mp4" />
            </audio>
          </div>
        </div>
      </section>

      {/* I 3 Pilastri Esperienziali */}
      <section className="mt-14">
        <p className="text-xs font-bold tracking-widest text-[#b85d3b] uppercase">
          {t("Tre modi di vivere Taviano", "Three ways to experience Taviano")}
        </p>
        <h2 className="font-editorial mt-1 text-3xl font-semibold text-[#1e2b22]">
          {t("Itinerari, Raccolto & Radici", "Trails, Harvest & Heritage Roots")}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              href: "/vie",
              icon: Compass,
              tag: t("9 Itinerari + Mappa", "9 Trails + Map"),
              title: t("Le Vie del Gusto", "The Taste Trails"),
              desc: t(
                "Mappa interattiva (OSM + Satellite) con i 9 percorsi tra serre di garofani, frantoi DOP, vigneti Negramaro, Presidi Slow Food e trazzere UNESCO, completi di QR stampabili.",
                "Interactive map with 9 slow itineraries across carnation farms, PDO olive mills, Negramaro wineries, Slow Food fields and UNESCO lanes, complete with printable QR codes."
              ),
              cta: t("Apri la mappa e i percorsi", "Open map & trails"),
            },
            {
              href: "/raccolto",
              icon: Sun,
              tag: t("11 Esperienze Prenotabili", "11 Bookable Days"),
              title: t("Le Giornate del Raccolto", "The Harvest Days"),
              desc: t(
                "Entra nei campi di Sarcinella, Colaianni, Margari e dei floricoltori di Taviano: raccogli con le tue mani al mattino presto e porta a casa i sapori veri del Salento.",
                "Step into real family farms in Taviano at sunrise: harvest apricots, carnations, Sieglinde potatoes, figs, and grapes directly with local growers."
              ),
              cta: t("Scegli e prenota", "Browse & book"),
            },
            {
              href: "/radici",
              icon: Sprout,
              tag: t("12 Cultivar + Banca Semi", "12 Cultivars + Seed Bank"),
              title: t("Riscoperta delle Radici", "Rediscovering Roots"),
              desc: t(
                "Catalogo delle cultivar salentine rare e dimenticate, Banca dei Semi Custodi (regola del 10%), storia della Città dei Fiori e archivio vivo dei Saperi Salentini.",
                "Catalogue of rare and forgotten Salento heirloom cultivars, Custodian Seed Bank (10% return pledge), Taviano's floral history, and live farmers' memories."
              ),
              cta: t("Scopri le cultivar antiche", "Explore ancient cultivars"),
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-3xl border border-[#e4dccb] bg-white p-6 transition-colors hover:border-[#b85d3b]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-[#f1eadd] px-2.5 py-1 text-xs font-bold text-[#2e563f]">
                      {card.tag}
                    </span>
                    <Icon className="h-5 w-5 text-[#b85d3b]" aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#1e2b22] group-hover:text-[#b85d3b]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#546158]">
                    {card.desc}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e2b22] group-hover:text-[#b85d3b]">
                  <span>{card.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Architettura Ecosistema a 3 Portali */}
      <section className="mt-16 rounded-3xl border border-[#d9d0bd] bg-[#1e2b22] p-7 text-[#faf6ef] sm:p-10">
        <p className="text-xs font-bold tracking-widest text-[#e2b96f] uppercase">
          {t("Un ecosistema territoriale integrato", "One integrated territorial ecosystem")}
        </p>
        <h2 className="font-editorial mt-2 text-2xl font-semibold sm:text-3xl">
          {t(
            "Tre portali specializzati, un unico cuore a Taviano",
            "Three dedicated portals, one shared heart in Taviano"
          )}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <a
            href={PILOTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white/15 bg-white/5 p-5 hover:bg-white/10"
          >
            <div className="flex items-center justify-between text-xs font-bold text-[#e2b96f] uppercase">
              <span>01 · agrihub-pilota</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="mt-2 text-base font-bold">
              {t("Mercati, Mezzi & Lavoro Sicuro", "Markets, Machinery & Safe Labour")}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">
              {t(
                "Vetrina ortofloricola, Pass Mercati Comunali, noleggio condiviso mezzi agricoli, lavoro regolare CCNL e monitoraggio satellitare Copernicus.",
                "Wholesale produce & flower markets, municipal passes, shared farm machinery, legal certified labour and Copernicus NDVI monitoring."
              )}
            </p>
          </a>

          <a
            href={INCLUSIONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white/15 bg-white/5 p-5 hover:bg-white/10"
          >
            <div className="flex items-center justify-between text-xs font-bold text-[#e2b96f] uppercase">
              <span>02 · agrihub-inclusione</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="mt-2 text-base font-bold">
              {t("Scuola, Natura & Autonomie", "School, Nature & Inclusion")}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">
              {t(
                "Percorsi sensoriali, La Pianta Ti Parla con voce naturale, Contabilità Facilitata, Agropia e laboratorio 3D/AR per visori Meta Quest.",
                "Sensory nature trails, Talking Plants with natural voice, visual accounting lab, Agropia social enterprise and Meta Quest WebXR."
              )}
            </p>
          </a>

          <div className="rounded-2xl border border-[#e2b96f]/50 bg-white/10 p-5">
            <div className="flex items-center justify-between text-xs font-bold text-[#e2b96f] uppercase">
              <span>03 · agrihub-esperienze</span>
              <span>{t("Sei qui", "You are here")}</span>
            </div>
            <h3 className="mt-2 text-base font-bold">
              {t("Vie del Gusto, Raccolto & Radici", "Taste Trails, Harvest & Roots")}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85">
              {t(
                "Turismo lento ed enogastronomico bilingue tra entroterra e costa, giornate di raccolta prenotabili e custodia della biodiversità.",
                "Bilingual slow & culinary tourism linking inland farms to the Ionian sea, bookable harvest days and heirloom seed preservation."
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
