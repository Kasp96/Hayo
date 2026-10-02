import { MyCalendar } from "@/types/calendars.types";

export const mapCalendarsToEvents = (calendars: MyCalendar[]) => {
  const events = calendars?.flatMap((c) => {
    const regularEvents =
      c.rules
        ?.filter(
          (rule) => rule.isActive && c.isActive && rule.specificDate === null,
        )
        .map((rule) => ({
          id: rule.id,
          extendedProps: { calendarId: c.id, ruleId: rule.id },
          daysOfWeek: [rule.dayOfWeek],
          startTime: rule.startTime,
          endTime: rule.endTime,
          title: c.tagName ?? "",
        })) ?? [];

    const specificDateEvents =
      c.rules
        ?.filter(
          (rule) => rule.isActive && c.isActive && rule.specificDate !== null,
        )
        .map((rule) => ({
          id: rule.id,
          extendedProps: { calendarId: c.id, ruleId: rule.id },
          title: c.tagName ?? "",
          start: `${rule.specificDate}T${rule.startTime}`,
          end: `${rule.specificDate}T${rule.endTime}`,
        })) ?? [];
    return [...regularEvents, ...specificDateEvents];
  });
  return events;
};
