import styles from "./EventDetailsModal.module.css";
import {
  faClock,
  faTrashCan,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { SESSION_LENGTH_OPTIONS, MIN_NOTICE_OPTIONS } from "../calendarOptions";
import { CalendarStatusToggle } from "./components/CalendarStatusToggle/CalendarStatusToggle";
import {
  BookingsList,
  BookingListItem,
} from "./components/BookingsList/BookingsList";
import { TimeSelect } from "../TimeSelect/TimeSelect";
import { WEEK_DAYS } from "../weekDays";

interface Props {
  calendarName: string;
  dayOfWeek: number | null;
  specificDate: string | null;
  isCalendarActive: boolean;
  sessionLength: number | null;
  minimumNotice: number | null;
  bookings: BookingListItem[];
  startTime: string;
  endTime: string;
  onDayOfWeekChange: (value: number) => void;
  onSpecificDateChange: (value: string) => void;
  onStartTimeChange: (value: string) => void;
  onEndTimeChange: (value: string) => void;
  onToggleActive: () => void;
  onSelectSessionLength: (value: number) => void;
  onSelectMinimumNotice: (value: number) => void;
  onSave: () => void;
  onDelete: () => void;
  onClose: () => void;
}

export const EventDetailsModal = ({
  calendarName,
  dayOfWeek,
  specificDate,
  isCalendarActive,
  onToggleActive,
  sessionLength,
  minimumNotice,
  bookings,
  startTime,
  endTime,
  onDayOfWeekChange,
  onSpecificDateChange,
  onStartTimeChange,
  onEndTimeChange,
  onSelectSessionLength,
  onSelectMinimumNotice,
  onSave,
  onDelete,
  onClose,
}: Props) => {
  const dayOrDateLabel =
    specificDate !== null
      ? specificDate
      : (WEEK_DAYS.find((d) => d.dayOfWeek === dayOfWeek)?.label ?? "");

  const previewLabel = `${dayOrDateLabel} · ${startTime} - ${endTime}`;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.formCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>{calendarName}</h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className={styles.body}>
          <>
            <CalendarStatusToggle
              isActive={isCalendarActive}
              onToggle={onToggleActive}
            />
            <div className={styles.divider} />
          </>

          <div className={styles.section}>
            <span className={styles.sectionLabel}>Availability</span>

            <div className={styles.editorCard}>
              <div className={styles.previewRow}>
                <FontAwesomeIcon
                  icon={faClock}
                  className={styles.availabilityIcon}
                />
                <span className={styles.availabilityLabel}>
                  {previewLabel}
                </span>
              </div>

              <div className={styles.editorDivider} />

              <div className={styles.editorRow}>
                <span className={styles.editorRowLabel}>
                  {specificDate !== null ? "Date" : "Day"}
                </span>
                {specificDate !== null ? (
                  <input
                    type="date"
                    className={styles.dateInput}
                    value={specificDate}
                    onChange={(e) => onSpecificDateChange(e.target.value)}
                  />
                ) : (
                  <div className={styles.pillRow}>
                    {WEEK_DAYS.map((day) => (
                      <button
                        key={day.dayOfWeek}
                        type="button"
                        className={`${styles.pill} ${dayOfWeek === day.dayOfWeek ? styles.pillActive : ""}`}
                        onClick={() => onDayOfWeekChange(day.dayOfWeek)}
                      >
                        {day.shortLabel}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.editorDivider} />

              <div className={styles.editorRow}>
                <span className={styles.editorRowLabel}>Time</span>
                <div className={styles.timeInputs}>
                  <TimeSelect value={startTime} onChange={onStartTimeChange} />
                  <span className={styles.timeSeparator}>–</span>
                  <TimeSelect value={endTime} onChange={onEndTimeChange} />
                </div>
              </div>
            </div>
          </div>

          <div className={styles.divider} />

          {bookings.length > 0 ? (
            <>
              <div className={styles.section}>
                <span className={styles.sectionLabel}>Bookings</span>
                <BookingsList bookings={bookings} />
              </div>
              <div className={styles.divider} />
            </>
          ) : null}

          <div className={styles.section}>
            <span className={styles.sectionLabel}>Session length</span>
            <div className={styles.pillRow}>
              {SESSION_LENGTH_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`${styles.pill} ${option.value === sessionLength ? styles.pillActive : ""}`}
                  onClick={() => onSelectSessionLength(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <span className={styles.sectionLabel}>Minimum notice</span>
            <div className={styles.pillRow}>
              {MIN_NOTICE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`${styles.pill} ${option.value === minimumNotice ? styles.pillActive : ""}`}
                  onClick={() => onSelectMinimumNotice(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <p className={styles.hint}>
            Session length and notice apply to every availability in this
            calendar.
          </p>
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.saveButton} onClick={onSave}>
            Save
          </button>
          <button
            type="button"
            className={styles.deleteButton}
            onClick={onDelete}
          >
            <FontAwesomeIcon icon={faTrashCan} />
            Delete availability
          </button>
        </div>
      </div>
    </div>
  );
};
