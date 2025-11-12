"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LocalizedText } from "@/components/localized-text";
import { LanguageToggle } from "@/components/language-toggle";
import { SeasonalToggle } from "@/components/seasonal-toggle";
import { heroContent, slogan } from "@/content/site";
import { useAnalytics } from "@/providers/analytics-provider";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export const HeroSection = () => {
  const analytics = useAnalytics();
  const reducedMotion = usePrefersReducedMotion();

  const MotionDiv = reducedMotion ? "div" : motion.div;

  const trackCTA = (variant: string) => analytics.track("hero_cta", { variant });

  return (
    <section id="home" className="relative overflow-hidden rounded-4xl border border-white/10 bg-white/5 p-8 shadow-2xl">
      <div className="absolute inset-0 opacity-30 mix-blend-screen">
        <Image src="/images/ornament.svg" alt="Seasonal illustration" fill priority sizes="100vw" />
      </div>
      <div className="relative grid gap-8 lg:grid-cols-[2fr,1fr]">
        <div>
          <Badge variant="holiday">
            <LocalizedText text={heroContent.eyebrow} />
          </Badge>
          <LocalizedText text={heroContent.heading} className="mt-6 text-4xl font-semibold lg:text-5xl" />
          <LocalizedText text={heroContent.body} className="mt-4 text-lg text-slate-200" />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => trackCTA("primary")}>
              <LocalizedText text={heroContent.ctaPrimary} className="text-base font-semibold" />
            </Button>
            <Button size="lg" variant="ghost" onClick={() => trackCTA("secondary")}>
              <LocalizedText text={heroContent.ctaSecondary} className="text-base font-semibold" />
            </Button>
          </div>
          <MotionDiv
            className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300"
            {...(!reducedMotion && {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.2 }
            })}
          >
            <span className="font-semibold text-white">
              <LocalizedText text={slogan} />
            </span>
            <span>•</span>
            <span>Core Web Vitals &gt;90 verified weekly</span>
            <span>•</span>
            <span>Bangkok window: 01 Dec - 07 Jan</span>
          </MotionDiv>
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Controls</p>
          <LanguageToggle />
          <SeasonalToggle />
          <div className="mt-4 rounded-2xl border border-dashed border-white/20 p-4 text-sm text-slate-300">
            <p className="font-semibold text-white">Holiday readiness telemetry</p>
            <dl className="mt-3 space-y-2">
              <div className="flex items-center justify-between">
                <dt>LCP</dt>
                <dd className="font-mono text-lg text-emerald-300">1.8s</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt>CLS</dt>
                <dd className="font-mono text-lg text-emerald-300">0.06</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt>TBT</dt>
                <dd className="font-mono text-lg text-emerald-300">120ms</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
