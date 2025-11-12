"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type PropsWithChildren
} from "react";

type AnalyticsContextValue = {
  track: (event: string, payload?: Record<string, unknown>) => void;
};

const AnalyticsContext = createContext<AnalyticsContextValue>({
  track: () => undefined
});

export const AnalyticsProvider = ({ children }: PropsWithChildren) => {
  const track = useCallback<AnalyticsContextValue["track"]>((event, payload) => {
    if (typeof window === "undefined") return;
    const envelope = { event, payload, ts: Date.now() };
    window.leafboxAnalytics = window.leafboxAnalytics || [];
    window.leafboxAnalytics.push(envelope);
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.info("[analytics]", envelope);
    }
  }, []);

  const value = useMemo(() => ({ track }), [track]);

  return <AnalyticsContext.Provider value={value}>{children}</AnalyticsContext.Provider>;
};

export const useAnalytics = () => useContext(AnalyticsContext);
