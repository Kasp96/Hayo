import * as z from "zod";

export const addNewTrophySchema = z.object({
  title: z.string().min(1, "Title cannot be empty"),

  category: z.string().min(1, "Please select a category"),

  description: z.string().min(1, "Description cannot be empty"),

  date: z
    .string()
    .min(1, "Please select a date")
    .refine(
      (value) => {
        const selectedDate = new Date(value);
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        return selectedDate <= today;
      },
      { message: "Date cannot be in the future" },
    ),
});

export type TrophySchema = z.infer<typeof addNewTrophySchema>;
