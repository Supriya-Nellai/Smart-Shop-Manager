
import { createContext, useContext, useEffect, useState } from "react";
import en from "../translations/en";
import ta from "../translations/ta";

const LanguageContext = createContext(null);

const translations = { en, ta };

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("ssm-language") || "en";
  });

  useEffect(() => {
    localStorage.setItem("ssm-language", language);
    document.documentElement.lang = language === "ta" ? "ta" : "en";
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((current) => current === "en" ? "ta" : "en");
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
