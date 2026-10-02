import styles from "./RepeatModeToggle.module.css";

export interface RepeatModeOption {
  label: string;
  value: "weekly" | "once";
}

interface Props {
  options: RepeatModeOption[];
  activeValue: "weekly" | "once";
  onSelect: (value: "weekly" | "once") => void;
}

export const RepeatModeToggle = ({ options, activeValue, onSelect }: Props) => {
  return (
    <div className={styles.segmented}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`${styles.segment} ${activeValue === option.value ? styles.segmentActive : ""}`}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
