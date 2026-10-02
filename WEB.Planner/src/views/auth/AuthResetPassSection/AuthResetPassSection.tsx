import styles from "../shared/AuthShared.module.css";
import { AuthPasswordSuccess } from "../AuthPasswordSuccessSection/AuthPasswordSuccessSection";
import { Header } from "@/components/ui/Header/Header";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { AuthLinks } from "@/components/auth/AuthLinks/AuthLinks";
import { Button } from "@/components/ui/Button/Button";
import { Loader } from "@/components/ui/Loader/Loader";
import { AuthPasswordStrength } from "@/components/auth/AuthPasswordStrength/AuthPasswordStrength";
import { useAuthResetPassLogic } from "./useAuthResetPassLogic";

export const AuthResetPassSection = () => {
  const {
    pass,
    setPass,
    confirmPass,
    setConfirmPass,
    isPasswordChanged,
    handleResetPass,
    checkPassStrength,
    errors,
    setErrors,
    passStrength,
    isLoading,
  } = useAuthResetPassLogic();

  return isPasswordChanged ? (
    <AuthPasswordSuccess />
  ) : (
    <>
      {isLoading && <Loader />}
      <div className={styles.passSection}>
        <Header />
        <AuthHeading size="size3xl">Reset Password</AuthHeading>
        <form onSubmit={handleResetPass}>
          <div className={styles.wrapper}>
            <label htmlFor="password"></label>
            <input
              className={errors.pass.visible ? styles.error : ""}
              onChange={(e) => {
                setErrors((prev) => ({
                  ...prev,
                  pass: { text: "", visible: false },
                  confirmPass: { text: "", visible: false },
                }));
                setPass(e.target.value);
                checkPassStrength(e.target.value);
              }}
              id="password"
              type="password"
              placeholder="New Password"
              value={pass}
            />
            {errors.pass.visible && (
              <p className={styles.errorText}> {errors.pass.text}</p>
            )}
          </div>
          <AuthPasswordStrength {...passStrength} />
          <div className={styles.wrapper}>
            <label htmlFor="confirmPassword"></label>
            <input
              className={errors.confirmPass.visible ? styles.error : ""}
              onChange={(e) => {
                setErrors((prev) => ({
                  ...prev,
                  pass: { text: "", visible: false },
                  confirmPass: { text: "", visible: false },
                }));
                setConfirmPass(e.target.value);
              }}
              id="confirmPassword"
              type="password"
              placeholder="Confirm New Password"
              value={confirmPass}
            />
            {errors.confirmPass.visible && (
              <p className={styles.errorText}> {errors.confirmPass.text}</p>
            )}
          </div>
          <Button fullWidth>Set Password</Button>
          <AuthLinks secondLinkHidden />
        </form>
      </div>
    </>
  );
};
