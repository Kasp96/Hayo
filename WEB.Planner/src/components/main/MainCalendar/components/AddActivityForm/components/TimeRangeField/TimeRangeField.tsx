import styles from "./TimeRangeField.module.css";
import { FormSection } from "../../../FormSection/FormSection";
import { TimeSelect } from "../../../TimeSelect/TimeSelect";
import { FieldErrors } from "react-hook-form";
import { AddActivityFormSchema } from "../../addActivityForm.schema";

interface Props {
  label: string;
  startTime: string;
  endTime: string;
  onStartTimeChange: (value: string) => void;
  onEndTimeChange: (value: string) => void;
  errors: FieldErrors<AddActivityFormSchema>;
}

export const TimeRangeField = ({
  label,
  startTime,
  endTime,
  onStartTimeChange,
  onEndTimeChange,
  errors,
}: Props) => {
  const endTimeError = errors.endTime;

  return (
    <FormSection label={label}>
      <div className={styles.timeColumn}>
        <div className={styles.timeInputs}>
          <TimeSelect value={startTime} onChange={onStartTimeChange} />
          <span className={styles.timeSeparator}>–</span>
          <TimeSelect
            value={endTime}
            onChange={onEndTimeChange}
            invalid={!!endTimeError}
          />
        </div>
        <span
          className={`${styles.timeError} ${endTimeError ? styles.timeErrorVisible : ""}`}
        >
          {endTimeError?.message}
        </span>
      </div>
    </FormSection>
  );
};
