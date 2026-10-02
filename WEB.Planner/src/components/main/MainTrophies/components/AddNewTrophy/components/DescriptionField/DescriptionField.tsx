import { TrophySchema } from "../../addNewTrophy.schema";
import styles from "./DescriptionField.module.css";
import { FieldErrors, UseFormRegister, UseFormWatch } from "react-hook-form";

interface Props {
  register: UseFormRegister<TrophySchema>;
  formState: {
    errors: FieldErrors<TrophySchema>;
  };
  watch: UseFormWatch<TrophySchema>;
}

export const DescriptionField = ({
  register,
  formState: { errors },
  watch,
}: Props) => {
  const max = 150;

  return (
    <div className={styles.field}>
      <div className={styles.textAreaBox}>
        <textarea
          {...register("description")}
          id="description"
          placeholder="Description"
          className={errors.description && styles.inputError}
          maxLength={150}
        />
        <span className={styles.maxLength}>
          {max - (watch("description")?.length ?? 0)}
        </span>
      </div>
      {errors.description && (
        <span className={styles.errorText}>{errors.description.message}</span>
      )}
    </div>
  );
};
