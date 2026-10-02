import { useEffect, useRef, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { Day } from "@/types/calendars.types";
import isoWeek from "dayjs/plugin/isoWeek";
import { CalendarRef } from "@fullcalendar/react";

dayjs.extend(isoWeek);

const initialWeekStart = dayjs().startOf("isoWeek");

export const useCalendarNavigation = () => {
  const [selectedWeekStart, setSelectedWeekStart] =
    useState<Dayjs>(initialWeekStart);
  const [selectedDay, setSelectedDay] = useState<Dayjs | null>(null);
  const viewedMonth = selectedWeekStart.format("MMMM");
  const viewedYear = selectedWeekStart.format("YYYY");
  const calendarRef = useRef<CalendarRef>(null);

  useEffect(() => {
    if (selectedDay === null) return;
    const calendarApi = calendarRef.current?.getApi();
    calendarApi?.gotoDate(selectedDay?.toDate());
  }, [selectedDay]);

  const weekDays: Day[] = [
    { id: 0, label: "M", date: selectedWeekStart.add(0, "day") },
    { id: 1, label: "T", date: selectedWeekStart.add(1, "day") },
    { id: 2, label: "W", date: selectedWeekStart.add(2, "day") },
    { id: 3, label: "T", date: selectedWeekStart.add(3, "day") },
    { id: 4, label: "F", date: selectedWeekStart.add(4, "day") },
    { id: 5, label: "S", date: selectedWeekStart.add(5, "day") },
    { id: 6, label: "S", date: selectedWeekStart.add(6, "day") },
  ];

  return {
    viewedMonth,
    viewedYear,
    weekDays,
    selectedWeekStart,
    setSelectedWeekStart,
    selectedDay,
    setSelectedDay,
    calendarRef,
  };
};
