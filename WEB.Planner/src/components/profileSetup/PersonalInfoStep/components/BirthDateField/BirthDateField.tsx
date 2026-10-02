import { ProfileState } from "@/store/profile/useProfileStore";
import styles from "../../PersonalInfoStep.module.css";
import { DateSelect } from "../DateSelect/DateSelect";
import { useBirthDateLogic } from "./useBirthDateLogic";

interface Props {
  birthDate: string;
  userAge: string;
  setField: (key: keyof ProfileState, value: unknown) => void;
}

export const BirthDateField = ({ birthDate, userAge, setField }: Props) => {
  const {
    day,
    handleDayChange,
    dayOptions,
    month,
    handleMonthChange,
    monthOptions,
    year,
    handleYearChange,
    yearOptions,
  } = useBirthDateLogic({ birthDate, setField });

  return (
    <div className={styles.fieldCard}>
      <div className={styles.fieldInner}>
        <div className={styles.fieldLabelRow}>
          <span className={styles.fieldLabel}>Date of birth</span>
          {userAge && <div className={styles.ageBadge}>{userAge}</div>}
        </div>
        <div className={styles.datePicker}>
          <div className={styles.dateColumn}>
            <span className={styles.dateColumnLabel}>Day</span>
            <DateSelect
              value={day}
              onChange={handleDayChange}
              options={dayOptions}
              placeholder="--"
            />
          </div>
          <span className={styles.dateSeparator} />
          <div className={`${styles.dateColumn} ${styles.dateColumnMonth}`}>
            <span className={styles.dateColumnLabel}>Month</span>
            <DateSelect
              value={month}
              onChange={handleMonthChange}
              options={monthOptions}
              placeholder="---"
            />
          </div>
          <span className={styles.dateSeparator} />
          <div className={styles.dateColumn}>
            <span className={styles.dateColumnLabel}>Year</span>
            <DateSelect
              value={year}
              onChange={handleYearChange}
              options={yearOptions}
              placeholder="----"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
