"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";

type Locale = "th" | "en";

type LanguageContextValue = {
  language: Locale;
  secondary: Locale;
  showSecondary: boolean;
  setLanguage: (locale: Locale) => void;
  setShowSecondary: (value: boolean) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider = ({ children }: PropsWithChildren) => {
  const [language, setLanguage] = useState<Locale>("th");
  const [showSecondary, setShowSecondary] = useState(true);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      secondary: language === "th" ? "en" : "th",
      showSecondary,
      setLanguage,
      setShowSecondary
    }),
    [language, showSecondary]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
};
