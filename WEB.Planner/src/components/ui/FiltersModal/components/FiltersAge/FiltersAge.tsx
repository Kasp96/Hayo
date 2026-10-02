import sharedStyles from "../../FiltersModal.module.css";
import styles from "./FiltersAge.module.css";
import { useFiltersStore } from "@/store/filters/useFiltersStore";

export const FiltersAge = () => {
  const minAge = useFiltersStore((s) => s.minAge);
  const maxAge = useFiltersStore((s) => s.maxAge);
  const setField = useFiltersStore((s) => s.setField);

  return (
    <div className={sharedStyles.section}>
      <div className={sharedStyles.sliderHeader}>
        <span className={sharedStyles.sectionLabel}>Age</span>
        <span className={sharedStyles.sliderValue}>
          {minAge} – {maxAge} y
        </span>
      </div>
      <div className={styles.rangeTrack}>
        <div
          data-testid="rangeFill"
          className={styles.rangeFill}
          style={{
            left: `${((minAge - 15) / 82) * 100}%`,
            right: `${((100 - maxAge) / 82) * 100}%`,
          }}
        />
        <input
          className={styles.rangeInput}
          type="range"
          min={15}
          max={100}
          value={minAge}
          onChange={(e) => {
            const value = Number(e.target.value);
            setField("minAge", Math.min(value, maxAge - 1));
          }}
        />
        <input
          className={`${styles.rangeInput} ${styles.maxRangeInput}`}
          type="range"
          min={15}
          max={100}
          value={maxAge}
          onChange={(e) => {
            const value = Number(e.target.value);
            setField("maxAge", Math.max(value, minAge + 1));
          }}
        />
      </div>
    </div>
  );
};
