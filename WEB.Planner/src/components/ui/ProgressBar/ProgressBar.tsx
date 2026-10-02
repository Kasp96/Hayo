import styles from "./ProgressBar.module.css";

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar = ({ current, total }: ProgressBarProps) => {
  return (
    <div className={styles.wrapper}>
      {Array.from({ length: total - 1 }).map((_, i) => (
        <div
          data-testid="segment"
          key={i}
          className={`${styles.segment} ${
            i < current
              ? styles.done
              : i === current
                ? styles.active
                : styles.idle
          }`}
        />
      ))}
    </div>
  );
};
