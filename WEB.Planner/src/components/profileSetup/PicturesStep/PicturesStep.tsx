import { Dispatch, SetStateAction } from "react";
import styles from "./PicturesStep.module.css";
import { usePicturesLogic } from "./usePicturesLogic";
import { PicturesHeader } from "./components/PicturesHeader";
import { PicturesSlot } from "./components/PicturesSlot";

interface Props {
  setIsButtonDisabled: Dispatch<SetStateAction<boolean>>;
}

export const PicturesStep = ({ setIsButtonDisabled }: Props) => {
  const { handleFileChange, mainPhoto } = usePicturesLogic({
    setIsButtonDisabled,
  });

  return (
    <div className={styles.wrapper}>
      <PicturesHeader />
      <PicturesSlot handleFileChange={handleFileChange} mainPhoto={mainPhoto} />
    </div>
  );
};
