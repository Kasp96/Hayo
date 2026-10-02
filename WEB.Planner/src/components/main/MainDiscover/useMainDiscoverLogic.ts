import { useCallback, useEffect, useRef, useState } from "react";
import { ProfileItem } from "@/types";
import { postChatInvitation } from "@/api/contacts";

export interface SwipeSnapshot {
  user: ProfileItem;
  direction: "next" | "prev";
  initialX: number;
  velocityX: number;
}

export interface LeavingCard extends SwipeSnapshot {
  key: string;
}

interface Props {
  filteredUsersData: ProfileItem[];
  activeDiscoverTab: boolean;
}

export const useMainDiscoverLogic = ({
  filteredUsersData,
  activeDiscoverTab,
}: Props) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [swipeDirection, setSwipeDirection] = useState<number>(1);
  const [leavingCard, setLeavingCard] = useState<LeavingCard | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const firstBtnRef = useRef<HTMLButtonElement | null>(null);
  const secondBtnRef = useRef<HTMLButtonElement | null>(null);
  const currentTabsWidthRef = useRef<number>(0);

  const handleSwitchTabs = useCallback(
    (nextActive: boolean) => {
      if (!tabsRef.current || !firstBtnRef.current || !secondBtnRef.current)
        return;

      const firstX = firstBtnRef.current.offsetLeft;
      const secondX = secondBtnRef.current.offsetLeft;

      const activeToUse =
        typeof nextActive === "boolean" ? nextActive : activeDiscoverTab;

      currentTabsWidthRef.current = activeToUse ? secondX : firstX;
    },
    [activeDiscoverTab],
  );

  useEffect(() => {
    if (!firstBtnRef.current || !secondBtnRef.current) return;

    handleSwitchTabs(activeDiscoverTab);
  }, [activeDiscoverTab, handleSwitchTabs]);

  const sendChatInvitation = async () => {
    const activeUserId = filteredUsersData[currentIndex]?.id;
    if (!activeUserId) return;

    try {
      await postChatInvitation({
        addresseeId: activeUserId,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSwipeStart = (snapshot: SwipeSnapshot) => {
    setLeavingCard({
      ...snapshot,
      key: `leaving-${snapshot.user.id}-${Date.now()}`,
    });

    setCurrentIndex((prev) =>
      snapshot.direction === "next"
        ? (prev + 1) % filteredUsersData.length
        : (prev - 1 + filteredUsersData.length) % filteredUsersData.length,
    );
  };

  const handleLeavingComplete = () => {
    setLeavingCard(null);
  };

  const nextIndex = (currentIndex + 1) % filteredUsersData?.length;
  const prevIndex =
    (currentIndex - 1 + filteredUsersData?.length) % filteredUsersData?.length;
  const belowIndex = swipeDirection > 0 ? nextIndex : prevIndex;

  return {
    setSwipeDirection,
    currentIndex,
    leavingCard,
    handleSwipeStart,
    handleLeavingComplete,
    belowIndex,
    sendChatInvitation,
    tabsRef,
    currentTabsWidthRef,
    firstBtnRef,
    handleSwitchTabs,
    secondBtnRef,
  };
};
