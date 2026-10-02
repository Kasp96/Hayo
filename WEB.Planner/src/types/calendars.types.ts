import { Dayjs } from "dayjs";

export interface Day {
  id: number;
  label: string;
  date: Dayjs;
}

export interface Rules {
  id: string;
  dayOfWeek: number;
  specificDate: string | null;
  startTime: string;
  endTime: string;
  isActive: boolean;
}

export interface Bookings {
  id: string;
  bookedByUserId: string;
  bookedByName: string | null;
  scheduledDate: string;
  startTime: string;
  status: number;
  note: string | null;
  rejectionReason: string | null;
  requestedAt: string;
  respondedAt: string | null;
  cancelledAt: string | null;
}

export interface MyCalendar {
  id: string;
  userTagId: string;
  tagName: string | null;
  sessionDurationMinutes: number;
  minHoursBeforeBooking: number | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  rules: Rules[] | null;
  bookings: Bookings[] | null;
}

export interface RuleBookingResponse {
  id: string;
  bookedByUserId: string;
  bookedByName: string | null;
  scheduledDate: string;
  startTime: string;
  status: number;
  note: string | null;
  requestedAt: string;
}

export interface CalendarsRules {
  dayOfWeek: number;
  specificDate: string | null;
  startTime: string;
  endTime: string;
}

export interface AvailableSlots {
  date: string;
  startTime: string;
  endTime: string;
}

export interface Calendars {
  id: string;
  userTagId: string;
  tagName: string | null;
  sessionDurationMinutes: number;
  rules: CalendarsRules[] | null;
  availableSlots: AvailableSlots[] | null;
}

export interface PostCalendarRequest {
  userTagId: string;
  sessionDurationMinutes: number;
  minHoursBeforeBooking: number | null;
}
export interface PostCalendarResponse {
  id: string;
  userId: string;
  userTagId: string;
  sessionDurationMinutes: number;
  minHoursBeforeBooking: number | null;
  isActive: boolean;
  createdAt: string;
}

export interface PatchCalendarsToggleResponse {
  id: string;
  isActive: boolean;
  updatedAt: string;
}

export interface PutCalendarRequest {
  sessionDurationMinutes: number | null;
  minHoursBeforeBooking: number | null;
}

export interface PutCalendarResponse {
  id: string;
  userId: string;
  userTagId: string;
  sessionDurationMinutes: number;
  minHoursBeforeBooking: number | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PostCalendarRuleRequest {
  dayOfWeek: number | null;
  specificDate: string | null;
  startTime: string;
  endTime: string;
}

export interface PutCalendarRuleRequest {
  dayOfWeek: number | null;
  specificDate: string | null;
  startTime: string;
  endTime: string;
}

export interface PostCalendarRuleResponse {
  id: string;
  calendarId: string;
  dayOfWeek: number;
  specificDate: string | null;
  startTime: string;
  endTime: string;
  isActive: boolean;
  createdAt: string;
}

export interface PutCalendarRuleResponse {
  id: string;
  calendarId: string;
  dayOfWeek: number;
  specificDate: string | null;
  startTime: string;
  endTime: string;
  isActive: boolean;
  createdAt: string;
}
