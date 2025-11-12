"use client";

import { milestones } from "@/content/site";
import { LocalizedText } from "@/components/localized-text";

export const TimelineSection = () => (
  <section id="about" className="rounded-4xl border border-white/10 bg-slate-900/40 p-8">
    <LocalizedText
      text={{
        th: "Roadmap 3 ไตรมาสสู่ประสบการณ์ฤดูหนาว",
        en: "Three-quarter roadmap to winter greatness"
      }}
      className="text-3xl font-semibold"
    />
    <div className="mt-6 grid gap-6 md:grid-cols-3">
      {milestones.map((milestone) => (
        <article key={milestone.quarter} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{milestone.quarter}</p>
          <LocalizedText text={milestone.label} className="mt-2 text-xl font-semibold" />
          <LocalizedText text={milestone.detail} className="mt-2 text-sm text-slate-300" />
        </article>
      ))}
    </div>
  </section>
);
