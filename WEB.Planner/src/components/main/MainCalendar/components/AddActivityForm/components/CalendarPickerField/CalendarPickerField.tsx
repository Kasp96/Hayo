import styles from "./CalendarPickerField.module.css";
import errorStyles from "../../../formFieldError.module.css";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FormSection } from "../../../FormSection/FormSection";
import { FieldErrors } from "react-hook-form";
import { AddActivityFormSchema } from "../../addActivityForm.schema";

interface Props {
  label: string;
  placeholder: string;
  selectedName: string | null;
  onSelect: () => void;
  errors: FieldErrors<AddActivityFormSchema>;
}

export const CalendarPickerField = ({
  label,
  placeholder,
  selectedName,
  onSelect,
  errors,
}: Props) => {
  return (
    <FormSection label={label}>
      <div
        className={`${styles.field} ${selectedName ? styles.fieldFilled : ""}  ${errors.calendar && errorStyles.inputError}`}
        onClick={onSelect}
      >
        <span
          className={selectedName ? styles.fieldValue : styles.fieldPlaceholder}
        >
          {selectedName ?? placeholder}
        </span>
        <FontAwesomeIcon icon={faPencil} className={styles.editIcon} />
      </div>
      {errors.calendar && (
        <span className={errorStyles.errorText}>{errors.calendar.message}</span>
      )}
    </FormSection>
  );
};
