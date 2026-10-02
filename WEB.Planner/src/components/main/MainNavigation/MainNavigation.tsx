import { Dispatch, SetStateAction } from "react";
import styles from "./MainNavigation.module.css";
import { Trophy } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ICONS } from "@/constants/mainSections";
import { VIEWS } from "@/constants/mainSections";
import { motion } from "framer-motion";

interface Props {
  section: number;
  setSection: Dispatch<SetStateAction<number>>;
  setSelectedSport: Dispatch<SetStateAction<Trophy | null>>;
  setView: (view: keyof typeof VIEWS) => void;
  setIsSubscriptionShown: Dispatch<SetStateAction<boolean>>;
  setIsEditTagsShown: Dispatch<SetStateAction<boolean>>;
}

export const MainNavigation = ({
  section,
  setSection,
  setSelectedSport,
  setView,
  setIsSubscriptionShown,
  setIsEditTagsShown,
}: Props) => {
  return (
    <div className={styles.navigation}>
      {ICONS.map((icon, index) => {
        return (
          <motion.button
            key={index}
            className={`${styles.navButton} ${section === index ? styles.isActive : ""}`}
            onTapStart={() => {
              setIsSubscriptionShown(false);
              setSection(index);
              setSelectedSport(null);
              setView(VIEWS.MAIN);
              setIsEditTagsShown(false);
            }}
            whileTap={{ scale: 0.85, opacity: 0.8 }}
          >
            <FontAwesomeIcon icon={icon} />
          </motion.button>
        );
      })}
    </div>
  );
};
