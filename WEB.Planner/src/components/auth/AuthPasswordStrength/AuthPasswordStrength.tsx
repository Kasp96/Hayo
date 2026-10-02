import { PassStrengthType } from "@/constants/regex";
import styles from "./AuthPasswordStrength.module.css";

export const AuthPasswordStrength = ({
  strength,
  color,
  width,
}: PassStrengthType) => {
  return (
    <div className={styles.passwordStrength}>
      <div>
        <div
          style={{
            background: color,
            width: width,
          }}
        ></div>
      </div>
      <p>
        Strength: <span>{strength}</span>
      </p>
    </div>
  );
};
