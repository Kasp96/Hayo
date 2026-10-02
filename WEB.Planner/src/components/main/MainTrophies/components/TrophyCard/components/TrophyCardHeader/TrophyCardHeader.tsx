import { Dispatch, SetStateAction } from "react";
import { TrophyItem } from "@/types";
import { InitialValuesProps } from "../../useTrophyCardLogic";
import styles from "./TrophyCardHeader.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPencil,
  faTrash,
  faCheck,
  faBan,
} from "@fortawesome/free-solid-svg-icons";

interface Props {
  edit: boolean;
  setEdit: Dispatch<SetStateAction<boolean>>;
  trophy: TrophyItem;
  deleteTrophy: (trophyId: string) => Promise<void>;
  initialValues: InitialValuesProps;
  setInitialValues: Dispatch<SetStateAction<InitialValuesProps>>;
  handleSaveAndSendTrophy: () => Promise<void>;
  handleCancel: () => void;
}

export const TrophyCardHeader = ({
  edit,
  setEdit,
  trophy,
  deleteTrophy,
  initialValues,
  setInitialValues,
  handleSaveAndSendTrophy,
  handleCancel,
}: Props) => {
  return (
    <div className={styles.cardHeader}>
      {edit ? (
        <input
          onChange={(e) =>
            setInitialValues({
              ...initialValues,
              title: e.target.value,
            })
          }
          value={initialValues.title}
          type="text"
          className={styles.titleInput}
        />
      ) : (
        <h3 className={styles.title}>{initialValues.title}</h3>
      )}

      <div className={styles.icons}>
        {edit ? (
          <>
            <FontAwesomeIcon onClick={handleSaveAndSendTrophy} icon={faCheck} />
            <FontAwesomeIcon onClick={handleCancel} icon={faBan} />
          </>
        ) : (
          <>
            <FontAwesomeIcon onClick={() => setEdit(true)} icon={faPencil} />
            <FontAwesomeIcon
              onClick={() => deleteTrophy(trophy.id)}
              icon={faTrash}
            />
          </>
        )}
      </div>
    </div>
  );
};
