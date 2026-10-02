import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addActivityFormSchema,
  AddActivityFormSchema,
} from "./addActivityForm.schema";
import { RepeatModeOption } from "./components/RepeatModeToggle/RepeatModeToggle";
import { WEEK_DAYS } from "../weekDays";

const REPEAT_MODES: RepeatModeOption[] = [
  { label: "One-time", value: "once" },
  { label: "Repeats weekly", value: "weekly" },
];

const initialWeekDays = WEEK_DAYS.map((day) => ({
  label: day.shortLabel,
  value: day.dayOfWeek,
}));

export const useAddActivityForm = () => {
  const { handleSubmit, formState, setValue, watch, resetField } =
    useForm<AddActivityFormSchema>({
      resolver: zodResolver(addActivityFormSchema),
      defaultValues: {
        calendar: "",
        dayOfWeek: [],
        specificDate: "",
        startTime: "10:00",
        endTime: "12:00",
        mode: "once",
      },
    });

  return {
    initialWeekDays,
    REPEAT_MODES,
    handleSubmit,
    formState,
    setValue,
    watch,
    resetField,
  };
};
