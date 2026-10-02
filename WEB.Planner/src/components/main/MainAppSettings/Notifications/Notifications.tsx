import styles from "./Notifications.module.css";
import { Row } from "@/components/ui/Row/Row";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

export const Notifications = () => {
  return (
    <div className={styles.section}>
      <h3>Notifications</h3>
      <Row label="Email" value={<FontAwesomeIcon icon={faAngleRight} />} />
      <Row
        label="Push Notifications"
        value={<FontAwesomeIcon icon={faAngleRight} />}
      />
    </div>
  );
};
