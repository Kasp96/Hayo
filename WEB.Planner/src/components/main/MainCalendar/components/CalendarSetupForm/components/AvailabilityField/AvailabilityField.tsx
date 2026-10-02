import styles from "./AvailabilityField.module.css";
import errorStyles from "../../../formFieldError.module.css";
import { FormSection } from "../../../FormSection/FormSection";
import { DayRow, WeekDay } from "./components/DayRow/DayRow";
import { FieldErrors } from "react-hook-form";
import { CalendarSetupFormSchema } from "../../calendarSetupForm.schema";

interface Props {
  label: string;
  days: WeekDay[];
  onToggleDay: (label: string) => void;
  onStartTimeChange: (label: string, value: string) => void;
  onEndTimeChange: (label: string, value: string) => void;
  errors: FieldErrors<CalendarSetupFormSchema>;
}

export const AvailabilityField = ({
  label,
  days,
  onToggleDay,
  onStartTimeChange,
  onEndTimeChange,
  errors,
}: Props) => {
  const weekDaysMessage = errors?.weekDays?.message;

  return (
    <FormSection
      label={label}
      className={weekDaysMessage ? styles.sectionErrorSpacing : ""}
    >
      <div
        className={`${styles.daysList} ${
          weekDaysMessage ? styles.daysListError : ""
        }`}
      >
        {days.map((day, index) => {
          const endTimeError = errors?.weekDays?.[index]?.endTime;

          return (
            <DayRow
              key={day.label}
              day={day}
              onToggle={() => onToggleDay(day.label)}
              onStartTimeChange={(value) => onStartTimeChange(day.label, value)}
              onEndTimeChange={(value) => onEndTimeChange(day.label, value)}
              endTimeInvalid={!!endTimeError}
              errorMessage={endTimeError?.message}
            />
          );
        })}
      </div>
      {errors && (
        <span className={errorStyles.errorText}>
          {errors.weekDays?.message}
        </span>
      )}
    </FormSection>
  );
};
