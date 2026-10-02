import { BACK_END_URL, endpoints } from "../constants/api";
import { authFetch } from "./authFetch";
import { useAuthStore } from "../store/auth/useAuthStore";
import { ApiError } from "./apiError";

export async function logout(): Promise<Response> {
  const token = useAuthStore.getState().token;

  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.logout}`, {
      method: "POST",
      credentials: "include",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("logout error", res.status, errorBody);
    }
    return res;
  } catch (err) {
    throw err;
  }
}
