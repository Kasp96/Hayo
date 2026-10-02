import { Dispatch, SetStateAction } from "react";
import { EditProfileState } from "@/types";
import styles from "./ProfileLanguages.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons";
import { useLanguagesLogic } from "@/components/ui/LanguagesModal/useLanguagesLogic";
import {
  buildLanguageDictionary,
  codeToFlag,
} from "@/constants/languagesDictionary";

interface Props {
  initialValues: EditProfileState;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  setActiveAttributeIndex: Dispatch<SetStateAction<number | null>>;
}

export const ProfileLanguages = ({
  initialValues,
  setIsModalOpen,
  setActiveAttributeIndex,
}: Props) => {
  const { languages } = useLanguagesLogic();
  const dict = buildLanguageDictionary(languages);

  return (
    <div className={styles.languagesSection}>
      <h3>Languages</h3>
      <div className={styles.languagesBox}>
        {initialValues.languageCodes.length > 0 ? (
          initialValues.languageCodes.map((code) => {
            return (
              <button key={code}>
                {codeToFlag(code)} {dict[code] ?? code}
              </button>
            );
          })
        ) : (
          <p>No languages added</p>
        )}
        <button
          className={styles.editIcon}
          onClick={() => {
            setIsModalOpen(true);
            setActiveAttributeIndex(6);
          }}
        >
          <FontAwesomeIcon icon={faCirclePlus} />
        </button>
      </div>
    </div>
  );
};
