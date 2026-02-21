/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const MainContext = createContext(null);
const STORAGE_KEY = "portfolio-language";
const SUPPORTED_LANGUAGES = ["en", "ru"];
const DEFAULT_LANGUAGE = "ru";

const normalizeLanguage = (value) => {
  if (typeof value !== "string") {
    return DEFAULT_LANGUAGE;
  }

  const normalizedValue = value.trim().toLowerCase();

  if (normalizedValue.startsWith("en")) {
    return "en";
  }

  if (normalizedValue.startsWith("ru")) {
    return "ru";
  }

  return DEFAULT_LANGUAGE;
};

const getInitialLanguage = () => {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }

  const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
  const normalizedSavedLanguage = normalizeLanguage(savedLanguage);

  if (savedLanguage && SUPPORTED_LANGUAGES.includes(normalizedSavedLanguage)) {
    return normalizedSavedLanguage;
  }

  const browserLanguage = window.navigator?.language;
  return normalizeLanguage(browserLanguage);
};

export const MainProvider = ({ children }) => {
  const [language, setLanguage] = useState(getInitialLanguage);

  const changeLanguage = (nextLanguage) => {
    setLanguage(normalizeLanguage(nextLanguage));
  };

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage: changeLanguage,
      toggleLanguage: () => {
        setLanguage((previousLanguage) =>
          previousLanguage === "en" ? "ru" : "en",
        );
      },
    }),
    [language],
  );

  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
};

export const useMainContext = () => {
  const context = useContext(MainContext);

  if (!context) {
    throw new Error("useMainContext must be used within MainProvider");
  }

  return context;
};

export default MainProvider;
