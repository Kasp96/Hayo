import { useState, useRef, useEffect, Dispatch, SetStateAction } from "react";
import { BaseTag, PostTrophyRequest, PostTrophyResponse } from "@/types";
import { VIEWS } from "@/constants/mainSections";
import { useTrophiesPhotosStore } from "@/store/trophies/useTrophiesPhotosStore";
import { handleApiError } from "@/utils/apiErrorHandler";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addNewTrophySchema, TrophySchema } from "./addNewTrophy.schema";

interface Props {
  setSelectedTag: Dispatch<SetStateAction<BaseTag | null>>;
  setView: (view: keyof typeof VIEWS) => void;
  sendTrophy: (request: PostTrophyRequest) => Promise<PostTrophyResponse>;
}

export const useAddNewTrophyLogic = ({
  setSelectedTag,
  sendTrophy,
  setView,
}: Props) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { files, setFile, clearFiles } = useTrophiesPhotosStore();
  const dateRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef<boolean>(false);
  const { register, handleSubmit, formState, setValue, watch } =
    useForm<TrophySchema>({
      resolver: zodResolver(addNewTrophySchema),
    });

  useEffect(() => {
    clearFiles();
    setSelectedTag(null);

    return () => {
      clearFiles();
    };
  }, [clearFiles, setSelectedTag]);

  const openDatePicker = () => {
    if (dateRef.current?.showPicker) {
      dateRef.current.showPicker();
    }
  };

  const handleSendAndPublish = async (data: TrophySchema) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      await sendTrophy({
        title: data.title,
        description: data.description,
        baseTagId: data.category,
        achievementDate: data.date,
        photos: files.filter((f): f is File => f !== null),
      });
      setView(VIEWS.MAIN);
    } catch (err) {
      handleApiError(err);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return {
    files,
    dateRef,
    register,
    setFile,
    openDatePicker,
    handleSendAndPublish,
    isSubmitting,
    handleSubmit,
    formState,
    watch,
    setValue,
  };
};
