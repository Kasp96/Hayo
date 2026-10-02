import { Dispatch, SetStateAction, useState } from "react";
import { EditProfileState } from "@/types";
import styles from "./DropdownMenu.module.css";
import { DropdownType } from "@/constants/profileAttributes";

interface Props {
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
  activeAttributeIndex: number;
  DROPDOWNS: Record<number, DropdownType<EditProfileState>>;
}

export const DropdownMenu = ({
  initialValues,
  setInitialValues,
  activeAttributeIndex,
  DROPDOWNS,
}: Props) => {
  const [isSelectOpen, setIsSelectOpen] = useState<boolean>(false);
  const cfg = DROPDOWNS[activeAttributeIndex];
  const selectedValue = initialValues[cfg.field];

  return (
    <div className={styles.customSelectWrapper}>
      <div
        data-testid='selectTrigger'
        className={styles.selectTrigger}
        onClick={() => setIsSelectOpen((prev) => !prev)}
      >
        <span>
          {cfg.options.find((v) => v.value === selectedValue)?.label ||
            cfg.placeholder}
        </span>
        <span className={styles.arrow}>{isSelectOpen ? "▲" : "▼"}</span>
      </div>

      {isSelectOpen && (
        <ul className={styles.dropdownList}>
          {cfg.options.map((el) => (
            <li
              key={el.value}
              onClick={() => {
                setInitialValues((prev) => ({
                  ...(prev as EditProfileState),
                  [cfg.field]: el.value,
                }));
                setIsSelectOpen(false);
              }}
              className={`${styles.field} ${
                el.value === initialValues[cfg.field] ? styles.selected : ""
              }`}
            >
              {el.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
