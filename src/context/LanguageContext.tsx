"use client";

import React, { createContext, useCallback, useContext, useSyncExternalStore } from "react";

export type Lang = "it" | "en";

const STORAGE_KEY = "agrihub_esperienze_lang_v1";
let cachedLang: Lang = "it";
let initialized = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function readLang(): Lang {
  if (typeof window === "undefined") return "it";
  if (!initialized) {
    initialized = true;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "it") {
        cachedLang = saved;
      }
    } catch {
      cachedLang = "it";
    }
  }
  return cachedLang;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (it: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "it");

  const setLang = useCallback((next: Lang) => {
    cachedLang = next;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignora errori storage
      }
    }
    emit();
  }, []);

  const t = useCallback(
    (it: string, en: string) => (lang === "en" ? en : it),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
