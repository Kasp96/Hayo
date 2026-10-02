import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useProfileStore } from "@/store/profile/useProfileStore";

interface Props {
  setIsButtonDisabled: Dispatch<SetStateAction<boolean>>;
}

export const usePicturesLogic = ({ setIsButtonDisabled }: Props) => {
  const [previewUrls, setPreviewUrls] = useState<(string | null)[]>([]);
  const file = useProfileStore((state) => state.file);
  const setFile = useProfileStore((state) => state.setFile);

  useEffect(() => {
    setIsButtonDisabled(false);
    if (!file[0]) setIsButtonDisabled(true);
  }, [file, setIsButtonDisabled]);

  useEffect(() => {
    const urls = file.map((file) => (file ? URL.createObjectURL(file) : null));
    setPreviewUrls(urls);

    return () => {
      urls.forEach((u) => u && URL.revokeObjectURL(u));
    };
  }, [file]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "image/png" && file.type !== "image/jpeg") {
      alert("Please select a PNG or JPEG image file.");
      return;
    }

    setFile(index, file);
  };

  const mainPhoto = previewUrls[0] ?? null;

  return {
    handleFileChange,
    mainPhoto
  };
};
