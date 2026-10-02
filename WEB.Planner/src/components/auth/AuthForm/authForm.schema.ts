import * as z from "zod";

const baseSchema = z.object({
  email: z
    .string()
    .min(1, "Email must not be empty")
    .email("Please enter a valid email address"),

  password: z.string().min(8, "Password must be at least 8 characters long"),

  confirmPassword: z.string().optional(),
});

export const loginSchema = baseSchema;

export const registerSchema = baseSchema.superRefine((data, ctx) => {
  if (!data.confirmPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Please confirm your password",
      path: ["confirmPassword"],
    });
  } else if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Passwords do not match",
      path: ["confirmPassword"],
    });
  }
});

export type AuthSchema = z.infer<typeof baseSchema>;
