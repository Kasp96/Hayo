import { Dispatch, SetStateAction, useEffect } from "react";
import { Trophy } from "@/types";
import styles from "./MainHeader.module.css";
import HAYO_LOGO from "@/assets/logoTiny.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSliders, faGear } from "@fortawesome/free-solid-svg-icons";
import { faCircleLeft } from "@fortawesome/free-regular-svg-icons";
import { faBell } from "@fortawesome/free-regular-svg-icons";
import { VIEWS } from "@/constants/mainSections";
import { NotificationsBadge } from "@/components/ui/NotificationsBadge/NotificationsBadge";
import { NotificationsModal } from "@/components/ui/NotificationsModal/NotificationsModal";
import { createPortal } from "react-dom";
import { FiltersModal } from "@/components/ui/FiltersModal/FiltersModal";
import { GetNotificationsItems } from "@/types/notifications.types";

interface Props {
  section: number;
  setView: (view: keyof typeof VIEWS) => void;
  selectedSport: Trophy | null;
  setSelectedSport: Dispatch<SetStateAction<Trophy | null>>;
  view: string;
  setIsSubscriptionShown: Dispatch<SetStateAction<boolean>>;
  areNotificationsShown: boolean;
  setAreNotificationsShown: Dispatch<SetStateAction<boolean>>;
  setIsEditTagsShown: Dispatch<SetStateAction<boolean>>;
  areUserFiltersShown: boolean;
  setAreUserFiltersShown: Dispatch<SetStateAction<boolean>>;
  activeDiscoverTab: boolean;
  count: number;
  notifications: GetNotificationsItems[];
}

export const MainHeader = ({
  section,
  setView,
  selectedSport,
  setSelectedSport,
  view,
  setIsSubscriptionShown,
  areNotificationsShown,
  setAreNotificationsShown,
  setIsEditTagsShown,
  areUserFiltersShown,
  setAreUserFiltersShown,
  activeDiscoverTab,
  count,
  notifications,
}: Props) => {
  const showBackArrow = view !== VIEWS.MAIN || selectedSport !== null;
  const handleBack = () => {
    if (view === VIEWS.ADD_TROPHY || view === VIEWS.EDIT_TAGS) {
      setView(VIEWS.MAIN);
      setIsEditTagsShown(false);
    } else {
      setSelectedSport(null);
    }
  };

  const openFilters = () => {
    setAreNotificationsShown(false);
    setAreUserFiltersShown(true);
  };

  const toggleFilters = () => {
    if (areUserFiltersShown) {
      setAreUserFiltersShown(false);
    } else {
      openFilters();
    }
  };

  const openNotifications = () => {
    setAreUserFiltersShown(false);
    setAreNotificationsShown(true);
  };

  const toggleNotifications = () => {
    if (areNotificationsShown) {
      setAreNotificationsShown(false);
    } else {
      openNotifications();
    }
  };

  useEffect(() => {
    setAreNotificationsShown(false);
    setAreUserFiltersShown(false);
  }, [section]);

  return (
    <div className={styles.mainHeader}>
      {showBackArrow ? (
        <FontAwesomeIcon
          onClick={handleBack}
          className={styles.returnIcon}
          icon={faCircleLeft}
        />
      ) : (
        <div className={styles.logoWrapper}>
          <img src={HAYO_LOGO} alt="app logo" />
          <h2>Hayo</h2>
        </div>
      )}

      <div className={styles.icons}>
        {view !== VIEWS.EDIT_TAGS && (
          <FontAwesomeIcon
            onClick={() => {
              setIsSubscriptionShown(false);
              setView(VIEWS.APP_SETTINGS);
            }}
            className={`${section !== 2 ? styles.isHidden : ""}`}
            icon={faGear}
          />
        )}

        <div className={styles.userFiltersWrapper}>
          {areUserFiltersShown &&
            createPortal(
              <FiltersModal setAreUserFiltersShown={setAreUserFiltersShown} />,
              document.body,
            )}
          <FontAwesomeIcon
            onClick={(e) => {
              e.stopPropagation();
              toggleFilters();
            }}
            className={`${section !== 0 ? styles.isHidden : ""}
                        ${activeDiscoverTab ? styles.filters : ""}`}
            icon={faSliders}
          />
        </div>

        <div className={styles.bellIconWrapper}>
          {areNotificationsShown &&
            createPortal(
              <NotificationsModal
                setAreNotificationsShown={setAreNotificationsShown}
                notifications={notifications}
              />,
              document.body,
            )}
          <FontAwesomeIcon
            onClick={(e) => {
              e.stopPropagation();
              toggleNotifications();
            }}
            icon={faBell}
          />
          <NotificationsBadge count={count} />
        </div>
      </div>
    </div>
  );
};
