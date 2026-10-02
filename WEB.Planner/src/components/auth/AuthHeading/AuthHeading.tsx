import { ReactNode } from "react";
import styles from "./AuthHeading.module.css";
import { SIZE_CLASS } from "@/constants/ui";

interface Props {
  children: ReactNode;
  size?: keyof typeof SIZE_CLASS;
}

export const AuthHeading = ({ children, size }: Props) => {
  return (
    <h1 className={`${styles.heading} ${size ? styles[SIZE_CLASS[size]] : ""}`}>
      {children}
    </h1>
  );
};
