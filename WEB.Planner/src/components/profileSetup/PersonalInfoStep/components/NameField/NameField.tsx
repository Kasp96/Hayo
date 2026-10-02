import { Dispatch, SetStateAction } from "react";
import { ProfileState } from "@/store/profile/useProfileStore";
import styles from "../../PersonalInfoStep.module.css";

interface Props {
  isErrorShown: boolean;
  setIsErrorShown: Dispatch<SetStateAction<boolean>>;
  firstName: string;
  setField: (key: keyof ProfileState, value: unknown) => void;
}

export const NameField = ({
  isErrorShown,
  setIsErrorShown,
  firstName,
  setField,
}: Props) => {
  return (
    <div className={styles.fieldGroup}>
      <div className={styles.fieldCard}>
        <div className={styles.fieldInner}>
          <label className={styles.fieldLabel} htmlFor="firstName">
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="Your name"
            value={firstName}
            className={styles.fieldInput}
            onChange={(e) => {
              setIsErrorShown(false);
              setField("firstName", e.target.value);
            }}
          />
        </div>
      </div>
      {isErrorShown && (
        <p className={styles.fieldError}>
          Name can&apos;t contain numbers or symbols.
        </p>
      )}
    </div>
  );
};
