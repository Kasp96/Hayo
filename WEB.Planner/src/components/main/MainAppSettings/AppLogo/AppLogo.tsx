import styles from "./AppLogo.module.css";
import LOGO from "@/assets/logoSmall.png";

export const AppLogo = () => {
  return (
    <div className={styles.section}>
      <img src={LOGO} alt="app logo" />
      <p>Version 0.69.997.2137</p>
      <p>Match. Meet. Repeat.</p>
    </div>
  );
};
