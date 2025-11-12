import { utcToZonedTime } from "date-fns-tz";

const TIMEZONE = "Asia/Bangkok";

export type SeasonalWindow = {
  start: Date;
  end: Date;
};

export const buildSeasonalWindow = (anchor: Date): SeasonalWindow => {
  const year = anchor.getFullYear();
  const decemberStart = new Date(year, 11, 1, 0, 0, 0);
  const januaryEnd = new Date(year + 1, 0, 7, 23, 59, 59, 999);

  if (anchor < decemberStart) {
    return {
      start: new Date(year - 1, 11, 1, 0, 0, 0),
      end: new Date(year, 0, 7, 23, 59, 59, 999)
    };
  }

  return { start: decemberStart, end: januaryEnd };
};

export const isWithinHolidayWindow = (date = new Date()) => {
  const zoned = utcToZonedTime(date, TIMEZONE);
  const window = buildSeasonalWindow(zoned);
  return { isHoliday: zoned >= window.start && zoned <= window.end, window };
};

export const nextHolidayWindow = (date = new Date()) => {
  const zoned = utcToZonedTime(date, TIMEZONE);
  const currentWindow = buildSeasonalWindow(zoned);
  if (zoned <= currentWindow.end) {
    return currentWindow;
  }
  const nextStart = new Date(currentWindow.start.getFullYear() + 1, 11, 1, 0, 0, 0);
  return {
    start: nextStart,
    end: new Date(nextStart.getFullYear() + 1, 0, 7, 23, 59, 59, 999)
  };
};
