import styles from "./FiltersDistance.module.css";
import sharedStyles from "../../FiltersModal.module.css";
import { useFiltersStore } from "@/store/filters/useFiltersStore";

export const FiltersDistance = () => {
  const distance = useFiltersStore((s) => s.distance);
  const setField = useFiltersStore((s) => s.setField);

  return (
    <div className={sharedStyles.section}>
      <div className={sharedStyles.sliderHeader}>
        <span className={sharedStyles.sectionLabel}>Distance</span>
        <span className={sharedStyles.sliderValue}>{distance} km</span>
      </div>
      <input
        className={styles.slider}
        type="range"
        min={1}
        max={200}
        value={distance}
        style={{
          background: `linear-gradient(to right, var(--clr-purple-500) ${((distance - 1) / 199) * 100}%, var(--clr-gray-200) ${((distance - 1) / 199) * 100}%)`,
        }}
        onChange={(e) => setField("distance", Number(e.target.value))}
      />
    </div>
  );
};
