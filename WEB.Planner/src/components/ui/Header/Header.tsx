import styles from "./Header.module.css";
import LOGO_TINY from "@/assets/logoTiny.png";

interface Props {
  scrollable?: boolean;
}

export const Header = ({ scrollable }: Props) => {
  return (
    <div
      className={
        scrollable ? `${styles.header} ${styles.tagsStepFlow}` : styles.header
      }
    >
      <img src={LOGO_TINY} alt="app logo" />
      <h2>Hayo</h2>
    </div>
  );
};
