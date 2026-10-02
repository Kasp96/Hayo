import * as z from "zod";
import { timeToMinutes } from "../timeToMinutes";

export const calendarSetupFormSchema = z
  .object({
    activity: z.string().min(1, "Please select an activity"),
    sessionLength: z.number().min(1, "Please select session length"),
    minimumNotice: z.number().min(1, "Please select minimum notice"),

    weekDays: z
      .array(
        z
          .object({
            id: z.number(),
            label: z.string(),
            isActive: z.boolean(),
            startTime: z.string(),
            endTime: z.string(),
          })
          .refine((d) => !d.isActive || d.startTime < d.endTime, {
            message: "End time must be after start time",
            path: ["endTime"],
          }),
      )
      .refine(
        (days) => days.some((d) => d.isActive),
        "Select at least one day",
      ),
  })
  .superRefine((data, ctx) => {
    data.weekDays.map((d, index) => {
      if (
        d.isActive &&
        timeToMinutes(d.endTime) - timeToMinutes(d.startTime) <
          data.sessionLength
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Too short for the session",
          path: ["weekDays", index, "endTime"],
        });
      }
    });
  });

export type CalendarSetupFormSchema = z.infer<typeof calendarSetupFormSchema>;
