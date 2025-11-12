"use client";

import {
  Bell,
  Bot,
  CandyCane,
  Gift,
  Palette,
  Shield,
  Snowflake,
  Sparkles
} from "lucide-react";
import { useSeasonalTheme } from "@/providers/seasonal-theme-provider";
import { cn } from "@/lib/utils";

const holidayIcons = {
  snowflake: Snowflake,
  candyCane: CandyCane,
  gift: Gift,
  bell: Bell
} as const;

const fallbackIcons = {
  sparkles: Sparkles,
  bot: Bot,
  palette: Palette,
  shield: Shield
} as const;

type IconKey = keyof typeof holidayIcons;
type FallbackKey = keyof typeof fallbackIcons;

type Props = {
  holiday: IconKey;
  fallback: FallbackKey;
  className?: string;
};

export const SeasonalIcon = ({ holiday, fallback, className }: Props) => {
  const { theme } = useSeasonalTheme();
  const Icon = theme === "holiday" ? holidayIcons[holiday] : fallbackIcons[fallback];

  return (
    <span
      className={cn(
        "inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-holiday shadow-lg",
        theme === "holiday" && "bg-rose-500/20 text-rose-100",
        className
      )}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
};
