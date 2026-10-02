import { Dispatch, SetStateAction } from "react";
import styles from "./LevelsModal.module.css";
import { LEVELS, LevelsType } from "@/constants/levels";

interface SelectedTag {
  id: string;
  name: string;
  isLevelRequired: boolean;
}

interface Props {
  selectedTag: SelectedTag | null;
  handleSelectLevel: (level: LevelsType) => void;
  setIsModalShown: Dispatch<SetStateAction<boolean>>;
}

const LEVEL_NUMS = ["1", "2", "3"];

export const LevelsModal = ({
  selectedTag,
  handleSelectLevel,
  setIsModalShown,
}: Props) => {
  return (
    <div className={styles.modal}>
      <div className={styles.header}>
        <h2 className={styles.title}>Choose your level</h2>
        <p className={styles.tagName}>{selectedTag?.name}</p>
      </div>

      <div className={styles.levels}>
        {LEVELS.map((el) => (
          <button
            key={el.id}
            className={styles.levelBtn}
            onClick={() => handleSelectLevel(el)}
          >
            <span className={styles.levelIcon}>{LEVEL_NUMS[el.id]}</span>
            <span className={styles.levelLabel}>{el.label}</span>
          </button>
        ))}
      </div>

      <button
        className={styles.cancelBtn}
        onClick={() => setIsModalShown((prev) => !prev)}
      >
        Cancel
      </button>
    </div>
  );
};
