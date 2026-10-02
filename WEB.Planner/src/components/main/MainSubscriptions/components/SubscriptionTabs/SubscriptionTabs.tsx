import { Dispatch, SetStateAction } from "react";
import { Subscription } from "@/types";
import styles from "./SubscriptionTabs.module.css";

interface Props {
  subscriptions: Subscription[];
  activeIndex: number;
  setActiveIndex: Dispatch<SetStateAction<number>>;
  setCurrentFeatureIndex: Dispatch<SetStateAction<number>>;
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  setActiveBillingIndex: Dispatch<SetStateAction<number | null>>;
  isVisible: boolean;
}

export const SubscriptionTabs = ({
  subscriptions,
  activeIndex,
  setActiveIndex,
  setCurrentFeatureIndex,
  step,
  setStep,
  setActiveBillingIndex,
  isVisible,
}: Props) => {
  if (!isVisible) return null;

  return (
    <div className={styles.flex}>
      {subscriptions.map((sub, index) => (
        <button
          key={index}
          onClick={() => {
            setActiveIndex(index);

            setCurrentFeatureIndex(0);
            if (step === 0) {
              setStep(0);
              setActiveBillingIndex(null);
            }
          }}
          className={`${styles.tabButton} ${activeIndex === index ? styles.isActive : ""}`}
        >
          {sub.name}
        </button>
      ))}
    </div>
  );
};
