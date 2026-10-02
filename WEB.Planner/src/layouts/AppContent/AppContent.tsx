import { ReactNode } from "react";
import styles from "./AppContent.module.css";

interface Props {
  children: ReactNode;
}

export const AppContent = ({ children }: Props) => {
  return <div className={styles.content}>{children}</div>;
};
