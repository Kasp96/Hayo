import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FULLFEATURES } from "@/constants/premiumOptions";
import { subscriptionsQuery } from "@/queries/subscriptionsQueries";
import { handleApiError } from "@/utils/apiErrorHandler";

export const useSubscriptionLogic = () => {
  const { data: subscriptions = [], error } = useQuery({
    ...subscriptionsQuery(),
  });

  useEffect(() => {
    if (error) {
      handleApiError(error);
    }
  }, [error]);
  const [step, setStep] = useState<number>(0);
  const [isPayUOpen, setIsPayUOpen] = useState<boolean>(false);
  const [activeBillingIndex, setActiveBillingIndex] = useState<number | null>(
    null,
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [currentFeatureIndex, setCurrentFeatureIndex] = useState<number>(0);
  const activeSubscription = subscriptions?.[activeIndex];
  const activeSubscriptionId = activeSubscription?.id;
  const filteredFeatures = activeSubscriptionId
    ? FULLFEATURES.filter((feature) =>
        feature.availableIn.includes(activeSubscriptionId),
      )
    : [];

  return {
    step,
    setStep,
    activeBillingIndex,
    setActiveBillingIndex,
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
  };
};
