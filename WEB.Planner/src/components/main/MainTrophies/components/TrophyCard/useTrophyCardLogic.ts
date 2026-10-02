import { PhotoSlot, PutTrophyRequest, TrophyItem } from "@/types";
import { handleApiError } from "@/utils/apiErrorHandler";
import { useState, useRef } from "react";

const MAX_PHOTOS = 3;

interface Props {
  trophy: TrophyItem;
  editTrophy: (request: PutTrophyRequest) => Promise<void>;
}

export interface InitialValuesProps {
  title: string;
  date: string;
  photos: PhotoSlot[];
  description: string;
  newPhotos: File[];
  photoIdsToRemove: string[];
}

export const useTrophyCardLogic = ({ trophy, editTrophy }: Props) => {
  const [initialValues, setInitialValues] = useState<InitialValuesProps>({
    title: trophy.title,
    date: trophy.achievementDate.split("T")[0],
    photos: trophy.photos,
    description: trophy.description,
    newPhotos: [],
    photoIdsToRemove: [],
  });
  const [edit, setEdit] = useState(false);
  const dateRef = useRef<HTMLInputElement | null>(null);

  const handleSaveAndSendTrophy = async () => {
    try {
      await editTrophy({
        trophyId: trophy.id,
        title: initialValues.title,
        description: initialValues.description,
        achievementDate: initialValues.date,
        newPhotos: initialValues.newPhotos,
        photoIdsToRemove: initialValues.photoIdsToRemove,
      });
      setEdit(false);
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleCancel = () => {
    setInitialValues({
      title: trophy.title,
      date: trophy.achievementDate.split("T")[0],
      photos: trophy.photos,
      description: trophy.description,
      newPhotos: [],
      photoIdsToRemove: [],
    });
    setEdit(false);
  };

  const handleRemovePhoto = (index: number) => {
    setInitialValues((prev) => {
      const photoToRemove = prev.photos[index];

      return {
        ...prev,
        photos: prev.photos.filter((_, i) => i !== index),
        photoIdsToRemove: photoToRemove.id
          ? [...prev.photoIdsToRemove, photoToRemove.id]
          : prev.photoIdsToRemove,
      };
    });
  };

  const openDatePicker = () => {
    if (dateRef.current) {
      dateRef.current.focus();
      dateRef.current.showPicker();
    }
  };
  const photoSlots = [
    ...initialValues.photos,
    ...Array(Math.max(0, MAX_PHOTOS - initialValues.photos.length)).fill({
      id: null,
      url: null,
    }),
  ];

  return {
    initialValues,
    setInitialValues,
    edit,
    setEdit,
    handleSaveAndSendTrophy,
    handleCancel,
    handleRemovePhoto,
    dateRef,
    openDatePicker,
    photoSlots,
  };
};
