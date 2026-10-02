import { ReactNode } from "react";
import styles from "./AuthForm.module.css";
import { Button } from "../../ui/Button/Button";
import { Link } from "react-router-dom";
import { useAuthFormLogic } from "./useAuthFormLogic";
import { Loader } from "../../ui/Loader/Loader";

interface Props {
  children: ReactNode;
  showForgotPassword?: boolean;
  mode: "register" | "login";
  confirmPass?: boolean;
  setHasEmailBeenSent?: () => void;
}

export const AuthForm = ({
  children,
  showForgotPassword,
  mode,
  confirmPass,
  setHasEmailBeenSent,
}: Props) => {
  const {
    handleFormSubmit,
    isLoading,
    register,
    handleSubmit,
    formState: { errors },
  } = useAuthFormLogic({ mode, setHasEmailBeenSent });

  return (
    <>
      {isLoading && <Loader />}
      <form onSubmit={handleSubmit(handleFormSubmit)} className={styles.form}>
        <div>
          <label htmlFor="email"></label>
          <input
            {...register("email")}
            className={errors.email && styles.error}
            id="email"
            type="email"
            placeholder="Email Address"
          />
          {errors.email && (
            <span className={styles.errorText}>{errors.email.message}</span>
          )}
        </div>

        <div>
          <label htmlFor="password"></label>
          <input
            {...register("password")}
            className={errors.password && styles.error}
            id="password"
            type="password"
            placeholder="Password"
          />
          {errors.password && (
            <span className={styles.errorText}>{errors.password.message}</span>
          )}
        </div>
        {confirmPass && (
          <div>
            <label htmlFor="confirmPassword"></label>
            <input
              {...register("confirmPassword")}
              className={errors.confirmPassword && styles.error}
              id="confirmPassword"
              type="password"
              placeholder="Confirm Password"
            />
            {errors.confirmPassword && (
              <span className={styles.errorText}>
                {errors.confirmPassword.message}
              </span>
            )}
          </div>
        )}
        <Button type="submit" hasExtraPadding={true}>
          {children}
        </Button>
        {showForgotPassword ? (
          <Link to="/users/forgot-password">Forgot password?</Link>
        ) : (
          ""
        )}
      </form>
    </>
  );
};
