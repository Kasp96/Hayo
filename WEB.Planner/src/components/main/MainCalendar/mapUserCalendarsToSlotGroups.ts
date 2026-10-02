import { Calendars } from "@/types/calendars.types";

export interface SlotGroup {
  date: string;
  slots: {
    tagName: string;
    startTime: string;
    endTime: string;
  }[];
}

export const mapUserCalendarsToSlotGroups = (
  calendars: Calendars[],
): SlotGroup[] => {
  const byDate = new Map<string, SlotGroup["slots"]>();

  calendars.forEach((calendar) => {
    calendar.availableSlots?.forEach((slot) => {
      const slots = byDate.get(slot.date) ?? [];
      slots.push({
        tagName: calendar.tagName ?? "Availability",
        startTime: slot.startTime,
        endTime: slot.endTime,
      });
      byDate.set(slot.date, slots);
    });
  });

  return Array.from(byDate.entries())
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, slots]) => ({
      date,
      slots: slots.sort((a, b) => a.startTime.localeCompare(b.startTime)),
    }));
};
