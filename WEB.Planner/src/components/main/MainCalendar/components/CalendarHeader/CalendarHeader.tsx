import { Day } from "@/types/calendars.types";
import styles from "../CalendarHeader/CalendarHeader.module.css";
import { Dispatch, SetStateAction } from "react";
import dayjs, { Dayjs } from "dayjs";
import { isSameDay } from "@/utils/isSameDay";

interface Props {
  weekDays: Day[];
  selectedDay: Dayjs | null;
  setSelectedDay: Dispatch<SetStateAction<Dayjs | null>>;
}

export const CalendarHeader = ({
  weekDays,
  selectedDay,
  setSelectedDay,
}: Props) => {
  return (
    <div className={styles.calendarHeader}>
      {weekDays.map((day) => {
        return (
          <div className={styles.dayColumn} key={day.id}>
            <span className={styles.dayLabel}>{day.label}</span>
            <button
              onClick={() => {
                setSelectedDay(day.date);

              }}
              className={`${styles.dayNumber} ${isSameDay(day.date, dayjs()) ? styles.currentDay : ""} ${isSameDay(day.date, selectedDay) ? styles.selectedDay : ""} `}
            >
              {day.date.date()}
            </button>
          </div>
        );
      })}
    </div>
  );
};
