import { getCalendars, getMyCalendars, getRuleBooking } from "@/api/calendars";
import { queryOptions } from "@tanstack/react-query";

export const myCalendarsQuery = () =>
  queryOptions({
    queryFn: () => getMyCalendars(),
    queryKey: ["myCalendars"],
  });

export const userCalendarsQuery = (userId: string) =>
  queryOptions({
    queryFn: () => getCalendars(userId),
    queryKey: ["userCalendars", userId],
    enabled: !!userId,
  });

export const ruleBookingsQuery = (
  calendarId: string | null,
  ruleId: string | null,
) =>
  queryOptions({
    queryFn: () => getRuleBooking(calendarId ?? "", ruleId ?? ""),
    queryKey: ["bookingRule", calendarId, ruleId],
    enabled: !!calendarId && !!ruleId,
  });
