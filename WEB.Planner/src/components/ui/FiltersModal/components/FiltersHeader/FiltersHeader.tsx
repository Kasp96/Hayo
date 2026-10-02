import { Dispatch, SetStateAction } from "react";
import styles from "./FiltersHeader.module.css";

interface Props {
  setAreUserFiltersShown: Dispatch<SetStateAction<boolean>>;
}

export const FiltersHeader = ({ setAreUserFiltersShown }: Props) => {
  return (
    <div className={styles.header}>
      <h3 className={styles.title}>Filters</h3>
      <button className={styles.closeBtn} onClick={() => setAreUserFiltersShown(false)}>
        ✕
      </button>
    </div>
  );
};
