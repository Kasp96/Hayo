import { auth } from "@/api/auth";

interface AuthFunction {
  fn: (
    email: string,
    password: string,
  ) => Promise<{ status: number; data: any }>;
}

export const BACK_END_URL: string = "https://localhost:7178";

export const endpoints = {
  login: "users/login",
  logout: "users/logout",
  refresh: "users/refresh",
  register: "users/register",
  forgot: "users/forgot-password",
  reset: "users/reset-password",
  verify: "users/verify",
  resend: "users/resend-verify",
  localization: "localizations/cities",
  languages: "localizations/languages",
  profile: "users/me/profiles",
  allProfiles: "users/profiles",
  profileOverview: (userId: string) => `users/${userId}/overview`,
  baseTags: "dictionaries/basetags",
  myUserTags: "users/me/tags",
  trophies: "users/me/trophies",
  userTags: "users/tags",
  conversations: "conversations",
  subscriptions: "subscriptions",
  payments: "payments/payu/orders",
  notifications: "notifications",
  contacts: "contacts/invitations",
  myCalendars: "users/me/calendars",
  calendars: "calendars",
  userCalendars: (userId: string) => `users/${userId}/calendars`,
  ruleBooking: (calendarId: string, ruleId: string) =>
    `calendars/${calendarId}/rules/${ruleId}/bookings`,
  postCalendarsRule: (calendarId: string) => `calendars/${calendarId}/rules`,
  putCalendarsRule: (calendarId: string, ruleId: string) =>
    `calendars/${calendarId}/rules/${ruleId}`,
  putCalendars: (calendarId: string) => `calendars/${calendarId}`,
  patchCalendars: (calendarId: string) => `calendars/${calendarId}/toggle`,
  deleteCalendars: (calendarId: string, ruleId: string) =>
    `calendars/${calendarId}/rules/${ruleId}`,
} as const;

export const modes: Record<"login" | "register", AuthFunction> = {
  login: {
    fn: (email: string, password: string) =>
      auth(email, password, endpoints.login),
  },
  register: {
    fn: (email: string, password: string) =>
      auth(email, password, endpoints.register),
  },
} as const;
