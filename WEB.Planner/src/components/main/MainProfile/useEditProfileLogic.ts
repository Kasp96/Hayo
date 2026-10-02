import { useEffect, useState } from "react";
import { patchUserEditProfile } from "@/api/settings";
import {
  EditProfileState,
  PatchUserEditProfileRequest,
  UserProfile,
} from "@/types";
import { buildPatchPayload } from "@/utils/buildPatchPayload";
import { handleApiError } from "@/utils/apiErrorHandler";
import { userProfileQuery } from "@/queries/userProfileQueries";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useEditProfileLogic = () => {
  const [initialValues, setInitialValues] = useState<EditProfileState | null>(
    null,
  );
  const queryClient = useQueryClient();

  const {
    data: profileValues,
    isPending,
    error,
  } = useQuery({ ...userProfileQuery() });

  const mapProfileToEditState = (profile: UserProfile): EditProfileState => {
    const sortedPhotos = [...(profile.photos || [])].sort((a, b) => {
      const aOrder = a.order ?? Number.MAX_SAFE_INTEGER;
      const bOrder = b.order ?? Number.MAX_SAFE_INTEGER;
      return aOrder - bOrder;
    });

    const location = profile.location || {};

    return {
      ...profile,
      latitude: location.latitude ?? null,
      longitude: location.longitude ?? null,
      cityName: profile.city ?? "",
      mainPhotoId: sortedPhotos.find((p) => p.isMain)?.id ?? "",
      photos: sortedPhotos.map((photo) => ({
        id: photo.id,
        url: photo.presignedUrl,
        isMain: photo.isMain,
        order: photo.order,
      })),
      newPhotos: [],
      photoIdsToDelete: [],
    };
  };

  useEffect(() => {
    if (profileValues?.data) {
      setInitialValues(mapProfileToEditState(profileValues.data));
    }
  }, [profileValues]);

  useEffect(() => {
    if (error) {
      handleApiError(error);
    }
  }, [error]);

  const patchMutation = useMutation({
    mutationFn: (request: PatchUserEditProfileRequest) =>
      patchUserEditProfile(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: handleApiError,
  });

  const handleRemovePhoto = (index: number) => {
    setInitialValues((prev) => {
      if (!prev) return prev;
      const photoToRemove = prev.photos[index];
      const updatedPhotos = [...prev.photos];
      updatedPhotos[index] = { id: null, url: null };

      const updatedNewPhotos = [...prev.newPhotos];
      if (updatedNewPhotos[index]) updatedNewPhotos[index] = null;

      const newState = {
        ...prev,
        photos: updatedPhotos,
        newPhotos: updatedNewPhotos,
        photoIdsToDelete: photoToRemove?.id
          ? [...prev.photoIdsToDelete, photoToRemove.id]
          : prev.photoIdsToDelete,
      };

      patchMutation.mutate(buildPatchPayload(newState));
      return newState;
    });
  };

  const handleAddOrReplacePhoto = (
    index: number,
    file: File,
    MAX_PHOTOS: number,
  ) => {
    if (!file) return;

    setInitialValues((prev) => {
      if (!prev) return prev;

      const photoToReplace = prev.photos[index];
      const updatedPhotos = [...prev.photos];
      updatedPhotos[index] = { id: null, url: URL.createObjectURL(file) };

      const updatedNewPhotos = [...prev.newPhotos];
      updatedNewPhotos[index] = file;

      const newState = {
        ...prev,
        photos: updatedPhotos.slice(0, MAX_PHOTOS),
        newPhotos: updatedNewPhotos.slice(0, MAX_PHOTOS),
        photoIdsToDelete:
          photoToReplace?.id &&
          !prev.photoIdsToDelete.includes(photoToReplace.id)
            ? [...prev.photoIdsToDelete, photoToReplace.id]
            : prev.photoIdsToDelete,
      };

      patchMutation.mutate(buildPatchPayload(newState));
      return newState;
    });
  };

  return {
    initialValues,
    setInitialValues,
    isPending,
    handleSaveProfile: patchMutation.mutateAsync,
    handleRemovePhoto,
    handleAddOrReplacePhoto,
  };
};
