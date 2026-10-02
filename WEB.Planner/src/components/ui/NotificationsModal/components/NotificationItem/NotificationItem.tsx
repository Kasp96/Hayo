import { useState } from "react";
import { acceptChatInvitation, rejectChatInvitation } from "@/api/contacts";
import { readSingleNotification } from "@/api/notifications";
import styles from "./NotificationItem.module.css";
import { getRelativeTime } from "@/utils/getRelativeTime";
import IMG from "@/assets/logoSmall.png";
import { useAuthStore } from "@/store/auth/useAuthStore";
import toast from "react-hot-toast";
import { GetNotificationsItems } from "@/types/notifications.types";
import { useQueryClient } from "@tanstack/react-query";

interface Props {
  notification: GetNotificationsItems;
}

export const NotificationItem = ({ notification }: Props) => {
  const [isPending, setIsPending] = useState<boolean>(false);
  const [localStatus, setLocalStatus] = useState<number | null>(null);
  const [isRead, setIsRead] = useState<boolean>(notification.isRead);
  const queryClient = useQueryClient();
  const { myUserId: myId } = useAuthStore();

  const parsed =
    typeof notification.data === "string"
      ? JSON.parse(notification.data)
      : notification.data;

  const status = localStatus ?? parsed?.invitationStatus;

  const handleAccept = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPending) return;
    setIsPending(true);
    acceptChatInvitation(notification.relatedEntityId, myId)
      .then(async () => {
        setLocalStatus(2);
        await readSingleNotification(notification.id);
        setIsRead(true);
        queryClient.invalidateQueries({ queryKey: ["notifications"] });
      })
      .catch(() =>
        toast.error("Failed to accept invitation. Please try again."),
      )
      .finally(() => setIsPending(false));
  };

  const handleReject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPending) return;
    setIsPending(true);
    rejectChatInvitation(notification.relatedEntityId)
      .then(async () => {
        setLocalStatus(3);
        await readSingleNotification(notification.id);
        setIsRead(true);
        queryClient.invalidateQueries({ queryKey: ["notifications"] });
      })
      .catch(() =>
        toast.error("Failed to decline invitation. Please try again."),
      )
      .finally(() => setIsPending(false));
  };

  return (
    <div
      data-testid="item"
      onClick={async () => {
        if (isRead) return;
        setIsRead(true);
        await readSingleNotification(notification.id);
        queryClient.invalidateQueries({ queryKey: ["notifications"] });
      }}
      key={notification.id}
      className={
        isRead ? styles.notification : `${styles.notification} ${styles.unread}`
      }
    >
      <div className={styles.left}>
        <img src={IMG} alt="notification avatar" />
        <div className={styles.notificationInfo}>
          <p
            data-testid="notificationTitle"
            className={styles.notificationTitle}
          >
            {notification.type === 2 &&
              `${parsed.accepterName} accepted your request`}
            {notification.type === 3 &&
              `${parsed.rejecterName} declined your request`}
            {status === 1 && (
              <>
                {notification.content}{" "}
                <button onClick={handleAccept} className={styles.invitationBtn}>
                  Accept
                </button>
                {" / "}
                <button onClick={handleReject} className={styles.invitationBtn}>
                  Decline
                </button>
              </>
            )}
            {status === 2 && `Accepted invitation from ${parsed.requesterName}`}
            {status === 3 && `Declined invitation from ${parsed.requesterName}`}
          </p>
          <p className={styles.notificationDate}>
            {getRelativeTime(notification.createdAt)}
          </p>
        </div>
      </div>
      {notification.isRead ? (
        ""
      ) : (
        <div className={styles.notificationUnread}></div>
      )}
    </div>
  );
};
