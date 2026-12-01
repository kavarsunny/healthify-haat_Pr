import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);

export const useLanguage = () => useContext(LanguageContext);

const STORAGE_KEY = 'hh_lang';

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && translations[saved] ? saved : 'en';
  });

  const [showLangPopup, setShowLangPopup] = useState(() => {
    return !localStorage.getItem(STORAGE_KEY);
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (code) => {
    if (!translations[code]) return;
    setLangState(code);
    localStorage.setItem(STORAGE_KEY, code);
    setShowLangPopup(false);
  };

  const t = (key) => translations[lang]?.[key] || translations.en[key] || key;

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t,
        showLangPopup,
        openLangPopup: () => setShowLangPopup(true),
        closeLangPopup: () => setShowLangPopup(false)
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
