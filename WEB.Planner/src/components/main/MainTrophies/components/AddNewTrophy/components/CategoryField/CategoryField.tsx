import { Dispatch, SetStateAction } from "react";
import styles from "./CategoryField.module.css";
import { BaseTag } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";
import { TrophySchema } from "../../addNewTrophy.schema";

interface Props {
  selectedTag: BaseTag | null;
  setSelectedTag: Dispatch<SetStateAction<BaseTag | null>>;
  setIsModalShown: (isModalShown: boolean) => void;
  register: UseFormRegister<TrophySchema>;
  formState: {
    errors: FieldErrors<TrophySchema>;
  };
  setValue: UseFormSetValue<TrophySchema>;
}

export const CategoryField = ({
  selectedTag,
  setSelectedTag,
  setIsModalShown,
  register,
  formState: { errors },
  setValue,
}: Props) => {
  return (
    <div className={styles.field}>
      <input type="hidden" {...register("category")} />
      <div
        className={`${styles.category} ${errors.category && styles.inputError}`}
      >
        {selectedTag ? (
          <div className={styles.categoryWrapper}>
            <button type="button" className={styles.categoryBtn}>
              {selectedTag.name}
            </button>
            <button
              type="button"
              className={styles.deleteCategoryBtn}
              onClick={() => {
                setSelectedTag(null);
                setValue("category", "", { shouldValidate: true });
              }}
            >
              x
            </button>
          </div>
        ) : (
          <span>No category selected</span>
        )}

        <FontAwesomeIcon
          icon={faPencil}
          onClick={() => {
            setIsModalShown(true);
          }}
        />
      </div>

      {errors.category && (
        <span className={styles.errorText}>{errors.category.message}</span>
      )}
    </div>
  );
};
