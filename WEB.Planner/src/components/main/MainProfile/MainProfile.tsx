import { Dispatch, SetStateAction, useState } from "react";
import styles from "./MainProfile.module.css";
import { useEditProfileLogic } from "./useEditProfileLogic";
import { useSubscriptionLogic } from "../MainSubscriptions/useSubscriptionsLogic";
import { MainEditProfile } from "../MainEditProfile/MainEditProfile";
import { MainAppSettings } from "../MainAppSettings/MainAppSettings";
import { MainSubscriptions } from "../MainSubscriptions/MainSubscriptions";
import { EditAttributeModal } from "../MainEditProfile/ProfileAttributes/EditAttributeModal";
import { ProfileHeader } from "./components/ProfileHeader";
import { BgShadow } from "../../ui/BgShadow/BgShadow";
import { Loader } from "../../ui/Loader/Loader";
import { PremiumOptionsSwiper } from "./PremiumOptionsSwiper";
import { PROFILE_ATTRIBUTES } from "@/constants/profileAttributes";
import { VIEWS } from "@/constants/mainSections";
import { ProfileButtons } from "./components/ProfileButtons";

interface Props {
  view: string;
  setView: Dispatch<SetStateAction<string>>;
  isSubscriptionShown: boolean;
  setIsSubscriptionShown: Dispatch<SetStateAction<boolean>>;
  setIsEditTagsShown: Dispatch<SetStateAction<boolean>>;
}

export const MainProfile = ({
  view,
  setView,
  isSubscriptionShown,
  setIsSubscriptionShown,
  setIsEditTagsShown,
}: Props) => {
  const {
    initialValues,
    setInitialValues,
    isPending,
    handleRemovePhoto,
    handleAddOrReplacePhoto,
    handleSaveProfile,
  } = useEditProfileLogic();
  const {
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
  } = useSubscriptionLogic();

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [activeAttributeIndex, setActiveAttributeIndex] = useState<
    number | null
  >(null);

  if (isPending || !initialValues) {
    return <Loader />;
  }

  const { attributes, DROPDOWNS } = PROFILE_ATTRIBUTES(initialValues);

  return (
    <>
      {isModalOpen && <BgShadow />}

      {isModalOpen && (
        <EditAttributeModal
          DROPDOWNS={DROPDOWNS}
          attributes={attributes}
          activeAttributeIndex={activeAttributeIndex!}
          initialValues={initialValues}
          setInitialValues={setInitialValues}
          setIsModalOpen={setIsModalOpen}
        />
      )}

      {isSubscriptionShown ? (
        <MainSubscriptions
          setView={setView}
          step={step}
          setStep={setStep}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          currentFeatureIndex={currentFeatureIndex}
          setCurrentFeatureIndex={setCurrentFeatureIndex}
          filteredFeatures={filteredFeatures}
          activeSubscription={activeSubscription}
          activeSubscriptionId={activeSubscriptionId}
          subscriptions={subscriptions}
          setIsSubscriptionShown={setIsSubscriptionShown}
          activeBillingIndex={activeBillingIndex}
          setActiveBillingIndex={setActiveBillingIndex}
          isPayUOpen={isPayUOpen}
          setIsPayUOpen={setIsPayUOpen}
          isSubscriptionShown={isSubscriptionShown}
        />
      ) : view === VIEWS.APP_SETTINGS ? (
        <MainAppSettings
          initialValues={initialValues}
          setInitialValues={setInitialValues}
          setView={setView}
          setIsModalOpen={setIsModalOpen}
          setActiveAttributeIndex={setActiveAttributeIndex}
        />
      ) : view === VIEWS.EDIT_USER ? (
        <MainEditProfile
          setIsModalOpen={setIsModalOpen}
          setActiveAttributeIndex={setActiveAttributeIndex}
          attributes={attributes}
          initialValues={initialValues}
          setInitialValues={setInitialValues}
          setView={setView}
          handleRemovePhoto={handleRemovePhoto}
          handleAddOrReplacePhoto={handleAddOrReplacePhoto}
          handleSaveProfile={handleSaveProfile}
        />
      ) : (
        <div className={styles.profileSection}>
          <ProfileHeader initialValues={initialValues} />
          <ProfileButtons
            setView={setView}
            setIsEditTagsShown={setIsEditTagsShown}
          />
          <PremiumOptionsSwiper
            subscriptions={subscriptions}
            setIsSubscriptionShown={setIsSubscriptionShown}
          />
        </div>
      )}
    </>
  );
};
