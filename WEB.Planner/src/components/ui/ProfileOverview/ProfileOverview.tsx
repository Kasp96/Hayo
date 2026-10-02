import { useEffect, useRef, useState } from "react";
import styles from "./ProfileOverview.module.css";
import { Trophies } from "./components/Trophies/Trophies";
import { Sports } from "./components/Sports/Sports";
import { Languages } from "./components/Languages/Languages";
import { Bio } from "./components/Bio/Bio";
import { Details } from "./components/Details/Details";
import { Hero } from "./components/Hero/Hero";
import { useProfileOverview } from "./useProfileOverview";
import { Loader } from "../Loader/Loader";
import {
  motion,
  useDragControls,
  useMotionValue,
  animate,
} from "framer-motion";
import { Actions } from "./components/Actions/Actions";
import { Availability } from "./components/Availability/Availability";
import { useUserCalendar } from "@/components/main/MainCalendar/useUserCalendar";
import { UserAvailabilityModal } from "@/components/main/MainCalendar/components/UserAvailabilityModal/UserAvailabilityModal";
import { createPortal } from "react-dom";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  userId: string | undefined;
}

export const ProfileOverview = ({ isOpen, onClose, userId }: Props) => {
  const [showAvailability, setShowAvailability] = useState(false);
  const [shouldRenderContent, setShouldRenderContent] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const openedAtRef = useRef(0);
  const controls = useDragControls();
  const y = useMotionValue(0);

  const { userCalendars } = useUserCalendar({ userId });
  const { profileData, isPending, isError } = useProfileOverview(
    userId,
    isOpen,
  );

  useEffect(() => {
    if (isOpen) {
      setIsClosing(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      openedAtRef.current = Date.now();
    }
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        setShouldRenderContent(true);
      });
    } else {
      setShouldRenderContent(false);
    }
  }, [isOpen, userId]);

  useEffect(() => {
    if (!isOpen) return;

    y.set(window.innerHeight);

    animate(y, 0, {
      duration: 0.35,
      ease: [0.32, 0.72, 0, 1],
    });
  }, [isOpen, y]);

  const handleClose = () => {
    if (isClosing) return;

    setIsClosing(true);

    animate(y, window.innerHeight, {
      duration: 0.35,
      ease: [0.32, 0.72, 0, 1],
      onComplete: () => {
        onClose();
      },
    });
  };

  return (
    <div
      className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ""}`}
      onClick={() => {
        const currentDate = Date.now() - openedAtRef.current;
        if (currentDate < 150) return;

        handleClose();
      }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className={styles.sheet}
        style={{ y }}
        drag="y"
        dragControls={controls}
        dragListener={false}
        dragConstraints={{
          top: 0,
          bottom: window.innerHeight,
        }}
        dragElastic={{
          top: 0,
          bottom: 0.5,
        }}
        onDragEnd={(_event, info) => {
          const shouldClose = info.offset.y > 120 || info.velocity.y > 600;

          if (shouldClose) {
            handleClose();
            return;
          }

          animate(y, 0, {
            type: "spring",
            stiffness: 400,
            damping: 35,
          });
        }}
      >
        <Actions handleClose={handleClose} controls={controls} />
        <div className={styles.body}>
          {isPending ? (
            <Loader smallLoader />
          ) : isError ? (
            <div className={styles.errorState}>
              <p className={styles.errorText}>Failed to load profile</p>
            </div>
          ) : shouldRenderContent && profileData ? (
            <>
              <Hero user={profileData} />
              <div className={styles.sections}>
                <Details user={profileData} />
                <Bio user={profileData} />
                <Languages user={profileData} />
                <Sports user={profileData} />
                <Availability
                  onShowAvailability={() => setShowAvailability(true)}
                />
                <Trophies user={profileData} />
              </div>
              {showAvailability &&
                createPortal(
                  <UserAvailabilityModal
                    onClose={() => setShowAvailability(false)}
                    calendars={userCalendars ?? []}
                    userName={profileData.name}
                  />,
                  document.body,
                )}
            </>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
};
