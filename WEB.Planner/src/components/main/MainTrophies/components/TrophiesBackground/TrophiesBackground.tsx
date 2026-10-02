import styles from "./TrophiesBackground.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrophy } from "@fortawesome/free-solid-svg-icons";

export const TrophiesBackground = () => {
  return (
    <div className={styles.bgShadow}>
      <FontAwesomeIcon icon={faTrophy} />
    </div>
  );
};
