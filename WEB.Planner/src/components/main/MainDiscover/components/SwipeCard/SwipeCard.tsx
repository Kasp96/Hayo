import styles from "./SwipeCard.module.css";
import { ProfileItem } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { useSwipeCardLogic } from "./useSwipeCardLogic";
import { useTransform } from "framer-motion";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface SwipeSnapshot {
  user: ProfileItem;
  direction: "next" | "prev";
  initialX: number;
  velocityX: number;
}

interface Props {
  user: ProfileItem;
  onSwipeStart?: (snapshot: SwipeSnapshot) => void;
  isActive: boolean;
  isBelow?: boolean;
  setSwipeDirection?: (dir: number) => void;
  isLeaving?: boolean;
  leavingDirection?: "next" | "prev";
  leavingInitialX?: number;
  leavingVelocityX?: number;
  onLeavingComplete?: () => void;
}

export const SwipeCard = ({
  user,
  onSwipeStart,
  isActive,
  isBelow,
  setSwipeDirection,
  isLeaving = false,
  leavingDirection,
  leavingInitialX = 0,
  leavingVelocityX = 0,
  onLeavingComplete,
}: Props) => {
  const { motion, x, handleDragEnd, triggerSwipe, motionStyle } =
    useSwipeCardLogic({
      user,
      onSwipeStart,
      isActive,
      isBelow,
      setSwipeDirection,
      isLeaving,
      leavingDirection,
      leavingInitialX,
      leavingVelocityX,
      onLeavingComplete,
    });

  const likeOpacity = useTransform(x, [0, 100], [0, 0.4]);
  const passOpacity = useTransform(x, [-100, 0], [0.4, 0]);

  return (
    <motion.div
      className={styles.profile}
      drag={isActive ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      onDrag={(_e, info) => {
        if (setSwipeDirection) {
          setSwipeDirection(info.offset.x >= 0 ? 1 : -1);
        }
      }}
      style={{
        position: isLeaving ? "absolute" : undefined,
        zIndex: isBelow ? 0 : 2,
        pointerEvents: isLeaving ? "none" : undefined,
        ...motionStyle,
      }}
    >
      <div
        className={styles.cardBg}
        style={{ backgroundImage: `url(${convertHttpsToHttp(user?.avatarUrl)})` }}
      />
      <div className={styles.cardOverlay} />
      <motion.div
        className={styles.tintLike}
        style={{ opacity: likeOpacity }}
      />
      <motion.div
        className={styles.tintPass}
        style={{ opacity: passOpacity }}
      />

      <div className={styles.cardTop}>
        <span className={styles.distanceBadge}>
          <FontAwesomeIcon icon={faLocationDot} />
          {user?.distanceInKilometers.toFixed(0)} km
        </span>
      </div>

      <div className={styles.cardInfo}>
        <div className={styles.cardTags}>
          {user?.tags.slice(0, 1).map((tag) => (
            <span key={tag.baseTagId} className={styles.cardTagPrimary}>
              {tag.name}
            </span>
          ))}
          {user?.tags.slice(1, 4).map((tag) => (
            <span key={tag.baseTagId} className={styles.cardTag}>
              {tag.name}
            </span>
          ))}
        </div>
        <h2 className={styles.cardName}>
          {user?.firstName}
          <span className={styles.cardAge}>, {user?.age}</span>
        </h2>
      </div>

      <button
        className={styles.swipeTriggerLeft}
        onPointerDown={() => triggerSwipe("left")}
      >
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>
      <button
        className={styles.swipeTriggerRight}
        onPointerDown={() => triggerSwipe("right")}
      >
        <FontAwesomeIcon icon={faArrowRight} />
      </button>
    </motion.div>
  );
};
