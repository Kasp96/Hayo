import styles from "./CardActions.module.css";
import { ProfileItem } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarPlus,
  faIdBadge,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

interface Props {
  sendChatInvitation: () => Promise<void>;
  currentIndex: number;
  filteredUsersData: ProfileItem[];
  openProfile: (userId: string | undefined) => void;
}

export const CardActions = ({
  sendChatInvitation,
  openProfile,
  filteredUsersData,
  currentIndex,
}: Props) => {
  return (
    <div className={styles.cardActions}>
      <button className={`${styles.actionBtn} ${styles.actionBtnReport}`}>
        <span className={styles.actionBtnCircle}>
          <FontAwesomeIcon icon={faTriangleExclamation} />
        </span>
        <span className={styles.actionLabel}>Report</span>
      </button>

      <button
        className={`${styles.actionBtn} ${styles.actionBtnInvite}`}
        onPointerDown={sendChatInvitation}
      >
        <span className={styles.actionBtnCircle}>
          <FontAwesomeIcon icon={faCalendarPlus} />
        </span>
        <span className={styles.actionLabel}>Invite</span>
      </button>

      <button
        onPointerDown={() => openProfile(filteredUsersData[currentIndex]?.id)}
        className={`${styles.actionBtn} ${styles.actionBtnBadge}`}
      >
        <span className={styles.actionBtnCircle}>
          <FontAwesomeIcon icon={faIdBadge} />
        </span>
        <span className={styles.actionLabel}>Profile</span>
      </button>
    </div>
  );
};
