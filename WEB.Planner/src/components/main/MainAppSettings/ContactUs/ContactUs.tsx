import styles from "./ContactUs.module.css";
import { Row } from "@/components/ui/Row/Row";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faCommentMedical,
  faHeadset
} from "@fortawesome/free-solid-svg-icons";

export const ContactUs = () => {
  return (
    <div className={styles.section}>
      <h3>Contact us</h3>
      <Row
        label="Help and Support"
        icon={faHeadset}
        value={<FontAwesomeIcon icon={faAngleRight} />}
      />
      <Row
        label="Report a Problem"
        icon={faCommentMedical}
        value={<FontAwesomeIcon icon={faAngleRight} />}
      />
    </div>
  );
};
