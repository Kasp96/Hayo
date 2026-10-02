import styles from "../shared/AuthShared.module.css";
import { AuthSuccessMessage } from "../shared/AuthSuccessMessage";

export const AuthPasswordSuccess = () => {
  return (
    <div className={styles.authSection}>
      <AuthSuccessMessage
        title="🎉 Password Changed!"
        description="You can now log in with your new password."
        buttonLink="/"
        buttonText="Go back to Login"
      />
    </div>
  );
};
