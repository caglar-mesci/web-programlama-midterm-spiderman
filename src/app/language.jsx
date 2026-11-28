import { createContext, useContext, useLayoutEffect, useState } from 'react';
import { parsePath, useSearchParams } from 'react-router-dom';

const LanguageContext = createContext(null);
const languageKey = 'spider-wiki:language';

function supportedLanguage(value) {
  return value === 'en' || value === 'tr' ? value : null;
}

function savedLanguage() {
  try {
    return supportedLanguage(localStorage.getItem(languageKey)) ?? 'tr';
  } catch {
    return 'tr';
  }
}

export function withLanguage(to, language) {
  const path = typeof to === 'string' ? parsePath(to) : to;
  const params = new URLSearchParams(path.search);
  if (language === 'en') params.set('lang', 'en');
  else params.delete('lang');
  const search = params.toString();
  return { ...path, search: search ? `?${search}` : '' };
}

export function LanguageProvider({ children }) {
  const [params, setParams] = useSearchParams();
  const [saved, setSaved] = useState(savedLanguage);
  const language = supportedLanguage(params.get('lang')) ?? saved;

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    setSaved(language);
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // The URL still carries the language when storage is unavailable.
    }
  }, [language]);

  function changeLanguage(nextLanguage) {
    const next = new URLSearchParams(params);
    next.set('lang', nextLanguage);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  const t = (turkish, english) => language === 'en' ? english : turkish;
  return <LanguageContext.Provider value={{ language, t, changeLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
