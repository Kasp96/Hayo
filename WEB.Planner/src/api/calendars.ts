import { BACK_END_URL, endpoints } from "@/constants/api";
import { authFetch } from "./authFetch";
import { ApiError } from "./apiError";
import {
  Calendars,
  MyCalendar,
  PatchCalendarsToggleResponse,
  PostCalendarRequest,
  PostCalendarResponse,
  PostCalendarRuleRequest,
  PostCalendarRuleResponse,
  PutCalendarRequest,
  PutCalendarResponse,
  PutCalendarRuleRequest,
  PutCalendarRuleResponse,
  RuleBookingResponse,
} from "@/types/calendars.types";

export async function getMyCalendars(): Promise<MyCalendar[]> {
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.myCalendars}`);

    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Calendars error,", res.status, errorBody);
    }

    const data: MyCalendar[] = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function getCalendars(userId: string) {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.userCalendars(userId)}`,
    );

    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get user Calendars error,", res.status, errorBody);
    }
    const data: Calendars[] = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function getRuleBooking(calendarId: string, ruleId: string) {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.ruleBooking(calendarId, ruleId)}`,
    );

    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Rule Booking error,", res.status, errorBody);
    }
    const data: RuleBookingResponse[] = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function postCalendars(
  request: PostCalendarRequest,
): Promise<PostCalendarResponse> {
  const { userTagId, sessionDurationMinutes, minHoursBeforeBooking } = request;

  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.calendars}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userTagId,
        sessionDurationMinutes,
        minHoursBeforeBooking,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Post Calendars error,", res.status, errorBody);
    }
    const data: PostCalendarResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function postCalendarsRules(
  calendarId: string,
  request: PostCalendarRuleRequest,
): Promise<PostCalendarRuleResponse> {
  const { dayOfWeek, specificDate, startTime, endTime } = request;
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.postCalendarsRule(calendarId)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dayOfWeek,
          specificDate,
          startTime,
          endTime,
        }),
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Post Calendars Rule error:", res.status, errorBody);
    }
    const data: PostCalendarRuleResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function putCalendarsRules(
  calendarId: string,
  ruleId: string,
  request: PutCalendarRuleRequest,
): Promise<PutCalendarRuleResponse> {
  const { dayOfWeek, specificDate, startTime, endTime } = request;
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.putCalendarsRule(calendarId, ruleId)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dayOfWeek,
          specificDate,
          startTime,
          endTime,
        }),
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Put Calendars Rule error:", res.status, errorBody);
    }
    const data: PutCalendarRuleResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function putCalendars(
  calendarId: string,
  request: PutCalendarRequest,
): Promise<PutCalendarResponse> {
  const { sessionDurationMinutes, minHoursBeforeBooking } = request;

  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.putCalendars(calendarId)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionDurationMinutes,
          minHoursBeforeBooking,
        }),
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Put Calendars error:", res.status, errorBody);
    }
    const data: PutCalendarResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function patchCalendars(calendarId: string) {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.patchCalendars(calendarId)}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Patch Calendars error:", res.status, errorBody);
    }
    const data: PatchCalendarsToggleResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function deleteCalendarsRule(calendarId: string, ruleId: string) {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.deleteCalendars(calendarId, ruleId)}`,
      {
        method: "DELETE",
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Delete Calendars error:", res.status, errorBody);
    }
  } catch (err) {
    throw err;
  }
}
