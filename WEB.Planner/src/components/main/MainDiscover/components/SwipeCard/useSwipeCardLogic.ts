import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ProfileItem } from "@/types";

interface SwipeSnapshot {
  user: ProfileItem;
  direction: "next" | "prev";
  initialX: number;
  velocityX: number;
}

interface Props {
  isLeaving: boolean;
  leavingDirection?: "next" | "prev";
  leavingInitialX?: number;
  leavingVelocityX?: number;
  onLeavingComplete?: () => void;
  isActive: boolean;
  setSwipeDirection?: (dir: number) => void;
  onSwipeStart?: (snapshot: SwipeSnapshot) => void;
  user: ProfileItem;
  isBelow?: boolean;
}

export const useSwipeCardLogic = ({
  isLeaving,
  leavingDirection,
  leavingInitialX,
  leavingVelocityX,
  onLeavingComplete,
  isActive,
  setSwipeDirection,
  onSwipeStart,
  user,
}: Props) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotate = useTransform(x, [-300, 300], [-15, 15]);

  const leavingRotate = useMotionValue(0);
  const leavingY = useMotionValue(0);
  const leavingX = useMotionValue(0);

  useEffect(() => {
    if (isLeaving) {
      const dir = leavingDirection === "next" ? 1 : -1;

      leavingX.set(leavingInitialX || dir * 200);
      leavingY.set(0);
      leavingRotate.set(0);

      animate(leavingX, dir * 1500, {
        type: "spring",
        stiffness: 35,
        damping: 15,
        velocity: leavingVelocityX || 0,
      });

      animate(leavingY, -200, {
        type: "spring",
        stiffness: 25,
        damping: 15,
      });

      animate(leavingRotate, dir * 25, {
        type: "spring",
        stiffness: 40,
        damping: 15,
        onComplete: () => {
          onLeavingComplete?.();
          leavingX.set(0);
          leavingY.set(0);
          leavingRotate.set(0);
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLeaving]);

  const handleDragEnd = (
    _: unknown,
    info: { velocity: { x: number }; offset: { x: number } },
  ) => {
    if (!isActive) return;

    const velocity = info.velocity.x;
    const offset = x.get();

    if (Math.abs(offset) > 50 || Math.abs(velocity) > 200) {
      const direction = offset > 0 ? 1 : -1;
      setSwipeDirection?.(direction);

      onSwipeStart?.({
        user,
        direction: direction > 0 ? "next" : "prev",
        initialX: offset,
        velocityX: velocity,
      });
    } else {
      animate(x, 0, { type: "spring", stiffness: 200, damping: 15 });
    }
  };
  const triggerSwipe = (direction: "left" | "right") => {
    if (!isActive) return;

    const dir = direction === "right" ? 1 : -1;
    setSwipeDirection?.(dir);

    onSwipeStart?.({
      user,
      direction: dir > 0 ? "next" : "prev",
      initialX: 0,
      velocityX: dir * 50,
    });
  };

  const motionStyle = isLeaving
    ? { x: leavingX, y: leavingY, rotate: leavingRotate }
    : { x, rotate };

  return {
    motion,
    x,
    y,
    handleDragEnd,
    triggerSwipe,
    motionStyle,
  };
};
