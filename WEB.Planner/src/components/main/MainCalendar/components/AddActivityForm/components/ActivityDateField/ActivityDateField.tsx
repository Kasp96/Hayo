import styles from "./ActivityDateField.module.css";
import errorStyles from "../../../formFieldError.module.css";
import { FormSection } from "../../../FormSection/FormSection";
import { FieldErrors } from "react-hook-form";
import { AddActivityFormSchema } from "../../addActivityForm.schema";

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  errors: FieldErrors<AddActivityFormSchema>;
}

export const ActivityDateField = ({
  label,
  value,
  onChange,
  errors,
}: Props) => {
  return (
    <FormSection label={label}>
      <input
        type="date"
        className={`${styles.dateInput} ${errors.specificDate && errorStyles.inputError} `}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {errors.specificDate && (
        <span className={errorStyles.errorText}>
          {errors.specificDate.message}
        </span>
      )}
    </FormSection>
  );
};
