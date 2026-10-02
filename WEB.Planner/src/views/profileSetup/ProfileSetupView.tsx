import { useState } from "react";
import styles from "./ProfileSetupView.module.css";
import { Button } from "../../components/ui/Button/Button";
import { STEPS } from "../../constants/steps";
import { Header } from "../../components/ui/Header/Header";
import { useProfileStore } from "../../store/profile/useProfileStore";
import { handleSubmitData } from "../../api/userProfile";
import { ProgressBar } from "@/components/ui/ProgressBar/ProgressBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleLeft } from "@fortawesome/free-solid-svg-icons";

export const ProfileSetupView = () => {
  const [step, setStep] = useState<number>(0);
  const [isButtonDisabled, setIsButtonDisabled] = useState<boolean>(false);
  const [isErrorShown, setIsErrorShown] = useState<boolean>(false);
  const firstName = useProfileStore((state) => state.firstName);
  const { component: StepComponent } = STEPS[step];
  const invalidName = /[^a-zA-Z\s]/.test(firstName);

  return (
    <div
      className={
        step !== 4 ? styles.padding : `${styles.padding} ${styles.tagsStepFlow}`
      }
    >
      <Header scrollable={step === 4} />
      {step === 0 || step === 4 ? (
        ""
      ) : (
        <FontAwesomeIcon
          onClick={() => {
            step === 0 ? setStep(0) : setStep((prevStep) => prevStep - 1);
          }}
          className={styles.returnIcon}
          icon={faCircleLeft}
        />
      )}

      <StepComponent
        step={step}
        firstName={firstName}
        isErrorShown={isErrorShown}
        setIsErrorShown={setIsErrorShown}
        setIsButtonDisabled={setIsButtonDisabled}
      />

      {step === 4 ? (
        <Button to="/main">Save and finish</Button>
      ) : (
        <Button
          disabled={isButtonDisabled}
          onClick={() => {
            if (step === 3 && !isButtonDisabled) {
              handleSubmitData();
            }
            if (invalidName) {
              setIsErrorShown(true);
              return;
            }
            if (isButtonDisabled) return;
            step === 4 ? setStep(4) : setStep((prevStep) => prevStep + 1);
          }}
        >
          {step === 0 ? "Get started" : "Continue"}
        </Button>
      )}
      <ProgressBar current={step} total={STEPS.length} />
    </div>
  );
};
