import { ReactNode } from "react";
import styles from "./FormSection.module.css";

interface Props {
  label: string;
  children: ReactNode;
  className?: string;
}

export const FormSection = ({ label, children, className }: Props) => {
  return (
    <div className={`${styles.section} ${className ?? ""}`}>
      <span className={styles.sectionLabel}>{label}</span>
      {children}
    </div>
  );
};
