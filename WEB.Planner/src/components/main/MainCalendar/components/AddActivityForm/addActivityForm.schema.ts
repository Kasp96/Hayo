import * as z from "zod";

export const addActivityFormSchema = z
  .object({
    calendar: z.string().min(1, "Please select calendar"),
    dayOfWeek: z.array(z.number()),
    specificDate: z.string(),
    startTime: z.string(),
    endTime: z.string(),
    mode: z.enum(["weekly", "once"]),
  })
  .refine((d) => d.startTime < d.endTime, {
    message: "End time must be after start time",
    path: ["endTime"],
  })
  .superRefine((data, ctx) => {
    if (data.mode === "weekly" && data.dayOfWeek.length < 1) {
      ctx.addIssue({
        code: "custom",
        message: "Please select a day",
        path: ["dayOfWeek"],
      });
    }

    if (data.mode === "once" && data.specificDate.length < 1) {
      ctx.addIssue({
        code: "custom",
        message: "Please select date",
        path: ["specificDate"],
      });
    }
  });

export type AddActivityFormSchema = z.infer<typeof addActivityFormSchema>;
