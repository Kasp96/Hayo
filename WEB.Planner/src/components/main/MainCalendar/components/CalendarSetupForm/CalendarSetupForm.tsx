import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import styles from "./CalendarSetupForm.module.css";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ActivityField } from "../ActivityField/ActivityField";
import {
  ActivitySelectModal,
  ActivityItem,
} from "../ActivitySelectModal/ActivitySelectModal";
import { tagsQuery } from "@/queries/tagsQueries";
import { useCalendarSetupForm } from "./useCalendarSetupForm";
import { PillSelectField } from "./components/PillSelectField/PillSelectField";
import { AvailabilityField } from "./components/AvailabilityField/AvailabilityField";
import { CalendarSetupFormSchema } from "./calendarSetupForm.schema";
import { useCalendar } from "../../useCalendar";

interface Props {
  onClose: () => void;
}

export const CalendarSetupForm = ({ onClose }: Props) => {
  const [isActivityModalShown, setIsActivityModalShown] = useState(false);
  const [selectedTag, setSelectedTag] = useState<ActivityItem | null>(null);
  const [tagSearch, setTagSearch] = useState("");

  const { postCalendar, postCalendarRule } = useCalendar();

  const {
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
    SESSION_LENGTH_OPTIONS,
    MIN_NOTICE_OPTIONS,
  } = useCalendarSetupForm();

  const { data: userTags, isPending: isTagsPending } = useQuery(tagsQuery());

  const tagItems: ActivityItem[] = (userTags ?? [])
    .filter((tag) => tag.name.toLowerCase().includes(tagSearch.toLowerCase()))
    .map((tag) => ({ id: tag.id, name: tag.name }));

  const watchSessionLength = watch("sessionLength");
  const watchMinimumNotice = watch("minimumNotice");
  const watchWeekDays = watch("weekDays");

  const handleToggleDay = (label: string) => {
    const updated = watchWeekDays.map((day) =>
      day.label === label ? { ...day, isActive: !day.isActive } : day,
    );
    setValue("weekDays", updated, { shouldValidate: true });
  };

  const handleTimeChange = (label: string, value: string, time: string) => {
    const updated = watchWeekDays.map((day) =>
      day.label === label ? { ...day, [time]: value } : day,
    );
    setValue("weekDays", updated, { shouldValidate: true });
  };

  const handleSelectActivity = (item: ActivityItem) => {
    setSelectedTag(item);
    setIsActivityModalShown(false);
    setValue("activity", item.id, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleOpenActivityPicker = () => {
    setTagSearch("");
    setIsActivityModalShown(true);
  };

  const handleClearActivity = () => {
    setSelectedTag(null);
    setValue("activity", "", { shouldValidate: true });
  };

  const handleCreateForm = async (data: CalendarSetupFormSchema) => {
    try {
      const res = await postCalendar({
        userTagId: data.activity,
        sessionDurationMinutes: data.sessionLength,
        minHoursBeforeBooking: data.minimumNotice,
      });

      const pendingRules = data.weekDays
        .filter((day) => day.isActive)
        .map((day) => {
          return postCalendarRule({
            calendarId: res.id,
            request: {
              dayOfWeek: day.id,
              specificDate: null,
              startTime: day.startTime,
              endTime: day.endTime,
            },
          });
        });
      await Promise.all(pendingRules);
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.overlay} onClick={() => onClose()}>
      <form onSubmit={handleSubmit(handleCreateForm)}>
        <div className={styles.formCard} onClick={(e) => e.stopPropagation()}>
          <div className={styles.header}>
            <h2 className={styles.title}>Set up your calendar</h2>
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => {
                onClose();
              }}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          <div className={styles.body}>
            <ActivityField
              label="Activity"
              placeholder="No activity selected"
              errors={errors}
              selectedName={selectedTag?.name ?? null}
              onClick={handleOpenActivityPicker}
              onClear={handleClearActivity}
            />

            <PillSelectField
              name="sessionLength"
              errors={errors}
              activeValue={watchSessionLength}
              label="Session length"
              options={SESSION_LENGTH_OPTIONS}
              onSelect={(value) => {
                setValue("sessionLength", value, { shouldValidate: true });
              }}
            />

            <PillSelectField
              name="minimumNotice"
              errors={errors}
              label="Minimum notice"
              activeValue={watchMinimumNotice}
              options={MIN_NOTICE_OPTIONS}
              onSelect={(value) =>
                setValue("minimumNotice", value, { shouldValidate: true })
              }
            />

            <AvailabilityField
              label="Availability"
              days={watchWeekDays}
              errors={errors}
              onToggleDay={(label) => {
                handleToggleDay(label);
              }}
              onStartTimeChange={(label, value) =>
                handleTimeChange(label, value, "startTime")
              }
              onEndTimeChange={(label, value) =>
                handleTimeChange(label, value, "endTime")
              }
            />
          </div>

          <button type="submit" className={styles.saveButton}>
            Save
          </button>
        </div>
      </form>

      {isActivityModalShown && (
        <ActivitySelectModal
          title="Choose activity"
          items={tagItems}
          selectedId={selectedTag?.id ?? null}
          searchValue={tagSearch}
          onSearchChange={setTagSearch}
          resultsLabel={tagSearch.length > 1 ? "Search Results" : "Suggested"}
          isLoading={isTagsPending}
          onSelect={(item) => handleSelectActivity(item)}
          onClose={() => setIsActivityModalShown(false)}
        />
      )}
    </div>
  );
};
