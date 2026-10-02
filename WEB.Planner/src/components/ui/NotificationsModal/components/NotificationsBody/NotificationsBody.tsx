import styles from "./NotificationsBody.module.css";
import { NotificationItem } from "../NotificationItem/NotificationItem";
import { GetNotificationsItems } from "@/types/notifications.types";

interface Props {
  notifications: GetNotificationsItems[];
}

export const NotificationsBody = ({notifications}: Props) => {
  return (
    <div data-testid="notificationsBody" className={styles.body}>
      {notifications.map((notification) => {
        return (
          <NotificationItem key={notification.id} notification={notification} />
        );
      })}
    </div>
  );
};
