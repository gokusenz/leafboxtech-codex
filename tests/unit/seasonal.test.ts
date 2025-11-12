import { describe, it, expect } from "vitest";
import { isWithinHolidayWindow } from "@/lib/seasonal";

describe("isWithinHolidayWindow", () => {
  it("detects December dates as holiday", () => {
    const { isHoliday } = isWithinHolidayWindow(new Date("2024-12-24T00:00:00Z"));
    expect(isHoliday).toBe(true);
  });

  it("detects February dates as off-season", () => {
    const { isHoliday } = isWithinHolidayWindow(new Date("2024-02-01T00:00:00Z"));
    expect(isHoliday).toBe(false);
  });
});
