import { EditProfileState, PatchUserEditProfileRequest } from "@/types";

export const buildPatchPayload = (
  values: EditProfileState,
  overrides?: Partial<PatchUserEditProfileRequest>,
): PatchUserEditProfileRequest => ({
  newPhotos: values.newPhotos.filter((f): f is File => f !== null),
  gender: values.gender ?? undefined,
  trainingFrequency: values.trainingFrequency ?? undefined,
  handedness: values.handedness ?? undefined,
  height: values.height ?? undefined,
  phoneNumber: values.phoneNumber ?? undefined,
  bio: values.bio,
  latitude: values.latitude ?? undefined,
  photoIdsToDelete: values.photoIdsToDelete,
  languageCodes: values.languageCodes,
  longitude: values.longitude ?? undefined,
  mainPhotoId: values.mainPhotoId,
  hideProfile: values.hideProfile,
  maxDistance: values.maxDistance,
  ...overrides,
});
