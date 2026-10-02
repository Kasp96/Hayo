import styles from "./TrophyCard.module.css";
import { useTrophyCardLogic } from "./useTrophyCardLogic";
import { TrophyCardHeader } from "./components/TrophyCardHeader/TrophyCardHeader";
import { TrophyCardDate } from "./components/TrophyCardDate/TrophyCardDate";
import { TrophyCardImages } from "./components/TrophyCardImages/TrophyCardImages";
import { TrophyCardDescription } from "./components/TrophyCardDescription/TrophyCardDescription";
import { Trophy, PutTrophyRequest, TrophyItem } from "@/types";

interface Props {
  sport: Trophy;
  trophy: TrophyItem;
  deleteTrophy: (trophyId: string) => Promise<void>;
  editTrophy: (request: PutTrophyRequest) => Promise<void>;
  formatDatePL: (date: string) => string;
}

export const TrophyCard = ({
  sport,
  trophy,
  deleteTrophy,
  editTrophy,
  formatDatePL,
}: Props) => {
  const {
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
  } = useTrophyCardLogic({ trophy, editTrophy });

  return (
    <div className={styles.card}>
      <TrophyCardHeader
        edit={edit}
        setEdit={setEdit}
        trophy={trophy}
        deleteTrophy={deleteTrophy}
        initialValues={initialValues}
        setInitialValues={setInitialValues}
        handleSaveAndSendTrophy={handleSaveAndSendTrophy}
        handleCancel={handleCancel}
      />
      <TrophyCardDate
        edit={edit}
        dateRef={dateRef}
        formatDatePL={formatDatePL}
        openDatePicker={openDatePicker}
        initialValues={initialValues}
        setInitialValues={setInitialValues}
      />
      <button className={styles.primaryTag}>{sport.baseTagName}</button>
      <TrophyCardImages
        inputIdPrefix={trophy.id}
        photoSlots={photoSlots}
        edit={edit}
        initialValues={initialValues}
        setInitialValues={setInitialValues}
        handleRemovePhoto={handleRemovePhoto}
      />
      <TrophyCardDescription
        edit={edit}
        initialValues={initialValues}
        setInitialValues={setInitialValues}
      />
    </div>
  );
};
