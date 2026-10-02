import { Dispatch, SetStateAction } from "react";
import { EditProfileState } from "@/types";
import styles from "./LanguagesModal.module.css";
import { useLanguagesLogic } from "./useLanguagesLogic";
import {
  buildLanguageDictionary,
  codeToFlag,
} from "@/constants/languagesDictionary";

interface Props {
  initialValues: EditProfileState;
  setInitialValues: Dispatch<SetStateAction<EditProfileState | null>>;
}

export const LanguagesModal = ({ initialValues, setInitialValues }: Props) => {
  const { languages, inputValue, setInputValue, filteredSearch } =
    useLanguagesLogic();
  const dict = buildLanguageDictionary(languages);

  const toggle = (code: string) => {
    setInitialValues((prev) => {
      if (!prev) return prev;
      const exists = prev.languageCodes.includes(code);
      return {
        ...prev,
        languageCodes: exists
          ? prev.languageCodes.filter((c) => c !== code)
          : [...prev.languageCodes, code],
      };
    });
    setInputValue("");
  };

  return (
    <div>
      <div className={styles.languagesBox}>
        {initialValues.languageCodes.length > 0 ? (
          initialValues.languageCodes.map((code) => {
            return (
              <button
                onClick={() => {
                  toggle(code);
                }}
                key={code}
              >
                {codeToFlag(code)} {dict[code] ?? code}
              </button>
            );
          })
        ) : (
          <p>No languages added</p>
        )}
      </div>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className={styles.searchInput}
        type="text"
        placeholder="Search language"
      />
      {filteredSearch.length > 0 ? (
        <ul className={styles.list}>
          {filteredSearch.map((language) => {
            const checked = initialValues.languageCodes.includes(language.code);
            return (
              <li
                key={language.code}
                className={`${styles.item}${checked ? ` ${styles.checked}` : ""}`}
                onClick={() => toggle(language.code)}
              >
                <span className={styles.name}>{language.name}</span>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={checked}
                  onChange={() => toggle(language.code)}
                  onClick={(e) => e.stopPropagation()}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={styles.noResults}>No Results</p>
      )}
    </div>
  );
};
