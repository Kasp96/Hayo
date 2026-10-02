import { Dispatch, SetStateAction } from "react";
import styles from "./NotificationsHeader.module.css";
import { readAllNotifications } from "@/api/notifications";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useQueryClient } from "@tanstack/react-query";

interface Props {
  setAreNotificationsShown: Dispatch<SetStateAction<boolean>>;
}

export const NotificationsHeader = ({ setAreNotificationsShown }: Props) => {
  const queryClient = useQueryClient();

  return (
    <div className={styles.header}>
      <h2>Notifications</h2>
      <button
        className={styles.readAllBtn}
        onClick={() => {
          readAllNotifications();
          queryClient.invalidateQueries({ queryKey: ["notifications"] });
        }}
      >
        Mark all as read
      </button>
      <button
        onClick={() => setAreNotificationsShown(false)}
        className={styles.closeModalBtn}
      >
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </div>
  );
};
