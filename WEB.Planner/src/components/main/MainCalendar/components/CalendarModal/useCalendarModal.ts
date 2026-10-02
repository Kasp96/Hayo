import {
  Dispatch,
  RefObject,
  SetStateAction,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  CalendarDayCell,
  CalendarMonthCell,
  CalendarYearCell,
  ViewMode,
} from "@/constants/calendars";
import { isSameDay } from "@/utils/isSameDay";
import dayjs, { Dayjs } from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(isoWeek);

interface Props {
  anchorRef: RefObject<HTMLButtonElement | null>;
  setIsModalShown: Dispatch<SetStateAction<boolean>>;
  selectedWeekStart: Dayjs;
}

export const useCalendarModal = ({
  anchorRef,
  setIsModalShown,
  selectedWeekStart,
}: Props) => {
  const initialMonthStart = selectedWeekStart.startOf("month");

  const [anchorPosition, setAnchorPosition] = useState({ top: 0, left: 0 });
  const [selectedMonthStart, setSelectedMonthStart] =
    useState<Dayjs>(initialMonthStart);

  const [viewMode, setViewMode] = useState<ViewMode>("days");
  const modalRef = useRef<HTMLDivElement>(null);

  const viewedCalendarMonth = selectedMonthStart.format("MMMM");
  const viewedCalendarYear = selectedMonthStart.format("YYYY");

  const grayOutDay = (day: Dayjs) => {
    if (day.isSame(selectedMonthStart, "month")) {
      return false;
    }
    return true;
  };

  const buildGrid = <T>(
    rows: number,
    cols: number,
    cellBuilder: (id: number, offset: number) => T,
  ): T[][] => {
    return Array.from({ length: rows }, (_, rowIndex) =>
      Array.from({ length: cols }, (_, colIndex) =>
        cellBuilder(colIndex, rowIndex * cols + colIndex),
      ),
    );
  };
  const buildCalendarDayCell = (
    id: number,
    offset: number,
  ): CalendarDayCell => {
    const day = selectedMonthStart.startOf("isoWeek").add(offset, "day");
    return {
      id,
      day,
      isOtherMonth: grayOutDay(day),
      isToday: isSameDay(day, dayjs()),
    };
  };

  const buildCalendarMonthCell = (
    id: number,
    offset: number,
  ): CalendarMonthCell => {
    const month = selectedMonthStart.startOf("year").add(offset, "month");
    return {
      id,
      month,
    };
  };
  const buildCalendarYearCell = (
    id: number,
    offset: number,
  ): CalendarYearCell => {
    const year = selectedMonthStart.startOf("year").add(offset, "year");
    return {
      id,
      year,
    };
  };
  const CALENDAR_WEEKS: CalendarDayCell[][] = buildGrid(
    5,
    7,
    buildCalendarDayCell,
  );

  const CALENDAR_MONTHS: CalendarMonthCell[][] = buildGrid(
    4,
    3,
    buildCalendarMonthCell,
  );

  const CALENDAR_YEARS: CalendarYearCell[][] = buildGrid(
    4,
    3,
    buildCalendarYearCell,
  );

  useLayoutEffect(() => {
    if (anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setAnchorPosition({ top: rect.top, left: rect.left + rect.width / 2 });
    }
  }, [anchorRef]);

  useEffect(() => {
    const checkOutsideClick = (e: MouseEvent) => {
      if (
        !modalRef.current?.contains(e.target as Node) &&
        !anchorRef.current?.contains(e.target as Node)
      ) {
        setIsModalShown(false);
      }
    };

    document.addEventListener("click", checkOutsideClick);
    return () => document.removeEventListener("click", checkOutsideClick);
  }, [anchorRef, setIsModalShown]);

  return {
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
  };
};
