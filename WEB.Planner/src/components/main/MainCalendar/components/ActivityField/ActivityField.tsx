import styles from "./ActivityField.module.css";
import errorStyles from "../formFieldError.module.css";
import { faPencil, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FieldErrors } from "react-hook-form";
import { CalendarSetupFormSchema } from "../CalendarSetupForm/calendarSetupForm.schema";

type Props = {
  label: string;
  placeholder: string;
  selectedName: string | null;
  onClick: () => void;
  onClear: () => void;
  errors: FieldErrors<CalendarSetupFormSchema>;
};

export const ActivityField = ({
  label,
  placeholder,
  selectedName,
  onClick,
  onClear,
  errors,
}: Props) => {
  return (
    <div className={styles.section}>
      <span className={styles.sectionLabel}>{label}</span>
      <div
        className={`${styles.field} ${selectedName ? styles.fieldFilled : ""} ${errors.activity && errorStyles.inputError} `}
        onClick={onClick}
      >
        <span
          className={selectedName ? styles.fieldValue : styles.fieldPlaceholder}
        >
          {selectedName ?? placeholder}
        </span>

        <div className={styles.actions}>
          {selectedName && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          )}
          <FontAwesomeIcon icon={faPencil} className={styles.editIcon} />
        </div>
      </div>
      {errors.activity && (
        <span className={errorStyles.errorText}>{errors.activity.message}</span>
      )}
    </div>
  );
};
