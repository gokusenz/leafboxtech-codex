"use client";

import { caseStudies } from "@/content/site";
import { LocalizedText } from "@/components/localized-text";
import { useAnalytics } from "@/providers/analytics-provider";
import { Button } from "@/components/ui/button";

export const CaseStudiesSection = () => {
  const analytics = useAnalytics();
  const openDeck = (client: string) => analytics.track("case_study_open", { client });

  return (
    <section id="cases" className="rounded-4xl border border-white/10 bg-white/5 p-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <LocalizedText
          text={{
            th: "กรณีศึกษาที่ผ่านการรับรองด้วย Core Web Vitals",
            en: "Case studies verified with Core Web Vitals"
          }}
          className="text-3xl font-semibold"
        />
        <Button variant="ghost" onClick={() => analytics.track("case_study_request")}>
          ขอสำเนาฉบับเต็ม / Request deck
        </Button>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {caseStudies.map((study) => (
          <article
            key={study.client}
            className="rounded-3xl border border-dashed border-white/20 bg-slate-900/40 p-6"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{study.client}</p>
            <LocalizedText text={study.title} className="mt-2 text-2xl font-semibold" />
            <LocalizedText text={study.outcome} className="mt-2 text-sm text-slate-300" />
            <div className="mt-4 flex items-center justify-between">
              <span className="text-3xl font-bold text-emerald-300">{study.metric}</span>
              <Button variant="outline" size="sm" onClick={() => openDeck(study.client)}>
                เปิดรายงาน
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
