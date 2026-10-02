import { Dispatch, SetStateAction } from "react";
import styles from "../MainProfile.module.css";
import { VIEWS } from "@/constants/mainSections";

interface Props {
  setIsEditTagsShown: Dispatch<SetStateAction<boolean>>;
  setView: Dispatch<SetStateAction<string>>;
}

export const ProfileButtons = ({ setIsEditTagsShown, setView }: Props) => {
  const handleOpenTags = () => {
    setView(VIEWS.EDIT_TAGS);
    setIsEditTagsShown(true);
  };
  return (
    <div className={styles.body}>
      <button onClick={handleOpenTags} className={styles.manageTagsBtn}>
        Manage tags
      </button>

      <button
        onClick={() => setView(VIEWS.EDIT_USER)}
        className={styles.editProfileBtn}
      >
        Edit profile
      </button>
    </div>
  );
};
