import { Dispatch, SetStateAction, useRef, useState } from "react";
import { Dayjs } from "dayjs";
import styles from "../CalendarTopBar/CalendarTopBar.module.css";
import {
  faAngleLeft,
  faAngleRight,
  faAngleDown,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { createPortal } from "react-dom";
import { CalendarModal } from "../CalendarModal/CalendarModal";

interface Props {
  viewedMonth: string;
  viewedYear: string;
  selectedWeekStart: Dayjs;
  setSelectedWeekStart: Dispatch<SetStateAction<Dayjs>>;
  setSelectedDay: Dispatch<SetStateAction<Dayjs | null>>;
}

export const CalendarTopBar = ({
  viewedMonth,
  viewedYear,
  selectedWeekStart,
  setSelectedWeekStart,
  setSelectedDay
}: Props) => {
  const [isModalShown, setIsModalShown] = useState(false);
  const titleButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <div className={styles.topBar}>
      {isModalShown &&
        createPortal(
          <CalendarModal
            anchorRef={titleButtonRef}
            setIsModalShown={setIsModalShown}
            selectedWeekStart={selectedWeekStart}
            setSelectedWeekStart={setSelectedWeekStart}
            setSelectedDay={setSelectedDay}
          />,
          document.body,
        )}
      <button
        onClick={() =>
          setSelectedWeekStart(selectedWeekStart.subtract(7, "day"))
        }
        className={styles.navButton}
      >
        <FontAwesomeIcon icon={faAngleLeft} />
      </button>
      <button
        ref={titleButtonRef}
        onClick={(e) => {
          e.stopPropagation();
          setIsModalShown((prev) => !prev);
        }}
        className={`${styles.titleButton} ${isModalShown ? styles.titleButtonHidden : ""}`}
      >
        <h2 className={styles.calendarTitle}>
          {viewedMonth} {viewedYear}
        </h2>
        <FontAwesomeIcon icon={faAngleDown} className={styles.titleChevron} />
      </button>
      <button
        onClick={() => setSelectedWeekStart(selectedWeekStart.add(7, "day"))}
        className={styles.navButton}
      >
        <FontAwesomeIcon icon={faAngleRight} />
      </button>
    </div>
  );
};
