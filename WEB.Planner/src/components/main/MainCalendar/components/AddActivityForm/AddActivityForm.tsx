import { useEffect, useState } from "react";
import styles from "./AddActivityForm.module.css";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ActivitySelectModal } from "../ActivitySelectModal/ActivitySelectModal";
import { CalendarPickerField } from "./components/CalendarPickerField/CalendarPickerField";
import { RepeatModeToggle } from "./components/RepeatModeToggle/RepeatModeToggle";
import { WeekDayPills } from "./components/WeekDayPills/WeekDayPills";
import { ActivityDateField } from "./components/ActivityDateField/ActivityDateField";
import { TimeRangeField } from "./components/TimeRangeField/TimeRangeField";
import { useAddActivityForm } from "./useAddActivityForm";
import { AddActivityFormSchema } from "./addActivityForm.schema";
import { useCalendar } from "../../useCalendar";

interface Props {
  onClose: () => void;
}

export const AddActivityForm = ({ onClose }: Props) => {
  const {
    initialWeekDays,
    REPEAT_MODES,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    resetField,
  } = useAddActivityForm();

  const { myCalendars = [], postCalendarRule } = useCalendar();

  const watchDayOfWeek = watch("dayOfWeek");
  const watchStartTime = watch("startTime");
  const watchEndTime = watch("endTime");
  const watchSpecificDate = watch("specificDate");

  const [mode, setMode] = useState<"weekly" | "once">("once");
  const [isCalendarModalShown, setIsCalendarModalShown] = useState(false);
  const [calendarSearch, setCalendarSearch] = useState("");
  const [selectedCalendarId, setSelectedCalendarId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if (myCalendars.length === 1) {
      setSelectedCalendarId(myCalendars[0].id);
      setValue("calendar", myCalendars[0].id);
    }
  }, [myCalendars]);

  const selectedCalendar = myCalendars.find(
    (calendar) => calendar.id === selectedCalendarId,
  );

  const filteredCalendars = myCalendars
    .filter((calendar) => {
      if (!calendar.tagName) return false;
      return calendar.tagName
        .toLowerCase()
        .includes(calendarSearch.toLowerCase());
    })
    .map((calendar) => ({ id: calendar.id, name: calendar.tagName ?? "" }));

  useEffect(() => {
    resetField("specificDate");
    resetField("dayOfWeek");
  }, [mode]);

  const handleSelectMode = (mode: "weekly" | "once") => {
    setMode(mode);
    setValue("mode", mode);
  };

  const handleSelectCalendar = (c: string) => {
    setSelectedCalendarId(c);
    setIsCalendarModalShown(false);
    setValue("calendar", c, { shouldValidate: true });
  };

  const handleToggleWeekDays = (value: number) => {
    setValue(
      "dayOfWeek",
      watchDayOfWeek.includes(value)
        ? watchDayOfWeek.filter((day) => day !== value)
        : [...watchDayOfWeek, value],
      {
        shouldValidate: true,
      },
    );
  };

  const handleCreateRules = async (data: AddActivityFormSchema) => {
    if (data.mode === "once")
      return await postCalendarRule({
        calendarId: data.calendar,
        request: {
          dayOfWeek: null,
          specificDate: data.specificDate,
          startTime: data.startTime,
          endTime: data.endTime,
        },
      });
    if (data.mode === "weekly") {
      const pendingRules = data.dayOfWeek.map((day) =>
        postCalendarRule({
          calendarId: data.calendar,
          request: {
            dayOfWeek: day,
            specificDate: null,
            startTime: data.startTime,
            endTime: data.endTime,
          },
        }),
      );

      await Promise.all(pendingRules);
    }
  };

  const handleSendForm = async (data: AddActivityFormSchema) => {
    try {
      await handleCreateRules(data);
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.overlay} onClick={() => onClose()}>
      <div className={styles.formCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Add availability</h2>
          <button className={styles.closeButton} onClick={() => onClose()}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <form
          className={styles.formFields}
          onSubmit={handleSubmit(handleSendForm)}
        >
          <div className={styles.body}>
            <RepeatModeToggle
              options={REPEAT_MODES}
              activeValue={mode}
              onSelect={(mode) => handleSelectMode(mode)}
            />

            <CalendarPickerField
              errors={errors}
              label="Calendar"
              placeholder="No calendar selected"
              selectedName={selectedCalendar?.tagName ?? null}
              onSelect={() => {
                setCalendarSearch("");
                setIsCalendarModalShown(true);
              }}
            />

            {mode === "weekly" ? (
              <WeekDayPills
                errors={errors}
                label="Day of week"
                days={initialWeekDays}
                activeValues={watchDayOfWeek}
                onToggle={(value) => handleToggleWeekDays(value)}
              />
            ) : (
              <ActivityDateField
                errors={errors}
                label="Date"
                value={watchSpecificDate}
                onChange={(date) =>
                  setValue("specificDate", date, { shouldValidate: true })
                }
              />
            )}

            <TimeRangeField
              label="Time range"
              errors={errors}
              startTime={watchStartTime}
              endTime={watchEndTime}
              onStartTimeChange={(value) =>
                setValue("startTime", value, { shouldValidate: true })
              }
              onEndTimeChange={(value) =>
                setValue("endTime", value, { shouldValidate: true })
              }
            />
          </div>

          <button type="submit" className={styles.saveButton}>
            Save
          </button>
        </form>
      </div>

      {isCalendarModalShown && (
        <ActivitySelectModal
          title="Choose calendar"
          items={filteredCalendars}
          selectedId={selectedCalendarId}
          searchValue={calendarSearch}
          onSearchChange={setCalendarSearch}
          resultsLabel="Your calendars"
          onSelect={(c) => handleSelectCalendar(c.id)}
          onClose={() => setIsCalendarModalShown(false)}
        />
      )}
    </div>
  );
};
