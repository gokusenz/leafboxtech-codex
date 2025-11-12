"use client";

import { Switch } from "@/components/ui/switch";
import { useSeasonalTheme } from "@/providers/seasonal-theme-provider";
import { Button } from "./ui/button";

export const SeasonalToggle = () => {
  const { theme, toggleTheme, auto, enableAuto, isHolidaySchedule } = useSeasonalTheme();

  return (
    <div className="flex flex-col gap-1 text-xs text-slate-400">
      <div className="flex items-center gap-2">
        <Switch
          checked={theme === "holiday"}
          onCheckedChange={() => toggleTheme()}
          aria-label="Toggle Christmas theme"
        />
        <span className="font-semibold text-white">
          {theme === "holiday" ? "Christmas mode" : "Core brand"}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span>{auto ? "Auto-schedule active" : "Manual override"}</span>
        {!auto && (
          <Button variant="ghost" size="sm" onClick={enableAuto}>
            Re-enable auto ({isHolidaySchedule ? "holiday window" : "off-season"})
          </Button>
        )}
      </div>
    </div>
  );
};
