"use client";

import { industries } from "@/content/site";
import { LocalizedText } from "@/components/localized-text";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export const IndustriesSection = () => {
  const reduced = usePrefersReducedMotion();
  const MotionDiv = reduced ? "div" : motion.div;

  return (
    <section id="industries" className="space-y-6">
      <LocalizedText
        text={{
          th: "ออกแบบมาเพื่ออุตสาหกรรมที่ขับเคลื่อนด้วยประสบการณ์",
          en: "Built for experience-led industries"
        }}
        className="text-3xl font-semibold"
      />
      <div className="grid gap-4 md:grid-cols-3">
        {industries.map((industry, index) => (
          <MotionDiv
            key={industry.name.en}
            className="rounded-3xl border border-white/10 bg-slate-900/40 p-5"
            {...(!reduced && {
              initial: { opacity: 0, y: 10 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: index * 0.06 }
            })}
          >
            <LocalizedText text={industry.name} className="text-xl font-semibold" />
            <LocalizedText text={industry.summary} className="mt-2 text-sm text-slate-300" />
          </MotionDiv>
        ))}
      </div>
    </section>
  );
};
