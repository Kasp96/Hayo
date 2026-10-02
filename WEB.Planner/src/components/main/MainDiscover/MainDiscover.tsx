import { Dispatch, SetStateAction } from "react";
import styles from "./MainDiscover.module.css";
import { DiscoverTabs } from "./components/DiscoverTabs/DiscoverTabs";
import { CardActions } from "./components/CardActions/CardActions";
import { CardStack } from "./components/CardStack/CardStack";
import { Loader } from "../../ui/Loader/Loader";
import { useMainDiscoverLogic } from "./useMainDiscoverLogic";
import { useDiscoverProfiles } from "./useDiscoverProfiles";

interface Props {
  activeDiscoverTab: boolean;
  setActiveDiscoverTab: Dispatch<SetStateAction<boolean>>;
  openProfile: (userId: string | undefined) => void;
}

export const MainDiscover = ({
  activeDiscoverTab,
  setActiveDiscoverTab,
  openProfile,
}: Props) => {
  const { isLoading, filteredUsersData } = useDiscoverProfiles({
    activeDiscoverTab,
  });

  const {
    setSwipeDirection,
    currentIndex,
    leavingCard,
    handleSwipeStart,
    handleLeavingComplete,
    belowIndex,
    sendChatInvitation,
    tabsRef,
    firstBtnRef,
    secondBtnRef,
    currentTabsWidthRef,
    handleSwitchTabs,
  } = useMainDiscoverLogic({ filteredUsersData, activeDiscoverTab });

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className={styles.section}>
          <DiscoverTabs
            tabsRef={tabsRef}
            firstBtnRef={firstBtnRef}
            secondBtnRef={secondBtnRef}
            currentTabsWidthRef={currentTabsWidthRef}
            handleSwitchTabs={handleSwitchTabs}
            activeDiscoverTab={activeDiscoverTab}
            setActiveDiscoverTab={setActiveDiscoverTab}
          />
          <CardStack
            isLoading={isLoading}
            filteredUsersData={filteredUsersData}
            belowIndex={belowIndex}
            currentIndex={currentIndex}
            handleSwipeStart={handleSwipeStart}
            setSwipeDirection={setSwipeDirection}
            leavingCard={leavingCard}
            handleLeavingComplete={handleLeavingComplete}
          />
          <CardActions
            sendChatInvitation={sendChatInvitation}
            currentIndex={currentIndex}
            filteredUsersData={filteredUsersData}
            openProfile={openProfile}
          />
        </div>
      )}
    </>
  );
};
