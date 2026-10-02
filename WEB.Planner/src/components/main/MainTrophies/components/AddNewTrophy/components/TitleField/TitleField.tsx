import styles from "./TitleField.module.css";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { TrophySchema } from "../../addNewTrophy.schema";

interface Props {
  register: UseFormRegister<TrophySchema>;
  formState: {
    errors: FieldErrors<TrophySchema>;
  };
}

export const TitleField = ({ register, formState: { errors } }: Props) => {
  return (
    <div className={styles.field}>
      <input
        {...register("title")}
        id="title"
        type="text"
        placeholder="Title"
        className={errors.title && styles.inputError}
      />
      {errors.title && (
        <span className={styles.errorText}>
          {errors.title.message}
        </span>
      )}
    </div>
  );
};
