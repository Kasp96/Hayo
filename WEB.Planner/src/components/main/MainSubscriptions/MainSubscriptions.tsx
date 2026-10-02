import { Dispatch, SetStateAction } from "react";
import styles from "./MainSubscriptions.module.css";
import { SubscriptionsHeader } from "./components/SubscriptionsHeader/SubscriptionsHeader";
import { SubscriptionTabs } from "./components/SubscriptionTabs/SubscriptionTabs";
import { FeaturesList } from "./components/FeaturesList/FeaturesList";
import { FeaturesSlider } from "./components/FeaturesSlider/FeaturesSlider";
import { BillingSection } from "./components/BillingSection/BillingSection";
import { SubscriptionCTAButton } from "./components/SubscriptionCTAButton/SubscriptionCTAButton";
import { PayUSecureForm } from "../../payments/PayUSecureForm/PayUSecureForm";
import { Subscription } from "@/types";
import { FullFeatureType } from "@/constants/premiumOptions";

interface Props {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  activeBillingIndex: number | null;
  setActiveBillingIndex: Dispatch<SetStateAction<number | null>>;
  setIsSubscriptionShown: Dispatch<SetStateAction<boolean>>;
  subscriptions: Subscription[];
  activeIndex: number;
  setActiveIndex: Dispatch<SetStateAction<number>>;
  currentFeatureIndex: number;
  setCurrentFeatureIndex: Dispatch<SetStateAction<number>>;
  filteredFeatures: FullFeatureType[];
  activeSubscription: Subscription | undefined;
  activeSubscriptionId: string | undefined;
  isPayUOpen: boolean;
  setIsPayUOpen: Dispatch<SetStateAction<boolean>>;
  setView: Dispatch<SetStateAction<string>>;
  isSubscriptionShown: boolean;
}

export const MainSubscriptions = ({
  step,
  setStep,
  activeBillingIndex,
  setActiveBillingIndex,
  setIsSubscriptionShown,
  subscriptions,
  activeIndex,
  setActiveIndex,
  currentFeatureIndex,
  setCurrentFeatureIndex,
  filteredFeatures,
  activeSubscription,
  activeSubscriptionId,
  isPayUOpen,
  setIsPayUOpen,
  setView,
}: Props) => {
  return (
    <div className={styles.section}>
      {isPayUOpen ? (
        <PayUSecureForm
          activeSubscriptionId={activeSubscriptionId}
          activeBillingIndex={activeBillingIndex}
          setIsSubscriptionShown={setIsSubscriptionShown}
          setView={setView}
          setIsPayUOpen={setIsPayUOpen}
          setStep={setStep}
        />
      ) : (
        <>
          <div
            className={`${styles.hero} ${activeIndex === 1 ? styles.heroAlt : ""}`}
          >
            <SubscriptionsHeader
              step={step}
              setStep={setStep}
              setIsSubscriptionShown={setIsSubscriptionShown}
              activeSubscription={activeSubscription}
              setActiveBillingIndex={setActiveBillingIndex}
            />

            <SubscriptionTabs
              isVisible={step === 0}
              step={step}
              setStep={setStep}
              setActiveBillingIndex={setActiveBillingIndex}
              subscriptions={subscriptions}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
              setCurrentFeatureIndex={setCurrentFeatureIndex}
            />
          </div>

          <div className={styles.body}>
            {step === 0 && (
              <p className={styles.sectionLabel}>See what you'll get</p>
            )}
            <FeaturesList
              isVisible={step === 0}
              filteredFeatures={filteredFeatures}
            />

            <FeaturesSlider
              isVisible={step > 0}
              setCurrentFeatureIndex={setCurrentFeatureIndex}
              activeSubscriptionId={activeSubscriptionId}
              filteredFeatures={filteredFeatures}
              currentFeatureIndex={currentFeatureIndex}
            />

            {step > 0 && (
              <BillingSection
                activeSubscription={activeSubscription}
                activeBillingIndex={activeBillingIndex}
                setActiveBillingIndex={setActiveBillingIndex}
              />
            )}
          </div>

          <SubscriptionCTAButton
            step={step}
            setStep={setStep}
            activeIndex={activeIndex}
            activeSubscription={activeSubscription}
            activeBillingIndex={activeBillingIndex}
            setIsPayUOpen={setIsPayUOpen}
          />
        </>
      )}
    </div>
  );
};
