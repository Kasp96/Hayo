import { Dispatch, SetStateAction, useEffect } from "react";
import styles from "./WelcomeStep.module.css";
import { AuthHeading } from "../../auth/AuthHeading/AuthHeading";
import HAYO_THEME from "@/assets/theme1.png";

interface Props {
  setIsButtonDisabled: Dispatch<SetStateAction<boolean>>;
}

export const WelcomeStep = ({ setIsButtonDisabled }: Props) => {
  useEffect(() => {
    setIsButtonDisabled(false);
  }, [setIsButtonDisabled]);

  return (
    <div className={styles.welcomeSection}>
      <AuthHeading size="size3xl">Get started!</AuthHeading>
      <p>A few quick questions will help us find the best matches for you.</p>
      <img src={HAYO_THEME} alt="Welcome Step theme" />
    </div>
  );
};
