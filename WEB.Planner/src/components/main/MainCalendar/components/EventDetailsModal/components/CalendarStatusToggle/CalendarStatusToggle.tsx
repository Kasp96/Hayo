import styles from "./CalendarStatusToggle.module.css";

interface Props {
  isActive: boolean;
  onToggle: () => void;
}

export const CalendarStatusToggle = ({ isActive, onToggle }: Props) => {
  return (
    <div className={styles.statusRow}>
      <div className={styles.statusText}>
        <span className={styles.statusLabel}>
          {isActive ? "Calendar active" : "Calendar paused"}
        </span>
        <span className={styles.statusHint}>
          Paused calendars stop accepting new bookings.
        </span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={isActive}
        className={`${styles.switch} ${isActive ? styles.switchOn : ""}`}
        onClick={onToggle}
      >
        <span className={styles.switchThumb} />
      </button>
    </div>
  );
};
