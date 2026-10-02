import {
  PostTrophyRequest,
  PostTrophyResponse,
  PutTrophyRequest,
  Trophy,
} from "@/types";
import { BACK_END_URL, endpoints } from "../constants/api";
import { authFetch } from "./authFetch";
import { ApiError } from "./apiError";

export async function getTrophies(): Promise<Trophy[]> {
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.trophies}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Trophies error", res.status, errorBody);
    }
    const data: Trophy[] = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}
export async function postTrophies(
  request: PostTrophyRequest,
): Promise<PostTrophyResponse> {
  const { title, description, baseTagId, achievementDate, photos } = request;

  const formData = new FormData();
  formData.append("title", title);
  formData.append("description", description);
  formData.append("baseTagId", baseTagId);
  formData.append("achievementDate", achievementDate);

  (photos || []).forEach((photo) => {
    formData.append("photos", photo);
  });

  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.trophies}`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Post Trophies error", res.status, errorBody);
    }
    const data: PostTrophyResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function deleteTrophies(trophyId: string): Promise<void> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.trophies}/${trophyId}`,
      {
        method: "DELETE",
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Delete Trophies error", res.status, errorBody);
    }
  } catch (err) {
    throw err;
  }
}

export async function putTrophies(
  request: PutTrophyRequest,
): Promise<void> {
  const {
    trophyId,
    title,
    description,
    achievementDate,
    newPhotos,
    photoIdsToRemove,
  } = request;

  const formData = new FormData();
  formData.append("title", title);
  formData.append("description", description);
  formData.append("achievementDate", achievementDate);

  (newPhotos || []).forEach((photo) => {
    formData.append("newPhotos", photo);
  });
  (photoIdsToRemove || []).forEach((id) => {
    formData.append("photoIdsToRemove", id);
  });
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.trophies}/${trophyId}`,
      {
        method: "PUT",
        body: formData,
      },
    );

    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Put Trophies error", res.status, errorBody);
    }
  } catch (err) {
    throw err;
  }
}
