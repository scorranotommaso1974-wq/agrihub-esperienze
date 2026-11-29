"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowUpRight, Compass } from "lucide-react";

const PILOTA_URL =
  process.env.NEXT_PUBLIC_PILOTA_URL || "https://agrihub-pilota.vercel.app";
const INCLUSIONE_URL =
  process.env.NEXT_PUBLIC_INCLUSIONE_URL || "https://agrihub-inclusione.vercel.app";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="no-print mt-20 border-t border-[#e4dccb] bg-[#f1eadd]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1e2b22] text-[#faf6ef]">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-editorial text-lg font-semibold text-[#1e2b22]">
                Agri-Hub Esperienze
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#546158]">
              {t(
                "Turismo lento, Vie del Gusto, Giornate del Raccolto e riscoperta delle radici tra le serre di Taviano e il mare di Marina di Mancaversa.",
                "Slow tourism, Taste Trails, authentic Harvest Days, and heritage seed preservation connecting Taviano's rural heartland to the Ionian coast of Marina di Mancaversa."
              )}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-widest text-[#b85d3b] uppercase">
              {t("Esplora il Salento Lento", "Explore Slow Salento")}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#2d3b31]">
              <li>
                <Link href="/vie" className="hover:text-[#b85d3b] hover:underline">
                  {t("9 Vie del Gusto & Mappa", "9 Taste Trails & Interactive Map")}
                </Link>
              </li>
              <li>
                <Link href="/raccolto" className="hover:text-[#b85d3b] hover:underline">
                  {t("Giornate del Raccolto (Prenota)", "Harvest Days (Book Online)")}
                </Link>
              </li>
              <li>
                <Link href="/radici" className="hover:text-[#b85d3b] hover:underline">
                  {t(
                    "Radici, Cultivar Antiche & Banca dei Semi",
                    "Roots, Heirloom Cultivars & Seed Bank"
                  )}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-widest text-[#2e563f] uppercase">
              {t("Ecosistema Agri-Hub Taviano", "Agri-Hub Taviano Ecosystem")}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#546158]">
              {t(
                "Un unico database condiviso al servizio della filiera, dell'inclusione scolastica e dell'ospitalità rurale.",
                "One shared territorial database connecting agricultural supply chains, inclusive education, and rural hospitality."
              )}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={PILOTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-[#dcd3c0] bg-white px-3.5 py-2 text-xs font-semibold text-[#1e2b22] hover:border-[#1e2b22]"
              >
                <span>{t("Portale Mercati, Mezzi & Lavoro", "Markets, Machinery & Safe Labour")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={INCLUSIONE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-[#dcd3c0] bg-white px-3.5 py-2 text-xs font-semibold text-[#1e2b22] hover:border-[#1e2b22]"
              >
                <span>{t("Portale Scuola, Natura & Autonomie", "School, Nature & Inclusion Portal")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#dfd6c4] pt-6 text-xs text-[#546158] sm:flex-row sm:items-center">
          <p>Agri-Hub Esperienze · Taviano &amp; Marina di Mancaversa (LE), Puglia</p>
          <p>
            {t(
              "Destagionalizzazione, filiera corta e turismo delle radici",
              "Year-round rural tourism, short food chains & roots heritage"
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
