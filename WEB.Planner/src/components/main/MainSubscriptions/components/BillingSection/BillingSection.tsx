import { Dispatch, SetStateAction } from "react";
import { Subscription } from "@/types";
import styles from "./BillingSection.module.css";
import { CARDS } from "@/constants/premiumOptions";

interface Props {
  activeSubscription: Subscription | undefined;
  activeBillingIndex: number | null;
  setActiveBillingIndex: Dispatch<SetStateAction<number | null>>;
}

export const BillingSection = ({
  activeSubscription,
  activeBillingIndex,
  setActiveBillingIndex,
}: Props) => {
  const subscriptionOldPrices: Record<string, number> = {
    "01a068f5-dcef-7caf-8817-61836b0ac544": 19.99, // Hayo Gold
    "01a068f6-6c63-7953-b47d-e5bde9c07f37": 35.99, // Hayo Platinum
  };

  const oldPrice = activeSubscription?.id
    ? subscriptionOldPrices[activeSubscription.id] || 35.99
    : 35.99;

  return (
    <div className={styles.cards}>
      {CARDS.map((card, index) => {
        const isActive = activeBillingIndex === index;

        return (
          <button
            onClick={() => {
              setActiveBillingIndex(index);
            }}
            key={index}
            className={`${styles.card} ${isActive ? styles.isActive : ""}`}
          >
            <span className={styles.hint}>{card.hint}</span>
            <h5>1</h5>
            <h6>Month</h6>
            <p className={styles.subscriptionType}>{card.label}</p>
            <p className={styles.oldPrice}>{oldPrice} PLN</p>
            <p className={styles.newPrice}>{activeSubscription?.price} PLN</p>
            <p className={styles.priceSummary}>
              {activeSubscription?.price} PLN/mth
            </p>
          </button>
        );
      })}
    </div>
  );
};
