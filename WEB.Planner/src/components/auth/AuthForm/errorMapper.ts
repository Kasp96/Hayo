interface Props {
  email: string;
  password: string;
  confirmPassword: string;
  mode: "register" | "login";
}

export const mapAuthError = (
  err: unknown,
  { password, confirmPassword, mode }: Props,
) => {
  const message =
    err instanceof Error
      ? err.message
      : ((err as { message?: string })?.message ?? "");

  if (message === "The user with the specified email was not found") {
    return { message: message, fields: ["email", "password"] };
  }
  if (message === "'Email' must not be empty.") {
    return {
      message: message,
      fields: ["email"],
    };
  }
  if (message === "'Password' must not be empty.") {
    return { message: message, fields: ["password", "confirmPassword"] };
  }
  if (mode === "register" && password.length < 8) {
    return {
      message: "Password must be at least 8 characters long",
      fields: ["password", "confirmPassword"],
    };
  }
  if (mode === "register" && password !== confirmPassword) {
    return {
      message: "Passwords do not match",
      fields: ["password", "confirmPassword"],
    };
  }
  if (message === "The provided email is not unique") {
    return {
      message: message,
      fields: ["email", "password", "confirmPassword"],
    };
  }

  return { message: "", fields: [] };
};
