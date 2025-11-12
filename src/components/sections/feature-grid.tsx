"use client";

import { motion } from "framer-motion";
import { features } from "@/content/site";
import { SeasonalIcon } from "@/components/seasonal-icon";
import { Badge } from "@/components/ui/badge";
import { LocalizedText } from "@/components/localized-text";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export const FeatureGrid = () => {
  const reduced = usePrefersReducedMotion();
  const MotionArticle = reduced ? "article" : motion.article;

  return (
    <section id="solutions" className="space-y-6 rounded-4xl border border-white/5 bg-slate-900/40 p-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-rose-200">Platform</p>
        <LocalizedText
          text={{
            th: "ฐานข้อมูล + AI + ประสบการณ์ เชื่อมในเลเยอร์เดียว",
            en: "Data + AI + experience fused in one layer"
          }}
          className="mt-2 text-3xl font-semibold"
        />
        <LocalizedText
          text={{
            th: "ทุกโมดูลมาพร้อม guardrails ด้านความปลอดภัยและรองรับสองภาษา",
            en: "Every module ships with safety guardrails and bilingual readiness."
          }}
          className="text-base text-slate-300"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {features.map((feature, index) => (
          <MotionArticle
            key={feature.id}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
            {...(!reduced && {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: index * 0.05 }
            })}
          >
            <div className="flex items-center justify-between">
              <SeasonalIcon holiday={feature.icon as never} fallback={feature.fallbackIcon as never} />
              <Badge variant="outline">{feature.badge}</Badge>
            </div>
            <LocalizedText text={feature.label} className="mt-4 text-2xl font-semibold" />
            <LocalizedText text={feature.description} className="mt-2 text-sm text-slate-300" />
          </MotionArticle>
        ))}
      </div>
    </section>
  );
};
