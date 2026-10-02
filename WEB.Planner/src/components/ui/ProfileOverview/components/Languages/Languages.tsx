import {
  buildLanguageDictionary,
  codeToFlag,
} from "@/constants/languagesDictionary";
import styles from "../../ProfileOverview.module.css";
import languageStyles from "./Languages.module.css";
import { ProfileOverview } from "@/types";
import { useLanguagesLogic } from "@/components/ui/LanguagesModal/useLanguagesLogic";

interface Props {
  user: ProfileOverview;
}

export const Languages = ({ user }: Props) => {
  const { languages } = useLanguagesLogic();
  const dict = buildLanguageDictionary(languages);

  return (
    <>
      <section className={styles.card}>
        <p className={styles.sectionLabel}>Languages</p>
        <div className={languageStyles.chips}>
          {user.languages.map((lang) => (
            <span key={lang} className={languageStyles.chip}>
              {codeToFlag(lang)} {dict[lang] ?? lang}
            </span>
          ))}
        </div>
      </section>
    </>
  );
};
