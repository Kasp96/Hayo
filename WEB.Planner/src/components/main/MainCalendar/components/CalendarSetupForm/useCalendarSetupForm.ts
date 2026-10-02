import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  calendarSetupFormSchema,
  CalendarSetupFormSchema,
} from "./calendarSetupForm.schema";
import { WeekDay } from "./components/AvailabilityField/components/DayRow/DayRow";
import { WEEK_DAYS } from "../weekDays";
import { SESSION_LENGTH_OPTIONS, MIN_NOTICE_OPTIONS } from "../calendarOptions";

const WEEKEND_LABELS = ["Saturday", "Sunday"];

const initialWeekDays: WeekDay[] = WEEK_DAYS.map((day) => ({
  id: day.dayOfWeek,
  label: day.label,
  isActive: !WEEKEND_LABELS.includes(day.label),
  startTime: "09:00",
  endTime: "17:00",
}));

export const useCalendarSetupForm = () => {
  const { handleSubmit, formState, setValue, watch } =
    useForm<CalendarSetupFormSchema>({
      resolver: zodResolver(calendarSetupFormSchema),
      defaultValues: {
        activity: "",
        sessionLength: 0,
        minimumNotice: 0,
        weekDays: initialWeekDays,
      },
    });

  return {
    handleSubmit,
    formState,
    setValue,
    watch,
    initialWeekDays,
    SESSION_LENGTH_OPTIONS,
    MIN_NOTICE_OPTIONS,
  };
};
