import { Dispatch, RefObject, SetStateAction } from "react";
import styles from "./DiscoverTabs.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFire, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

interface Props {
  tabsRef: RefObject<HTMLDivElement | null>;
  activeDiscoverTab: boolean;
  currentTabsWidthRef: RefObject<number>;
  firstBtnRef: RefObject<HTMLButtonElement | null>;
  secondBtnRef: RefObject<HTMLButtonElement | null>;
  setActiveDiscoverTab: Dispatch<SetStateAction<boolean>>;
  handleSwitchTabs: (nextActive: boolean) => void;
}

export const DiscoverTabs = ({
  tabsRef,
  activeDiscoverTab,
  currentTabsWidthRef,
  firstBtnRef,
  secondBtnRef,
  setActiveDiscoverTab,
  handleSwitchTabs,
}: Props) => {
  return (
    <div
      ref={tabsRef}
      className={`${styles.tabs} ${!activeDiscoverTab ? styles.isActive : ""}`}
      style={
        {
          "--lineX": `${currentTabsWidthRef.current}px`,
        } as React.CSSProperties
      }
    >
      <button
        ref={firstBtnRef}
        onClick={() => {
          setActiveDiscoverTab(false);
          handleSwitchTabs(false);
        }}
      >
        <FontAwesomeIcon icon={faFire} className={styles.tabIcon} />
        <span className={styles.tabName}>Popular</span>
        <span className={styles.tabDot} />
      </button>
      <button
        ref={secondBtnRef}
        onClick={() => {
          setActiveDiscoverTab(true);
          handleSwitchTabs(true);
        }}
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} className={styles.tabIcon} />
        <span className={styles.tabName}>Search</span>
        <span className={styles.tabDot} />
      </button>
    </div>
  );
};
