export interface WeekDayDefinition {
  label: string;
  shortLabel: string;
  dayOfWeek: number;
}

export const WEEK_DAYS: WeekDayDefinition[] = [
  { label: "Monday", shortLabel: "Mon", dayOfWeek: 1 },
  { label: "Tuesday", shortLabel: "Tue", dayOfWeek: 2 },
  { label: "Wednesday", shortLabel: "Wed", dayOfWeek: 3 },
  { label: "Thursday", shortLabel: "Thu", dayOfWeek: 4 },
  { label: "Friday", shortLabel: "Fri", dayOfWeek: 5 },
  { label: "Saturday", shortLabel: "Sat", dayOfWeek: 6 },
  { label: "Sunday", shortLabel: "Sun", dayOfWeek: 0 },
];
