import styles from "./CalendarSetupPrompt.module.css";
import { faCalendarDays, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface Props {
  onSetupClick: () => void;
  onClose: () => void;
}

export const CalendarSetupPrompt = ({ onSetupClick, onClose }: Props) => {
  return (
    <div className={styles.prompt}>
      <button
        className={styles.closeButton}
        onClick={onClose}
      >
        <FontAwesomeIcon icon={faXmark} />
      </button>

      <div className={styles.icon}>
        <FontAwesomeIcon icon={faCalendarDays} />
      </div>

      <h3 className={styles.title}>Set up your calendar</h3>
      <p className={styles.description}>
        Set your availability hours so others can book a session with you.
      </p>

      <button className={styles.ctaButton} onClick={() => onSetupClick()}>
        Set up now
      </button>
    </div>
  );
};
