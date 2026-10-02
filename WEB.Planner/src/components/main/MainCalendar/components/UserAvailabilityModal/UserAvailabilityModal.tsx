import dayjs from "dayjs";
import styles from "./UserAvailabilityModal.module.css";
import { faCalendarDays, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Calendars } from "@/types/calendars.types";
import { mapUserCalendarsToSlotGroups } from "../../mapUserCalendarsToSlotGroups";

interface Props {
  userName: string;
  calendars: Calendars[];
  onClose: () => void;
}

export const UserAvailabilityModal = ({
  userName,
  calendars,
  onClose,
}: Props) => {
  const slotGroups = mapUserCalendarsToSlotGroups(calendars);
  const hasAvailability = slotGroups.length > 0;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>{userName}&apos;s availability</h2>
            <p className={styles.subtitle}>Read-only — for browsing only</p>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {hasAvailability ? (
          <div className={styles.list}>
            {slotGroups.map((group) => (
              <div key={group.date} className={styles.dayGroup}>
                <p className={styles.dayLabel}>
                  {dayjs(group.date).format("dddd, MMM D")}
                </p>
                <div className={styles.pillRow}>
                  {group.slots.map((slot, index) => (
                    <div key={index} className={styles.slotPill}>
                      <span className={styles.slotTime}>
                        {slot.startTime.slice(0, 5)} –{" "}
                        {slot.endTime.slice(0, 5)}
                      </span>
                      <span className={styles.slotTag}>{slot.tagName}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <FontAwesomeIcon
              icon={faCalendarDays}
              className={styles.emptyIcon}
            />
            <p className={styles.emptyTitle}>No availability yet</p>
            <p className={styles.emptyHint}>
              {userName} hasn&apos;t published any open slots.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
