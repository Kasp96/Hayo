import styles from "../../PersonalInfoStep.module.css";
import { OPTIONS } from "@/constants/genders";

interface Props {
  handleSelect: (value: number) => void;
  gender: number | null;
}

export const GenderPicker = ({ handleSelect, gender }: Props) => {
  return (
    <div className={styles.genderSection}>
      <p className={styles.genderLabel}>Gender</p>
      <div className={styles.genderCards}>
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => handleSelect(option.value)}
            className={`${styles.genderCard} ${gender === option.value ? styles.genderCardActive : ""}`}
          >
            <span className={styles.genderCardLabel}>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
