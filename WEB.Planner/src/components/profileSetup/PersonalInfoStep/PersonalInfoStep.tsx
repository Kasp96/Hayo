import { Dispatch, SetStateAction } from "react";
import styles from "./PersonalInfoStep.module.css";
import { AuthHeading } from "../../auth/AuthHeading/AuthHeading";
import { usePersonalInfoLogic } from "./usePersonalInfoLogic";
import { NameField } from "./components/NameField/NameField";
import { BirthDateField } from "./components/BirthDateField/BirthDateField";
import { GenderPicker } from "./components/GenderPicker/GenderPicker";

interface Props {
  setIsButtonDisabled: Dispatch<SetStateAction<boolean>>;
  isErrorShown: boolean;
  setIsErrorShown: Dispatch<SetStateAction<boolean>>;
  firstName: string;
}

export const PersonalInfoStep = ({
  setIsButtonDisabled,
  isErrorShown,
  setIsErrorShown,
  firstName,
}: Props) => {
  const { userAge, gender, birthDate, handleSelect, setField } =
    usePersonalInfoLogic({ setIsButtonDisabled, firstName });

  return (
    <div className={styles.wrapper}>
      <AuthHeading size="size26">Personal info</AuthHeading>
      <p className={styles.subtitle}>Tell us a bit about yourself</p>
      <div className={styles.fields}>
        <NameField
          isErrorShown={isErrorShown}
          setIsErrorShown={setIsErrorShown}
          firstName={firstName}
          setField={setField}
        />
        <BirthDateField
          birthDate={birthDate}
          userAge={userAge}
          setField={setField}
        />
        <GenderPicker gender={gender} handleSelect={handleSelect} />
      </div>
    </div>
  );
};
