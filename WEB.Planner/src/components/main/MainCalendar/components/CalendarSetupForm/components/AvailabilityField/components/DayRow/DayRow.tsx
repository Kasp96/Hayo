import styles from "./DayRow.module.css";
import { TimeSelect } from "../../../../../TimeSelect/TimeSelect";

export interface WeekDay {
  id: number;
  label: string;
  isActive: boolean;
  startTime: string;
  endTime: string;
}

interface Props {
  day: WeekDay;
  onToggle: () => void;
  onStartTimeChange: (value: string) => void;
  onEndTimeChange: (value: string) => void;
  endTimeInvalid?: boolean;
  errorMessage?: string;
}

export const DayRow = ({
  day,
  onToggle,
  onStartTimeChange,
  onEndTimeChange,
  endTimeInvalid,
  errorMessage,
}: Props) => {
  return (
    <div className={styles.dayRow}>
      <button
        type="button"
        className={`${styles.dayToggle} ${day.isActive ? styles.dayToggleActive : ""}`}
        onClick={onToggle}
      >
        {day.label}
      </button>

      {day.isActive ? (
        <div className={styles.timeColumn}>
          <div className={styles.timeInputs}>
            <TimeSelect
              value={day.startTime}
              onChange={onStartTimeChange}
              invalid={false}
            />
            <span className={styles.timeSeparator}>–</span>
            <TimeSelect
              value={day.endTime}
              onChange={onEndTimeChange}
              invalid={endTimeInvalid}
            />
          </div>
          {errorMessage && <span className={styles.dayError}>{errorMessage}</span>}
        </div>
      ) : (
        <span className={styles.unavailable}>Day off</span>
      )}
    </div>
  );
};
