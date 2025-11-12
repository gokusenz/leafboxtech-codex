export {};

declare global {
  interface Window {
    leafboxAnalytics?: Array<{
      event: string;
      payload?: Record<string, unknown>;
      ts: number;
    }>;
  }
}
