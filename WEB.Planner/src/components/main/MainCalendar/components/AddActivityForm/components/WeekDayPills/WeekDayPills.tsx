import styles from "./WeekDayPills.module.css";
import errorStyles from "../../../formFieldError.module.css";
import { FormSection } from "../../../FormSection/FormSection";
import { FieldErrors } from "react-hook-form";
import { AddActivityFormSchema } from "../../addActivityForm.schema";

export interface WeekDayOption {
  label: string;
  value: number;
}

interface Props {
  label: string;
  days: WeekDayOption[];
  activeValues: number[] | undefined;
  onToggle: (value: number) => void;
  errors: FieldErrors<AddActivityFormSchema>;
}

export const WeekDayPills = ({
  label,
  days,
  activeValues,
  onToggle,
  errors,
}: Props) => {
  return (
    <FormSection label={label}>
      <div className={styles.pillRow}>
        {days.map((day) => (
          <button
            key={day.value}
            type="button"
            className={`${styles.pill} ${activeValues?.includes(day.value) ? styles.pillActive : ""} ${errors.dayOfWeek && errorStyles.inputError}`}
            onClick={() => onToggle(day.value)}
          >
            {day.label}
          </button>
        ))}
      </div>
      {errors.dayOfWeek && (
        <span className={errorStyles.errorText}>
          {errors.dayOfWeek.message}
        </span>
      )}
    </FormSection>
  );
};
