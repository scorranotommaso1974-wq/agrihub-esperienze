"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Compass, Sun, Sprout, Menu, X, Globe } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/vie", label: t("Vie del Gusto", "Taste Trails"), icon: Compass },
    {
      href: "/raccolto",
      label: t("Giornate del Raccolto", "Harvest Days"),
      icon: Sun,
    },
    {
      href: "/radici",
      label: t("Radici & Semi", "Roots & Seeds"),
      icon: Sprout,
    },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#e4dccb] bg-[#faf6ef]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e2b22] text-[#faf6ef]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold text-[#1e2b22]">
              Agri-Hub Esperienze
            </span>
            <span className="block text-[11px] font-medium text-[#546158]">
              {t(
                "Taviano & Basso Salento · Turismo Lento",
                "Taviano & Southern Salento · Slow Tourism"
              )}
            </span>
          </div>
        </Link>

        {/* Desktop Nav + Switch IT / EN */}
        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Navigazione principale" className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#1e2b22] text-[#faf6ef]"
                      : "text-[#3d4a41] hover:bg-[#efe8da]"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div
            className="ml-2 inline-flex items-center rounded-xl border border-[#dcd3c0] bg-white p-0.5 text-xs font-bold"
            role="group"
            aria-label="Lingua / Language"
          >
            <Globe className="mx-1.5 h-3.5 w-3.5 text-[#546158]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang("it")}
              aria-pressed={lang === "it"}
              className={`rounded-lg px-2.5 py-1 transition-colors ${
                lang === "it"
                  ? "bg-[#b85d3b] text-white"
                  : "text-[#546158] hover:bg-[#f1eadd]"
              }`}
            >
              IT
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-lg px-2.5 py-1 transition-colors ${
                lang === "en"
                  ? "bg-[#b85d3b] text-white"
                  : "text-[#546158] hover:bg-[#f1eadd]"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === "it" ? "en" : "it")}
            className="rounded-lg border border-[#dcd3c0] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1e2b22]"
          >
            {lang === "it" ? "EN" : "IT"}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="rounded-lg border border-[#dcd3c0] bg-white p-2 text-[#1e2b22]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#e4dccb] bg-[#faf6ef] px-5 py-3 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-xl border border-[#e4dccb] bg-white px-4 py-3 text-sm font-semibold text-[#1e2b22]"
                >
                  <Icon className="h-4 w-4 text-[#b85d3b]" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
