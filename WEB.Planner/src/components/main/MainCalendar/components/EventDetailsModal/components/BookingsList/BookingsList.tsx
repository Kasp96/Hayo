import dayjs from "dayjs";
import styles from "./BookingsList.module.css";

export interface BookingListItem {
  id: string;
  bookedByName: string;
  scheduledDate: string;
  startTime: string;
  statusLabel: string;
  statusVariant: "pending" | "confirmed" | "cancelled" | "default";
  note?: string | null;
}

interface Props {
  bookings: BookingListItem[];
}

export const BookingsList = ({ bookings }: Props) => {
  return (
    <div className={styles.list}>
      {bookings.map((booking) => (
        <div key={booking.id} className={styles.row}>
          <div className={styles.info}>
            <span className={styles.name}>{booking.bookedByName}</span>
            <span className={styles.meta}>
              {dayjs(booking.scheduledDate).format("dddd, MMM D")} ·{" "}
              {booking.startTime.slice(0, 5)}
            </span>
            {booking.note ? (
              <span className={styles.note}>{booking.note}</span>
            ) : null}
          </div>
          <span
            className={`${styles.status} ${styles[`status-${booking.statusVariant}`]}`}
          >
            {booking.statusLabel}
          </span>
        </div>
      ))}
    </div>
  );
};
