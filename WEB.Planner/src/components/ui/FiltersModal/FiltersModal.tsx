import { Dispatch, SetStateAction } from "react";
import styles from "./FiltersModal.module.css";
import { FiltersSelectModal } from "./components/FiltersSelectModal/FiltersSelectModal";
import { FiltersHeader } from "./components/FiltersHeader/FiltersHeader";
import { FiltersAge } from "./components/FiltersAge/FiltersAge";
import { FiltersDistance } from "./components/FiltersDistance/FiltersDistance";
import { FiltersGender } from "./components/FiltersGender/FiltersGender";
import { FiltersActivities } from "./components/FiltersActivities/FiltersActivities";
import { FiltersFooter } from "./components/FiltersFooter/FiltersFooter";
import { useFiltersLogic } from "./useFiltersLogic";

interface Props {
  setAreUserFiltersShown: Dispatch<SetStateAction<boolean>>;
}

export const FiltersModal = ({ setAreUserFiltersShown }: Props) => {
  const {
    isTagModalShown,
    setIsTagModalShown,
    modalRef,
    toggleGender,
    removeTag,
    setField,
  } = useFiltersLogic({ setAreUserFiltersShown });

  return (
    <>
      <FiltersSelectModal
        isTagModalShown={isTagModalShown}
        setIsTagModalShown={setIsTagModalShown}
        setField={setField}
      />

      <div
        ref={modalRef}
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <FiltersHeader setAreUserFiltersShown={setAreUserFiltersShown} />

        <div className={styles.body}>
          <FiltersAge />
          <FiltersDistance />
          <FiltersGender toggleGender={toggleGender} />
          <FiltersActivities
            removeTag={removeTag}
            setIsTagModalShown={setIsTagModalShown}
          />
        </div>

        <FiltersFooter setAreUserFiltersShown={setAreUserFiltersShown} />
      </div>
    </>
  );
};
