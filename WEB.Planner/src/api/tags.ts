import { GetBaseTagsResponse, UserTag, UserTagDetailed } from "@/types";
import { BACK_END_URL, endpoints } from "../constants/api";
import { useAuthStore } from "../store/auth/useAuthStore";
import { authFetch } from "./authFetch";
import { ApiError } from "./apiError";

export async function getBaseTags(
  nameQuery: string,
  limit: number,
): Promise<GetBaseTagsResponse> {
  const token = useAuthStore.getState().token;
  const encodedQuery = encodeURIComponent(nameQuery);

  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.baseTags}?nameQuery=${encodedQuery}&limit=${limit}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get BaseTags error", res.status, errorBody);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function getUserTags(): Promise<UserTagDetailed[]> {
  const token = useAuthStore.getState().token;
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.myUserTags}?OnlyActive=true`,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get UserTags error", res.status, errorBody);
    }
    const data = await res.json();
    return Array.isArray(data) ? data : (data.items ?? []);
  } catch (err) {
    throw err;
  }
}

export async function postUserTags(
  baseTagId: string,
  level?: number,
): Promise<UserTag> {
  const token = useAuthStore.getState().token;
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.myUserTags}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(
        level !== undefined ? { baseTagId, level } : { baseTagId },
      ),
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Post UserTags error", res.status, errorBody);
    }

    const data = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}
export async function patchUserTags(
  id: string,
  level: number,
): Promise<UserTag> {
  const token = useAuthStore.getState().token;
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.userTags}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        level: level,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Patch UserTags error", res.status, errorBody);
    }
    let data = null;

    const text = await res.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        console.warn("Response nie jest JSON-em:", text);
      }
    }
    return data;
  } catch (err) {
    throw err;
  }
}

export async function deleteUserTags(id: string): Promise<Response> {
  const token = useAuthStore.getState().token;
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.userTags}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Delete UserTags error", res.status, errorBody);
    }
    return res;
  } catch (err) {
    throw err;
  }
}
