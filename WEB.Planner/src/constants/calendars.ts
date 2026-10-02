import { Dayjs } from "dayjs";

export type ViewMode = "days" | "months" | "years";
export type Direction = "left" | "right";
export const WEEK_DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

export interface CalendarDayCell {
  id: number;
  day: Dayjs;
  isOtherMonth?: boolean;
  isToday?: boolean;
}

export interface CalendarMonthCell {
  id: number;
  month: Dayjs;
}

export interface CalendarYearCell {
  id: number;
  year: Dayjs;
}
