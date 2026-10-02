import { Dispatch, SetStateAction } from "react";
import styles from "./FiltersFooter.module.css";
import { useFiltersStore } from "@/store/filters/useFiltersStore";

interface Props {
  setAreUserFiltersShown: Dispatch<SetStateAction<boolean>>;
}

export const FiltersFooter = ({ setAreUserFiltersShown }: Props) => {
  const reset = useFiltersStore((s) => s.reset);

  return (
    <div className={styles.footer}>
      <button className={styles.resetBtn} onClick={reset}>
        Reset
      </button>
      <button
        className={styles.applyBtn}
        onClick={() => setAreUserFiltersShown(false)}
      >
        Apply
      </button>
    </div>
  );
};
