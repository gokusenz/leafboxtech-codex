"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LocalizedText } from "@/components/localized-text";
import { heroContent } from "@/content/site";
import { useAnalytics } from "@/providers/analytics-provider";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export const CampaignCTA = () => {
  const analytics = useAnalytics();
  const reduced = usePrefersReducedMotion();

  const handleClick = (label: string) => {
    analytics.track("campaign_cta", { label });
  };

  const MotionDiv = reduced ? "div" : motion.div;

  return (
    <MotionDiv
      className={cn(
        "relative overflow-hidden rounded-4xl border border-white/10 bg-gradient-to-br from-rose-500/30 via-transparent to-slate-900/80 p-8 text-center shadow-2xl",
        "before:pointer-events-none before:absolute before:-left-10 before:top-0 before:h-full before:w-24 before:rotate-6 before:bg-white/10"
      )}
      {...(!reduced && {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
      })}
    >
      <p className="text-sm uppercase tracking-[0.3em] text-rose-100">
        <LocalizedText text={heroContent.eyebrow} />
      </p>
      <LocalizedText text={heroContent.heading} className="mt-4 text-2xl font-semibold" />
      <LocalizedText text={heroContent.body} className="mt-2 text-base text-slate-200" />
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={() => handleClick("primary")}>
          <LocalizedText text={heroContent.ctaPrimary} className="text-sm font-semibold" />
        </Button>
        <Button variant="ghost" size="lg" onClick={() => handleClick("secondary")}>
          <LocalizedText text={heroContent.ctaSecondary} className="text-sm font-semibold" />
        </Button>
      </div>
    </MotionDiv>
  );
};
