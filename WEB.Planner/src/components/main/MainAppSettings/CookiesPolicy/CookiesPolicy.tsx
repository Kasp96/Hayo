import styles from "./CookiesPolicy.module.css";
import { Row } from "@/components/ui/Row/Row";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

export const CookiesPolicy = () => {
  return (
    <div className={styles.section}>
      <h3>Cookies Policy</h3>
      <Row label="Privacy Policy" value={<FontAwesomeIcon icon={faAngleRight} />} />
      <Row
        label="Privacy Settings"
        value={<FontAwesomeIcon icon={faAngleRight} />}
      />
    </div>
  );
};
