import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import styles from "../LocationStep.module.css";

export const LocationHeader = () => {
  return (
    <>
      <div className={styles.iconCircle}>
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      </div>

      <AuthHeading size="size26">Where are you located?</AuthHeading>
      <p className={styles.subtitle}>
        We'll use this to find activities and people near you
      </p>
    </>
  );
};
