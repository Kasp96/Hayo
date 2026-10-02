import { RefreshTokenResponse } from "@/types";
import { BACK_END_URL, endpoints } from "../constants/api";
import { ApiError } from "./apiError";

export async function refreshToken(
  userId: string | null,
): Promise<RefreshTokenResponse> {
  try {
    const res = await fetch(`${BACK_END_URL}/${endpoints.refresh}`, {
      method: "POST",
      credentials: "include",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId: userId }),
    });
    if (!res.ok) {
      throw new ApiError("refresh token error", res.status);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}
