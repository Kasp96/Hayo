import { Dispatch, RefObject, SetStateAction } from "react";
import styles from "./CalendarModal.module.css";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { WEEK_DAY_LABELS, Direction } from "@/constants/calendars";
import { useCalendarModal } from "./useCalendarModal";
import { Dayjs } from "dayjs";

interface Props {
  anchorRef: RefObject<HTMLButtonElement | null>;
  setIsModalShown: Dispatch<SetStateAction<boolean>>;
  selectedWeekStart: Dayjs;
  setSelectedWeekStart: Dispatch<SetStateAction<Dayjs>>;
  setSelectedDay: Dispatch<SetStateAction<Dayjs | null>>;
}

export const CalendarModal = ({
  anchorRef,
  setIsModalShown,
  selectedWeekStart,
  setSelectedWeekStart,
  setSelectedDay,
}: Props) => {
  const {
    modalRef,
    anchorPosition,
    viewMode,
    setViewMode,
    CALENDAR_WEEKS,
    CALENDAR_MONTHS,
    CALENDAR_YEARS,
    selectedMonthStart,
    setSelectedMonthStart,
    viewedCalendarMonth,
    viewedCalendarYear,
  } = useCalendarModal({
    anchorRef,
    setIsModalShown,
    selectedWeekStart,
  });

  const checkViewMode = () => {
    switch (viewMode) {
      case "days":
        return `${viewedCalendarMonth} ${viewedCalendarYear}`;
      case "months":
        return viewedCalendarYear;
      case "years":
        return `${viewedCalendarYear} - ${Number(viewedCalendarYear) + 11}`;
      default:
        return "";
    }
  };

  const shiftMode = () => {
    switch (viewMode) {
      case "days":
        return setViewMode("months");
      case "months":
        return setViewMode("years");
    }
  };

  const shiftDate = (direction: Direction) => {
    type ShiftUnit = "month" | "year";
    let obj: { amount: number; unit: ShiftUnit };

    switch (viewMode) {
      case "days":
        obj = { amount: 1, unit: "month" };
        break;

      case "months":
        obj = { amount: 1, unit: "year" };
        break;

      case "years":
        obj = { amount: 12, unit: "year" };
        break;
    }
    if (direction === "left") {
      return setSelectedMonthStart(
        selectedMonthStart.subtract(obj.amount, obj.unit),
      );
    }
    if (direction === "right") {
      return setSelectedMonthStart(
        selectedMonthStart.add(obj.amount, obj.unit),
      );
    }
  };

  return (
    <div
      ref={modalRef}
      className={styles.modal}
      style={{ top: anchorPosition.top, left: anchorPosition.left }}
    >
      <div className={styles.header}>
        <button
          onClick={() => {
            shiftDate("left");
          }}
          className={styles.navButton}
        >
          <FontAwesomeIcon icon={faAngleLeft} />
        </button>
        <h2
          onClick={() => {
            shiftMode();
          }}
          className={styles.title}
        >
          {checkViewMode()}
        </h2>
        <button
          onClick={() => {
            shiftDate("right");
          }}
          className={styles.navButton}
        >
          <FontAwesomeIcon icon={faAngleRight} />
        </button>
      </div>

      {viewMode === "days" && (
        <div className={styles.weekDaysRow}>
          {WEEK_DAY_LABELS.map((label, index) => (
            <span
              key={index}
              className={`${styles.weekDayLabel} ${index >= 5 ? styles.weekend : ""}`}
            >
              {label}
            </span>
          ))}
        </div>
      )}

      <div className={styles.daysGrid}>
        {viewMode === "days" &&
          CALENDAR_WEEKS.map((week, weekIndex) => (
            <div className={styles.weekRow} key={weekIndex}>
              {week.map((cell) => (
                <button
                  onClick={() => {
                    setSelectedDay(cell.day);
                    setSelectedWeekStart(cell.day.startOf("isoWeek"));
                    setIsModalShown(false);
                  }}
                  key={cell.id}
                  className={`${styles.dayCell} ${cell.isOtherMonth ? styles.otherMonth : ""} ${cell.isToday ? styles.today : ""}`}
                >
                  {cell.day.date()}
                </button>
              ))}
            </div>
          ))}

        {viewMode === "months" &&
          CALENDAR_MONTHS.map((row, rowIndex) => (
            <div className={styles.weekRow} key={rowIndex}>
              {row.map((cell) => (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMonthStart(cell.month);
                    setViewMode("days");
                  }}
                  key={cell.id}
                  className={styles.monthCell}
                >
                  {cell.month.format("MMMM")}
                </button>
              ))}
            </div>
          ))}

        {viewMode === "years" &&
          CALENDAR_YEARS.map((row, rowIndex) => (
            <div className={styles.weekRow} key={rowIndex}>
              {row.map((cell) => (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMonthStart(cell.year);
                    setViewMode("months");
                  }}
                  key={cell.id}
                  className={styles.yearCell}
                >
                  {cell.year.format("YYYY")}
                </button>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
};
