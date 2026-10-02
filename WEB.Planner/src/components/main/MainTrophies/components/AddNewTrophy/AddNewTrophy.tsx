import { Dispatch, SetStateAction } from "react";
import styles from "./AddNewTrophy.module.css";
import { BaseTag, PostTrophyRequest, PostTrophyResponse } from "@/types";
import { TrophiesPhotos } from "../TrophiesPhotos/TrophiesPhotos";
import { Button } from "@/components/ui/Button/Button";
import { SelectModal } from "@/components/ui/SelectModal/SelectModal";
import { useAddNewTrophyLogic } from "./useAddNewTrophyLogic";
import { TitleField } from "./components/TitleField/TitleField";
import { CategoryField } from "./components/CategoryField/CategoryField";
import { DateField } from "./components/DateField/DateField";
import { DescriptionField } from "./components/DescriptionField/DescriptionField";
import { VIEWS } from "@/constants/mainSections";

interface Props {
  sendTrophy: (request: PostTrophyRequest) => Promise<PostTrophyResponse>;
  formatDatePL: (date: string) => string;
  setView: (view: keyof typeof VIEWS) => void;
  isModalShown: boolean;
  setIsModalShown: Dispatch<SetStateAction<boolean>>;
  selectedTag: BaseTag | null;
  setSelectedTag: Dispatch<SetStateAction<BaseTag | null>>;
}

export const AddNewTrophy = ({
  sendTrophy,
  formatDatePL,
  setView,
  isModalShown,
  setIsModalShown,
  selectedTag,
  setSelectedTag,
}: Props) => {
  const {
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
  } = useAddNewTrophyLogic({
    sendTrophy,
    setView,
    setSelectedTag,
  });

  return (
    <>
      {isModalShown && (
        <div
          className={styles.modalOverlay}
          onClick={() => setIsModalShown(false)}
        >
          <SelectModal
            selectedTag={selectedTag}
            setIsModalShown={setIsModalShown}
            onSelect={(tag: BaseTag) => {
              setSelectedTag(tag);
              setValue("category", tag.id, {
                shouldValidate: true,
                shouldDirty: true,
              });
              setIsModalShown(false);
            }}
          />
        </div>
      )}

      <div className={styles.section}>
        <h2>Add a Trophy</h2>
        <div className={styles.body}>
          <div>
            <TrophiesPhotos files={files} setFile={setFile} />
            <form onSubmit={handleSubmit(handleSendAndPublish)}>
              <TitleField register={register} formState={formState} />
              <CategoryField
                selectedTag={selectedTag}
                setSelectedTag={setSelectedTag}
                setIsModalShown={setIsModalShown}
                register={register}
                formState={formState}
                setValue={setValue}
              />
              <DescriptionField
                register={register}
                formState={formState}
                watch={watch}
              />

              <DateField
                openDatePicker={openDatePicker}
                register={register}
                formState={formState}
                dateRef={dateRef}
                formatDatePL={formatDatePL}
                watch={watch}
              />
              <Button
                disabled={isSubmitting}
                className={styles.publishBtn}
                fullWidth
                purple
              >
                Publish
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
