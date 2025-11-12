"use client";

import { pricingPlans } from "@/content/site";
import { LocalizedText } from "@/components/localized-text";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/providers/analytics-provider";
import { cn } from "@/lib/utils";

export const PricingSection = () => {
  const analytics = useAnalytics();

  return (
    <section id="pricing" className="space-y-6">
      <LocalizedText
        text={{
          th: "แพ็กเกจสไตล์ของขวัญสำหรับทุกทีม",
          en: "Gift-inspired pricing for every team"
        }}
        className="text-3xl font-semibold"
      />
      <div className="grid gap-6 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name.en}
            className={cn(
              "relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl",
              plan.featured && "border-rose-300 bg-gradient-to-b from-rose-500/20"
            )}
          >
            <div className="absolute -right-3 top-3 rotate-6 rounded-full bg-rose-500 px-4 py-1 text-xs font-semibold text-white shadow-lg">
              <LocalizedText text={plan.ribbon} className="text-xs" />
            </div>
            <LocalizedText text={plan.name} className="text-2xl font-semibold" />
            <p className="mt-2 text-3xl font-bold text-emerald-300">{plan.price}</p>
            <LocalizedText text={plan.description} className="mt-2 text-sm text-slate-300" />
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {plan.perks.map((perk) => (
                <li key={perk.en} className="flex items-start gap-2">
                  <span aria-hidden="true">🎁</span>
                  <LocalizedText text={perk} />
                </li>
              ))}
            </ul>
            <Button
              className="mt-6 w-full"
              variant={plan.featured ? "default" : "ghost"}
              onClick={() => analytics.track("pricing_cta", { plan: plan.name.en })}
            >
              จองเดโม่
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};
