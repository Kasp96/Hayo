import { ReactNode } from "react";
import styles from "./AuthHeader.module.css";
import LOGO from "@/assets/hayo.png";
import { SIZE_CLASS } from "@/constants/ui";

interface Props {
  children: ReactNode;
  logoHidden?: boolean;
  size?: keyof typeof SIZE_CLASS;
  marginTop?: boolean;
  marginBottom?: boolean;
}

export const AuthHeader = ({
  logoHidden,
  children,
  size,
  marginTop,
  marginBottom,
}: Props) => {
  return (
    <div className={styles.header}>
      <img
        className={`${styles.logo} ${logoHidden ? styles.hidden : ""}`}
        src={LOGO}
        alt="app logo"
      />
      <h1
        className={`${styles.heading} ${(size && styles[SIZE_CLASS[size]]) || ""} 
         ${marginTop ? styles.marginTop : ""} ${
           marginBottom ? styles.marginBottom : ""
         }`}
      >
        {children}
      </h1>
    </div>
  );
};
