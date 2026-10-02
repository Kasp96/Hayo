import { BACK_END_URL, endpoints } from "@/constants/api";
import { authFetch } from "./authFetch";
import {
  GetNotificationsCountResponse,
  GetNotificationsResponse,
} from "@/types/notifications.types";
import { ApiError } from "./apiError";

export async function getNotifications(): Promise<GetNotificationsResponse> {
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.notifications}`);
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Notifications error", res.status, errorBody);
    }
    const data: GetNotificationsResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function getNotificationCount(): Promise<GetNotificationsCountResponse> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.notifications}/unread-count`,
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError(
        "Get Notifications count error",
        res.status,
        errorBody,
      );
    }
    const data: GetNotificationsCountResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function readAllNotifications(): Promise<void> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.notifications}/mark-all-read`,
      {
        method: "POST",
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Read All Notifications error", res.status, errorBody);
    }
  } catch (err) {
    throw err;
  }
}
export async function readSingleNotification(id: string): Promise<void> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.notifications}/${id}/mark-read`,
      {
        method: "POST",
        body: id,
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError(
        "Post Single Notifications error",
        res.status,
        errorBody,
      );
    }
  } catch (err) {
    throw err;
  }
}
