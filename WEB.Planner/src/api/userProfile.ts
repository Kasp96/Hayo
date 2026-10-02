import { BACK_END_URL, endpoints } from "../constants/api";
import { authFetch } from "./authFetch";
import {
  AllProfiles,
  GetUserProfileResponse,
  ProfileOverview,
  SendUserProfileRequest,
} from "@/types";
import { useProfileStore } from "../store/profile/useProfileStore";
import { ApiError } from "./apiError";

export async function getProfileOverview(
  userId: string,
): Promise<ProfileOverview> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.profileOverview(userId)}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Profile Overview error", res.status, errorBody);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function getUserProfile(): Promise<GetUserProfileResponse> {
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.profile}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get User Profile error", res.status, errorBody);
    }
    const data = await res.json();
    return { status: res.status, data };
  } catch (err) {
    throw err;
  }
}

export async function getAllProfiles(searchMode: number): Promise<AllProfiles> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.allProfiles}?searchMode=${searchMode}`,
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get All Profiles error", res.status, errorBody);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function sendUserProfile({
  birthDate,
  firstName,
  file,
  gender,
  cityId,
  latitude,
  longitude,
}: SendUserProfileRequest): Promise<void> {
  const formData = new FormData();
  formData.append("birthDate", birthDate);
  formData.append("firstName", firstName);
  formData.append("gender", String(gender));
  formData.append("cityId", cityId);
  formData.append("latitude", String(latitude));
  formData.append("longitude", String(longitude));

  (file || []).forEach((f) => {
    formData.append("file", f);
  });

  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.profile}`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError(`Send UserProfile error`, res.status, errorBody);
    }
  } catch (err) {
    throw err;
  }
}

export const handleSubmitData = async () => {
  const { birthDate, firstName, file, gender, cityId, latitude, longitude } =
    useProfileStore.getState();
  try {
    await sendUserProfile({
      birthDate,
      firstName,
      file: (file ?? []).filter((f): f is File => f !== null),
      gender: gender ?? 0,
      cityId,
      latitude: latitude ?? 0,
      longitude: longitude ?? 0,
    });
  } catch (err) {
    throw err;
  }
};
