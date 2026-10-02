import { Dispatch, SetStateAction, useEffect, useRef } from "react";
import styles from "./NotificationsModal.module.css";
import { NotificationsHeader } from "./components/NotificationsHeader/NotificationsHeader";
import { NotificationsBody } from "./components/NotificationsBody/NotificationsBody";
import { GetNotificationsItems } from "@/types/notifications.types";

interface Props {
  setAreNotificationsShown: Dispatch<SetStateAction<boolean>>;
  notifications: GetNotificationsItems[];
}

export const NotificationsModal = ({
  setAreNotificationsShown,
  notifications,
}: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const checkOutsideClick = (e: MouseEvent) => {
    if (!modalRef.current?.contains(e.target as Node)) {
      setAreNotificationsShown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", checkOutsideClick);
    return () => {
      document.removeEventListener("click", checkOutsideClick);
    };
  }, []);

  return (
    <div ref={modalRef} className={styles.modal}>
      <NotificationsHeader setAreNotificationsShown={setAreNotificationsShown} />
      {notifications.length === 0 ? (
        <p className={styles.emptyState}>No new notifications</p>
      ) : (
        <NotificationsBody notifications={notifications} />
      )}

      <button className={styles.viewAllBtn}>View all</button>
    </div>
  );
};
