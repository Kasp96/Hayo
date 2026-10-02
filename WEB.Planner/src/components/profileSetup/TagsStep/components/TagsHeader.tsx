import React from "react";
import styles from "./TagsHeader.module.css";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";

interface Props {
  children: React.ReactNode;
}

export const TagsHeader = ({ children }: Props) => {
  return (
    <>
      <div className={styles.heroIcon}>
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      </div>
      <AuthHeading size="sizeLg">What do you enjoy?</AuthHeading>
      {children}
    </>
  );
};
