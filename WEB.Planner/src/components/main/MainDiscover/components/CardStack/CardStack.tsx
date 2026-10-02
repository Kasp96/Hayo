import { Dispatch, SetStateAction } from "react";
import styles from "./CardStack.module.css";
import { ProfileItem } from "@/types";
import { SwipeCard } from "../SwipeCard/SwipeCard";
import { LeavingCard, SwipeSnapshot } from "../../useMainDiscoverLogic";

interface Props {
  isLoading: boolean;
  filteredUsersData: ProfileItem[];
  belowIndex: number;
  currentIndex: number;
  handleSwipeStart: (snapshot: SwipeSnapshot) => void;
  setSwipeDirection: Dispatch<SetStateAction<number>>;
  leavingCard: LeavingCard | null;
  handleLeavingComplete: () => void;
}

export const CardStack = ({
  isLoading,
  filteredUsersData,
  belowIndex,
  currentIndex,
  handleSwipeStart,
  setSwipeDirection,
  leavingCard,
  handleLeavingComplete,
}: Props) => {
  return (
    <div className={styles.profilesContainer}>
      {!isLoading && filteredUsersData?.length === 0 && (
        <h2>no people here!</h2>
      )}

      {!isLoading && filteredUsersData?.length > 0 && (
        <>
          <SwipeCard
            user={filteredUsersData[belowIndex]}
            isBelow
            isActive={false}
          />

          {filteredUsersData[currentIndex] && (
            <SwipeCard
              key={`active-${filteredUsersData[currentIndex].id}-${currentIndex}`}
              user={filteredUsersData[currentIndex]}
              onSwipeStart={handleSwipeStart}
              isActive
              setSwipeDirection={setSwipeDirection}
            />
          )}

          {leavingCard && (
            <SwipeCard
              key={leavingCard.key}
              user={leavingCard.user}
              isActive={false}
              isLeaving
              leavingDirection={leavingCard.direction}
              leavingInitialX={leavingCard.initialX}
              leavingVelocityX={leavingCard.velocityX}
              onLeavingComplete={handleLeavingComplete}
            />
          )}
        </>
      )}
    </div>
  );
};
