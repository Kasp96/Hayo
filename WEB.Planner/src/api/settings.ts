import { PatchUserEditProfileRequest } from "@/types";
import { BACK_END_URL, endpoints } from "../constants/api";
import { authFetch } from "./authFetch";
import { ApiError } from "./apiError";

export async function patchUserEditProfile(
  request: PatchUserEditProfileRequest,
): Promise<void> {
  const {
    newPhotos,
    gender,
    trainingFrequency,
    handedness,
    height,
    phoneNumber,
    bio,
    latitude,
    photoIdsToDelete,
    languageCodes,
    longitude,
    mainPhotoId,
    hideProfile,
    maxDistance,
  } = request;

  const appendIfDefined = (
    formData: FormData,
    key: string,
    value: string | number | Blob | null | undefined,
  ) => {
    if (value !== null && value !== undefined) {
      formData.append(key, typeof value === "number" ? String(value) : value);
    }
  };

  const formData = new FormData();

  appendIfDefined(formData, "gender", gender);
  appendIfDefined(formData, "trainingFrequency", trainingFrequency);
  appendIfDefined(formData, "handedness", handedness);
  appendIfDefined(formData, "height", height);
  appendIfDefined(formData, "phoneNumber", phoneNumber);
  appendIfDefined(formData, "bio", bio);
  appendIfDefined(formData, "latitude", latitude);
  appendIfDefined(formData, "longitude", longitude);
  appendIfDefined(formData, "mainPhotoId", mainPhotoId);
  appendIfDefined(formData, "hideProfile", String(hideProfile));
  appendIfDefined(formData, "maxDistance", String(maxDistance));

  if (languageCodes !== null && languageCodes !== undefined) {
    if (languageCodes.length === 0) {
      formData.append("languageCodes", "");
    } else {
      languageCodes.forEach((code) => {
        formData.append("languageCodes", code);
      });
    }
  }
  (newPhotos || []).filter(Boolean).forEach((photo) => {
    formData.append("newPhotos", photo);
  });
  (photoIdsToDelete || []).forEach((id) => {
    formData.append("photoIdsToDelete", id);
  });

  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.profile}`, {
      method: "PATCH",
      body: formData,
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Patch UserEditProfile error", res.status, errorBody);
    }
  } catch (err) {
    throw err;
  }
}
