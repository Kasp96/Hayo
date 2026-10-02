import React from "react";
import styles from "./DateField.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-regular-svg-icons";
import { FieldErrors, UseFormRegister, UseFormWatch } from "react-hook-form";
import { TrophySchema } from "../../addNewTrophy.schema";

interface Props {
  openDatePicker: () => void;
  dateRef: React.RefObject<HTMLInputElement | null>;
  formatDatePL: (date: string) => string;
  register: UseFormRegister<TrophySchema>;
  formState: {
    errors: FieldErrors<TrophySchema>;
  };
  watch: UseFormWatch<TrophySchema>;
}

export const DateField = ({
  openDatePicker,
  dateRef,
  formatDatePL,
  register,
  formState: { errors },
  watch,
}: Props) => {
  const date = watch("date");

  const { ref: rhfRef, ...restRegister } = register("date");

  return (
    <div className={styles.field}>
      <div
        className={`${styles.dateWrapper} ${errors.date && styles.inputError}`}
        onClick={openDatePicker}
      >
        <input
          {...restRegister}
          ref={(el) => {
            rhfRef(el);
            dateRef.current = el;
          }}
          id="date"
          type="date"
          className={styles.hiddenDateInput}
        />

        <span className={styles.fakeDate}>
          {date ? formatDatePL(date) : "dd/mm/rrrr"}
        </span>

        <FontAwesomeIcon icon={faCalendar} />
      </div>

      {errors.date?.message && (
        <span className={styles.errorText}>{errors.date.message}</span>
      )}
    </div>
  );
};
