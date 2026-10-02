import { ReactNode } from "react";
import styles from "./TrophiesLayout.module.css";
import { TrophiesBackground } from "../../components/main/MainTrophies/components/TrophiesBackground/TrophiesBackground";

interface Props {
  children: ReactNode;
}

export const TrophiesLayout = ({ children }: Props) => {
  return (
    <div className={styles.layout}>
      <TrophiesBackground />
      {children}
    </div>
  );
};
