"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/providers/language-provider";

export const LanguageToggle = () => {
  const { language, setLanguage, showSecondary, setShowSecondary } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <div className="flex rounded-full border border-white/10 p-1 text-xs font-semibold">
        {(["th", "en"] as const).map((locale) => (
          <Button
            key={locale}
            variant={language === locale ? "default" : "ghost"}
            size="sm"
            className="px-3"
            onClick={() => setLanguage(locale)}
            aria-pressed={language === locale}
          >
            {locale.toUpperCase()}
          </Button>
        ))}
      </div>
      <label className="flex items-center gap-1 text-xs text-slate-300">
        <input
          type="checkbox"
          className="accent-holiday"
          checked={showSecondary}
          onChange={(event) => setShowSecondary(event.target.checked)}
        />
        EN subtitle
      </label>
    </div>
  );
};
