import React, { Dispatch, SetStateAction } from "react";
import styles from "./TrophyCardDate.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-regular-svg-icons";
import { InitialValuesProps } from "../../useTrophyCardLogic";

interface Props {
  edit: boolean;
  dateRef: React.RefObject<HTMLInputElement | null>;
  openDatePicker: () => void;
  initialValues: InitialValuesProps;
  setInitialValues: Dispatch<SetStateAction<InitialValuesProps>>;
  formatDatePL: (date: string) => string;
}

export const TrophyCardDate = ({
  edit,
  dateRef,
  openDatePicker,
  initialValues,
  setInitialValues,
  formatDatePL,
}: Props) => {
  return (
    <>
      {edit ? (
        <div className={styles.dateWrapper}>
          <input
            ref={dateRef}
            type="date"
            className={styles.dateInput}
            value={initialValues.date}
            onChange={(e) =>
              setInitialValues({
                ...initialValues,
                date: e.target.value,
              })
            }
          />

          <FontAwesomeIcon
            onClick={openDatePicker}
            icon={faCalendar}
            className={styles.calendarIcon}
          />
        </div>
      ) : (
        <p className={styles.date}>{formatDatePL(initialValues.date)}</p>
      )}
    </>
  );
};
