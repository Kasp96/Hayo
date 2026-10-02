import { ReactNode } from "react";
import styles from "./Separator.module.css";

interface Props {
  children: ReactNode;
}

export const Separator = ({ children }: Props) => {
  return (
    <div className={styles.separator}>
      <span>{children}</span>
    </div>
  );
};
