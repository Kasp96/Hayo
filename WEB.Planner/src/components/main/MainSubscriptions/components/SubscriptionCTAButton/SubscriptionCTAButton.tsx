import { Dispatch, SetStateAction } from "react";
import styles from "./SubscriptionCTAButton.module.css";
import { Button } from "@/components/ui/Button/Button";
import { Subscription } from "@/types";

interface Props {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  activeIndex: number;
  activeSubscription: Subscription | undefined;
  activeBillingIndex: number | null;
  setIsPayUOpen: Dispatch<SetStateAction<boolean>>;
}

export const SubscriptionCTAButton = ({
  step,
  setStep,
  activeIndex,
  activeSubscription,
  activeBillingIndex,
  setIsPayUOpen,
}: Props) => {
  const handleClick = () => {
    if (step === 0) {
      setStep(1);
    } else if (activeBillingIndex !== null && step === 1) {
      setIsPayUOpen(true);
    }
  };

  return (
    <div className={styles.btnWrapper}>
      <Button
        onClick={handleClick}
        className={styles.continueBtn}
        fullWidth
        purple={activeIndex === 0}
      >
        {activeBillingIndex !== null && step === 1 ? (
          "Continue to payment"
        ) : (
          <>
            Get {activeSubscription?.name} for {activeSubscription?.price}{" "}
            {activeSubscription?.currencyCode}
          </>
        )}
      </Button>
    </div>
  );
};
