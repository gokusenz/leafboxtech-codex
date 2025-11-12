"use client";

import Link from "next/link";
import { navItems } from "@/content/site";
import { LocalizedText } from "@/components/localized-text";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/providers/analytics-provider";

export const NavBar = () => {
  const analytics = useAnalytics();
  return (
    <nav
      aria-label="Primary"
      className="sticky top-4 z-20 flex items-center justify-between rounded-full border border-white/10 bg-slate-950/80 px-6 py-3 shadow-xl backdrop-blur"
    >
      <Link href="#home" className="text-sm font-semibold tracking-[0.3em] text-rose-200">
        LEAFBOX
      </Link>
      <ul className="hidden items-center gap-4 text-sm font-semibold text-slate-200 lg:flex">
        {navItems.map((item) => (
          <li key={item.id}>
            <Link href={item.href} className="hover:text-white focus-ring">
              <LocalizedText text={item.label} className="text-xs uppercase" />
            </Link>
          </li>
        ))}
      </ul>
      <Button
        size="sm"
        onClick={() => analytics.track("nav_demo_click")}
        className="hidden lg:inline-flex"
      >
        CTA Holiday
      </Button>
    </nav>
  );
};
