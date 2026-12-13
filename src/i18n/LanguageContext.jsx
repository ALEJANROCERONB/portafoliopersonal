import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations";

const LanguageContext = createContext(null);
const STORAGE_KEY = "portfolio-lang";

function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    /* localStorage no disponible */
  }
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

// Busca "a.b.c" dentro del diccionario
function lookup(dict, key) {
  return key.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), dict);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignorar */
    }
  }, [lang]);

  const setLang = useCallback((l) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState((l) => (l === "en" ? "es" : "en")), []);

  const t = useCallback(
    (key) => {
      const value = lookup(translations[lang], key);
      return value ?? lookup(translations.en, key) ?? key;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, toggleLang, t }), [lang, setLang, toggleLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
