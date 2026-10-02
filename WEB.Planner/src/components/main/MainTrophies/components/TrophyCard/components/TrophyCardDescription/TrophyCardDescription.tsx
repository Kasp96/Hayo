import { Dispatch, SetStateAction } from "react";
import { InitialValuesProps } from "../../useTrophyCardLogic";
import styles from "./TrophyCardDescription.module.css";

interface Props {
  edit: boolean;
  initialValues: InitialValuesProps;
  setInitialValues: Dispatch<SetStateAction<InitialValuesProps>>;
}

export const TrophyCardDescription = ({
  edit,
  initialValues,
  setInitialValues,
}: Props) => {
  return (
    <div className={styles.description}>
      {edit ? (
        <input
          onChange={(e) =>
            setInitialValues({
              ...initialValues,
              description: e.target.value,
            })
          }
          value={initialValues.description}
          type="text"
          className={styles.descriptionInput}
        />
      ) : (
        <p>{initialValues.description}</p>
      )}
    </div>
  );
};
