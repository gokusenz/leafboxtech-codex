"use client";

import { careers } from "@/content/site";
import { LocalizedText } from "@/components/localized-text";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/providers/analytics-provider";

export const CareersSection = () => {
  const analytics = useAnalytics();

  return (
    <section id="careers" className="rounded-4xl border border-white/10 bg-white/5 p-8">
      <LocalizedText text={careers.intro} className="text-2xl font-semibold" />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {careers.roles.map((role) => (
          <article key={role.title.en} className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
            <LocalizedText text={role.title} className="text-xl font-semibold" />
            <p className="text-sm text-slate-400">{role.locale}</p>
            <LocalizedText text={role.tag} className="mt-2 text-sm text-slate-300" />
            <Button
              className="mt-4"
              variant="ghost"
              onClick={() => analytics.track("career_interest", { role: role.title.en })}
            >
              ส่งโปรไฟล์
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
};
