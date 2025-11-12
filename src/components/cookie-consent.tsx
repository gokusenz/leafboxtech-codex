"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { LocalizedText } from "@/components/localized-text";
import type { Localized } from "@/types/content";

const message: Localized = {
  th: "เราใช้คุกกี้เพื่อวัด conversion, การคลิก CTA และการเปลี่ยนธีมตามนโยบายความเป็นส่วนตัว",
  en: "We use cookies to measure conversions, CTA clicks, and theme toggles per our privacy policy."
};

const privacy: Localized = {
  th: "ดูนโยบายความเป็นส่วนตัว",
  en: "Review privacy policy"
};

const STORAGE_KEY = "leafbox-cookie-consent";

export const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    setVisible(!stored);
  }, []);

  const accept = () => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="fixed bottom-4 right-4 z-50 max-w-sm rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-2xl backdrop-blur">
      <LocalizedText text={message} className="text-sm" />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={accept}>
          OK
        </Button>
        <Button size="sm" variant="ghost" asChild>
          <a href="/privacy" className="underline">
            <LocalizedText text={privacy} className="text-xs" />
          </a>
        </Button>
      </div>
    </aside>
  );
};
