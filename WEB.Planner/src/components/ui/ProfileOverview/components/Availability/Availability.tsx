import styles from "../../ProfileOverview.module.css";
import availabilityStyles from "./Availability.module.css";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface Props {
  onShowAvailability: () => void;
}

export const Availability = ({ onShowAvailability }: Props) => {
  return (
    <section className={styles.card}>
      <p className={styles.sectionLabel}>Availability</p>
      <button
        type="button"
        className={availabilityStyles.viewButton}
        onClick={onShowAvailability}
      >
        <FontAwesomeIcon icon={faCalendarDays} />
        View availability
      </button>
    </section>
  );
};
