"use client";

import { PropsWithChildren } from "react";
import { AnalyticsProvider } from "@/providers/analytics-provider";
import { SeasonalThemeProvider } from "@/providers/seasonal-theme-provider";
import { LanguageProvider } from "@/providers/language-provider";

export const RootProviders = ({ children }: PropsWithChildren) => (
  <AnalyticsProvider>
    <SeasonalThemeProvider>
      <LanguageProvider>{children}</LanguageProvider>
    </SeasonalThemeProvider>
  </AnalyticsProvider>
);
