import React, { useCallback, useEffect, useMemo, useState } from "react";

import { Lang, LangContext, STORAGE_KEY, Text, initialLang, tr } from "./lang";

/** Holds the chosen language, remembers it, and keeps <html lang> in sync. */
const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode: the choice only lasts for this visit */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: (text: Text) => tr(text, lang) }),
    [lang, setLang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export default LanguageProvider;
