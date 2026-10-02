import { useState, useEffect, useRef } from "react";
import { Trophy } from "@/types";
import styles from "./MainMenuView.module.css";
import { useNotificationsLogic } from "@/hooks/useNotificationsLogic";
import { MainHeader } from "../../components/main/MainHeader/MainHeader";
import { MainNavigation } from "../../components/main/MainNavigation/MainNavigation";
import { MainEditTags } from "@/components/main/MainEditTags/MainEditTags";
import { MAIN_SECTIONS, VIEWS } from "../../constants/mainSections";
import { createPortal } from "react-dom";
import { ProfileOverview } from "@/components/ui/ProfileOverview/ProfileOverview";
import { motion, AnimatePresence } from "framer-motion";

export const MainMenuView = () => {
  const [section, setSection] = useState(0);
  const [view, setView] = useState<string>(VIEWS.MAIN);
  const [selectedSport, setSelectedSport] = useState<Trophy | null>(null);
  const [isSubscriptionShown, setIsSubscriptionShown] = useState(false);
  const [isEditTagsShown, setIsEditTagsShown] = useState(false);
  const [areNotificationsShown, setAreNotificationsShown] = useState(false);
  const [areUserFiltersShown, setAreUserFiltersShown] = useState(false);
  const [activeDiscoverTab, setActiveDiscoverTab] = useState(false);
  const prevSectionRef = useRef(2);

  const isMovingRight = section > prevSectionRef.current;

  useEffect(() => {
    prevSectionRef.current = section;
  }, [section]);

  const { section: MainViewSection } = MAIN_SECTIONS[section];
  const { count, notifications } = useNotificationsLogic();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileUserId, setProfileUserId] = useState<string | undefined>();

  const openProfile = (userId: string | undefined) => {
    if (!userId) return;

    setProfileUserId(userId);
    setIsProfileOpen(true);
  };

  return (
    <>
      {isProfileOpen &&
        createPortal(
          <ProfileOverview
            userId={profileUserId}
            isOpen={isProfileOpen}
            onClose={() => setIsProfileOpen(false)}
          />,
          document.body,
        )}
      <div className={styles.main}>
        {view === VIEWS.MAIN ||
        view === VIEWS.ADD_TROPHY ||
        view === VIEWS.SINGLE_CHAT ||
        view === VIEWS.EDIT_TAGS ? (
          <MainHeader
            section={section}
            view={view}
            setView={setView}
            selectedSport={selectedSport}
            setSelectedSport={setSelectedSport}
            setIsSubscriptionShown={setIsSubscriptionShown}
            areNotificationsShown={areNotificationsShown}
            setAreNotificationsShown={setAreNotificationsShown}
            setIsEditTagsShown={setIsEditTagsShown}
            areUserFiltersShown={areUserFiltersShown}
            setAreUserFiltersShown={setAreUserFiltersShown}
            activeDiscoverTab={activeDiscoverTab}
            count={count}
            notifications={notifications}
          />
        ) : (
          ""
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={section}
            initial={{
              x: isMovingRight ? 100 : -100,
              opacity: 0,
            }}
            animate={{
              x: 0,
              opacity: 1,
            }}
            exit={{
              x: isMovingRight ? -100 : 100,
              opacity: 0,
            }}
            transition={{
              duration: 0.15,
            }}
            style={{ height: "100%", overflow: "auto" }}
          >
            <MainViewSection
              view={view}
              setView={setView}
              selectedSport={selectedSport}
              setSelectedSport={setSelectedSport}
              isSubscriptionShown={isSubscriptionShown}
              setIsSubscriptionShown={setIsSubscriptionShown}
              setIsEditTagsShown={setIsEditTagsShown}
              activeDiscoverTab={activeDiscoverTab}
              setActiveDiscoverTab={setActiveDiscoverTab}
              openProfile={openProfile}
            />
          </motion.div>
        </AnimatePresence>
        {isEditTagsShown && <MainEditTags />}

        {view === VIEWS.MAIN ||
        view === VIEWS.ADD_TROPHY ||
        view === VIEWS.EDIT_TAGS ? (
          <MainNavigation
            setSelectedSport={setSelectedSport}
            section={section}
            setSection={setSection}
            setView={setView}
            setIsSubscriptionShown={setIsSubscriptionShown}
            setIsEditTagsShown={setIsEditTagsShown}
          />
        ) : (
          ""
        )}
      </div>
    </>
  );
};
