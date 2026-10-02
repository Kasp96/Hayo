import { OPTIONS } from "@/constants/genders";
import styles from "./FiltersGender.module.css";
import sharedStyles from "../../FiltersModal.module.css";
import { useFiltersStore } from "@/store/filters/useFiltersStore";

interface Props {
  toggleGender: (value: number) => void;
}

export const FiltersGender = ({ toggleGender }: Props) => {
  const genders = useFiltersStore((s) => s.genders);

  return (
    <div className={sharedStyles.section}>
      <span className={sharedStyles.sectionLabel}>Gender</span>
      <div className={styles.genderRow}>
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            value={Number(opt.value)}
            className={`${styles.genderBtn} ${
              genders.includes(opt.value) ? styles.genderBtnActive : ""
            }`}
            onClick={(e) => {
              const buttonValue = Number(e.currentTarget.value);
              if (genders.length === 1 && genders.includes(buttonValue)) {
                return;
              }
              toggleGender(opt.value);
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
};
