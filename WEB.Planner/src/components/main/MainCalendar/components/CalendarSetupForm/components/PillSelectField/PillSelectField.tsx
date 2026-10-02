import styles from "./PillSelectField.module.css";
import errorStyles from "../../../formFieldError.module.css";
import { FormSection } from "../../../FormSection/FormSection";
import { FieldErrors } from "react-hook-form";
import { CalendarSetupFormSchema } from "../../calendarSetupForm.schema";

export type PillOption = {
  value: number;
  label: string;
};

type Props = {
  label: string;
  options: PillOption[];
  activeValue: number | undefined;
  onSelect: (value: number) => void;
  errors: FieldErrors<CalendarSetupFormSchema>;
  name: "sessionLength" | "minimumNotice";
};

export const PillSelectField = ({
  label,
  options,
  activeValue,
  onSelect,
  errors,
  name,
}: Props) => {
  const fieldError = errors[name];

  return (
    <FormSection label={label}>
      <div className={styles.pillRow}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`${styles.pill} ${option.value === activeValue ? styles.pillActive : ""} ${fieldError ? errorStyles.inputError : ""}`}
            onClick={() => onSelect(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {fieldError && (
        <span className={errorStyles.errorText}>{fieldError.message}</span>
      )}
    </FormSection>
  );
};
