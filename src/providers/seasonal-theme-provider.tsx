"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";
import { isWithinHolidayWindow } from "@/lib/seasonal";
import { useAnalytics } from "./analytics-provider";

type ThemeMode = "brand" | "holiday";

type ThemeContextValue = {
  theme: ThemeMode;
  auto: boolean;
  toggleTheme: () => void;
  enableAuto: () => void;
  isHolidaySchedule: boolean;
};

const STORAGE_KEY = "leafbox-theme";

const SeasonalThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const SeasonalThemeProvider = ({ children }: PropsWithChildren) => {
  const analytics = useAnalytics();
  const { isHoliday } = isWithinHolidayWindow();
  const [theme, setTheme] = useState<ThemeMode>(isHoliday ? "holiday" : "brand");
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as { theme: ThemeMode; auto: boolean };
      setTheme(parsed.theme);
      setAuto(parsed.auto);
    } else {
      setTheme(isHoliday ? "holiday" : "brand");
    }
  }, [isHoliday]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = theme;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, auto }));
    }
  }, [theme, auto]);

  useEffect(() => {
    if (!auto) return;
    setTheme(isHoliday ? "holiday" : "brand");
  }, [auto, isHoliday]);

  const toggleTheme = useCallback(() => {
    setAuto(false);
    setTheme((current) => {
      const next = current === "holiday" ? "brand" : "holiday";
      analytics.track("theme_toggle", { next });
      return next;
    });
  }, [analytics]);

  const enableAuto = useCallback(() => {
    setAuto(true);
    analytics.track("theme_auto_enabled");
  }, [analytics]);

  const value = useMemo(
    () => ({
      theme,
      auto,
      toggleTheme,
      enableAuto,
      isHolidaySchedule: isHoliday
    }),
    [auto, enableAuto, isHoliday, theme, toggleTheme]
  );

  return <SeasonalThemeContext.Provider value={value}>{children}</SeasonalThemeContext.Provider>;
};

export const useSeasonalTheme = () => {
  const context = useContext(SeasonalThemeContext);
  if (!context) throw new Error("useSeasonalTheme must be used inside SeasonalThemeProvider");
  return context;
};
