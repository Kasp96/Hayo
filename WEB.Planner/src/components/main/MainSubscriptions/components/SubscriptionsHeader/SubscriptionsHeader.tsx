import { Dispatch, SetStateAction } from "react";
import { Subscription } from "@/types";
import styles from "./SubscriptionsHeader.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faArrowRotateLeft } from "@fortawesome/free-solid-svg-icons";

interface Props {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  setIsSubscriptionShown: Dispatch<SetStateAction<boolean>>;
  activeSubscription: Subscription | undefined;
  setActiveBillingIndex: Dispatch<SetStateAction<number | null>>;
}

export const SubscriptionsHeader = ({
  step,
  setStep,
  setIsSubscriptionShown,
  activeSubscription,
  setActiveBillingIndex,
}: Props) => {
  return (
    <div className={styles.section}>
      <button
        type="button"
        onClick={() => {
          if (step > 0) {
            setStep(step - 1);
            setActiveBillingIndex(null);
          } else {
            setIsSubscriptionShown(false);
          }
        }}
        className={styles.navButton}
      >
        <FontAwesomeIcon icon={step > 0 ? faArrowRotateLeft : faXmark} />
      </button>

      <h2>{step > 0 ? activeSubscription?.name : "Subscriptions"}</h2>
    </div>
  );
};
