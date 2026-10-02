import { useEffect, useState } from "react";
import FullCalendar, { EventClickInfo } from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import styles from "../MainCalendar/MainCalendar.module.css";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/purple.css";
import { CalendarTopBar } from "./components/CalendarTopBar/CalendarTopBar";
import { CalendarHeader } from "./components/CalendarHeader/CalendarHeader";
import { CalendarSetupPrompt } from "./components/CalendarSetupPrompt/CalendarSetupPrompt";
import { CalendarSetupForm } from "./components/CalendarSetupForm/CalendarSetupForm";
import { AddActivityForm } from "./components/AddActivityForm/AddActivityForm";
import { useCalendarNavigation } from "./useCalendarNavigation";
import dayjs from "dayjs";
import { useCalendar } from "./useCalendar";
import { Loader } from "@/components/ui/Loader/Loader";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { mapCalendarsToEvents } from "./mapCalendarsToEvents";
import { EventDetailsModal } from "./components/EventDetailsModal/EventDetailsModal";
import { WEEK_DAYS } from "./components/weekDays";
import { DeleteRuleConfirmModal } from "./components/DeleteRuleConfirmModal/DeleteRuleConfirmModal";
import { timeToMinutes } from "./components/timeToMinutes";
import toast from "react-hot-toast";
import { useRuleBookings } from "./useRuleBookings";
import { mapBookingRulesStatusToString } from "./mapBookingRulesStatusToString";

type ExtendedPropsDictionary = Record<string, string>;

export const MainCalendar = () => {
  const {
    viewedMonth,
    viewedYear,
    weekDays,
    selectedWeekStart,
    setSelectedWeekStart,
    selectedDay,
    setSelectedDay,
    calendarRef,
  } = useCalendarNavigation();

  const [isSetupFormShown, setIsSetupFormShown] = useState(false);
  const [isSetupPromptDismissed, setIsSetupPromptDismissed] = useState(false);
  const [isAddActivityFormShown, setIsAddActivityFormShown] = useState(false);
  const [isDeleteConfirmShown, setIsDeleteConfirmShown] = useState(false);
  const [selectedEvent, setSelectedEvent] =
    useState<ExtendedPropsDictionary | null>(null);

  const [specificDate, setSpecificDate] = useState<string | null>(null);
  const [dayOfWeek, setDayOfWeek] = useState<number | null>(null);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [sessionLength, setSessionLength] = useState<number | null>(null);
  const [minimumNotice, setMinimumNotice] = useState<number | null>(null);

  const {
    myCalendars,
    isPending,
    deleteCalendarRule,
    putCalendar,
    putCalendarRule,
    toggleCalendar,
  } = useCalendar();

  const selectedCalendar = myCalendars?.find(
    (name) => name.id === selectedEvent?.calendarId,
  );

  const selectedRule = selectedCalendar?.rules?.find(
    (rule) => rule.id === selectedEvent?.ruleId,
  );

  const { bookingRules } = useRuleBookings({
    calendarId: selectedCalendar?.id ?? "",
    ruleId: selectedRule?.id ?? "",
  });

  const getDayOrDateLabel = () =>
    selectedRule?.specificDate === null
      ? WEEK_DAYS.find((d) => d.dayOfWeek === selectedRule?.dayOfWeek)?.label
      : selectedRule?.specificDate;

  const eventLabel = `${getDayOrDateLabel()} · ${selectedRule?.startTime.slice(0, 5)} - ${selectedRule?.endTime.slice(0, 5)}`;

  useEffect(() => {
    setSpecificDate(selectedRule?.specificDate ?? null);
    setDayOfWeek(selectedRule?.dayOfWeek ?? null);
    setStartTime(selectedRule?.startTime.slice(0, 5) ?? "");
    setEndTime(selectedRule?.endTime.slice(0, 5) ?? "");
    setSessionLength(selectedCalendar?.sessionDurationMinutes ?? null);
    setMinimumNotice(selectedCalendar?.minHoursBeforeBooking ?? null);
  }, [selectedEvent]);

  const handleSelectEvent = (e: EventClickInfo) => {
    setSelectedEvent(e.event.extendedProps);
  };

  const handleToggleCalendar = async () => {
    try {
      await toggleCalendar(selectedCalendar?.id ?? "");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteRule = async () => {
    try {
      await deleteCalendarRule({
        calendarId: selectedCalendar?.id ?? "",
        ruleId: selectedRule?.id ?? "",
      });
      setIsDeleteConfirmShown(false);
      setSelectedEvent(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveCalendar = async () => {
    const isEditedRuleTooShort =
      sessionLength !== null &&
      timeToMinutes(endTime) - timeToMinutes(startTime) < sessionLength;

    const tooShortRule = selectedCalendar?.rules?.find(
      (rule) =>
        rule.id !== selectedRule?.id &&
        rule.isActive &&
        sessionLength !== null &&
        timeToMinutes(rule.endTime) - timeToMinutes(rule.startTime) <
          sessionLength,
    );

    if (isEditedRuleTooShort || tooShortRule) {
      toast.error(
        "Session length is longer than one of this calendar's availability windows.",
      );
      return;
    }

    try {
      await Promise.all([
        putCalendar({
          calendarId: selectedCalendar?.id ?? "",
          request: {
            sessionDurationMinutes: sessionLength,
            minHoursBeforeBooking: minimumNotice,
          },
        }),
        putCalendarRule({
          calendarId: selectedCalendar?.id ?? "",
          ruleId: selectedRule?.id ?? "",
          request: {
            dayOfWeek,
            specificDate,
            startTime,
            endTime,
          },
        }),
      ]);
      setSelectedEvent(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {isPending ? (
        <Loader />
      ) : (
        <div className={styles.calendarWrapper}>
          <CalendarTopBar
            viewedMonth={viewedMonth}
            viewedYear={viewedYear}
            selectedWeekStart={selectedWeekStart}
            setSelectedWeekStart={setSelectedWeekStart}
            setSelectedDay={setSelectedDay}
          />
          <CalendarHeader
            weekDays={weekDays}
            selectedDay={selectedDay}
            setSelectedDay={setSelectedDay}
          />
          <FullCalendar
            eventClick={(e) => handleSelectEvent(e)}
            events={mapCalendarsToEvents(myCalendars ?? [])}
            eventTimeFormat={{
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }}
            ref={calendarRef}
            className={styles.calendar}
            borderless
            plugins={[themePlugin, timeGridPlugin]}
            nowIndicator={true}
            headerToolbar={false}
            initialView="timeGridDay"
            height={100}
            scrollTime={dayjs().subtract(1, "hour").format("HH:00:00")}
            allDaySlot={false}
            slotMinTime="00:00:00"
            slotHeaderContent={(arg) => {
              const hours = String(arg.date.getHours()).padStart(2, "0");
              const minutes = String(arg.date.getMinutes()).padStart(2, "0");
              return (
                <span className={styles.slotLabel}>
                  {hours}:{minutes}
                </span>
              );
            }}
            dayHeaderContent={(arg) => (
              <div className={styles.dayHeaderContent}>
                <span className={styles.dayHeaderWeekday}>
                  {arg.weekdayText}
                </span>
                <span
                  className={`${styles.dayHeaderNumber} ${arg.isToday ? styles.dayHeaderToday : ""}`}
                >
                  {arg.dayNumberText}
                </span>
              </div>
            )}
          />

          {myCalendars?.length === 0 && !isSetupPromptDismissed ? (
            <CalendarSetupPrompt
              onClose={() => setIsSetupPromptDismissed(true)}
              onSetupClick={() => setIsSetupFormShown(true)}
            />
          ) : (
            <button
              className={styles.addActivityButton}
              onClick={() =>
                myCalendars?.length === 0
                  ? setIsSetupFormShown(true)
                  : setIsAddActivityFormShown(true)
              }
            >
              <FontAwesomeIcon icon={faPlus} />
            </button>
          )}

          {selectedEvent && (
            <EventDetailsModal
              calendarName={selectedCalendar?.tagName ?? ""}
              sessionLength={sessionLength}
              minimumNotice={minimumNotice}
              onClose={() => setSelectedEvent(null)}
              onSelectSessionLength={(value) => setSessionLength(value)}
              onSelectMinimumNotice={(value) => setMinimumNotice(value)}
              onDelete={() => setIsDeleteConfirmShown(true)}
              onSave={handleSaveCalendar}
              onToggleActive={handleToggleCalendar}
              isCalendarActive={selectedCalendar?.isActive ?? false}
              bookings={mapBookingRulesStatusToString(bookingRules ?? [])}
              specificDate={specificDate}
              dayOfWeek={dayOfWeek}
              startTime={startTime}
              endTime={endTime}
              onSpecificDateChange={(value) => setSpecificDate(value)}
              onStartTimeChange={(value) => setStartTime(value)}
              onEndTimeChange={(value) => setEndTime(value)}
              onDayOfWeekChange={(value) => setDayOfWeek(value)}
            />
          )}

          {isDeleteConfirmShown && (
            <DeleteRuleConfirmModal
              eventLabel={eventLabel ?? ""}
              onCancel={() => setIsDeleteConfirmShown(false)}
              onConfirm={handleDeleteRule}
              bookingsCount={bookingRules?.length ?? 0}
            />
          )}

          {isSetupFormShown && (
            <CalendarSetupForm onClose={() => setIsSetupFormShown(false)} />
          )}

          {isAddActivityFormShown && myCalendars && myCalendars.length !== 0 ? (
            <AddActivityForm onClose={() => setIsAddActivityFormShown(false)} />
          ) : null}
        </div>
      )}
    </>
  );
};
