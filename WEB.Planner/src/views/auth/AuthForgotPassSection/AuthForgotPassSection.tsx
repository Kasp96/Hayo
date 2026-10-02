import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "../shared/AuthShared.module.css";
import { forgotPass } from "@/api/auth";
import { AuthHeader } from "@/components/auth/AuthHeader/AuthHeader";
import { Button } from "@/components/ui/Button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleLeft } from "@fortawesome/free-solid-svg-icons";
import { useEmailStore } from "@/store/authFlow/useEmailStore";
import { handleApiError } from "@/utils/apiErrorHandler";

export const AuthForgotPassSection = () => {
  const { email, setEmail, clearEmail } = useEmailStore();
  const [hasEmailBeenSent, setHasEmailBeenSent] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    clearEmail();
  }, [clearEmail]);

  const handleSendLink = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email === "") {
      setError(true);
      return;
    }
    try {
      await forgotPass(email);
      setError(false);
      setHasEmailBeenSent(true);
    } catch (err) {
      handleApiError(err);
    }
    setEmail("");
  };

  return (
    <>
      <Link to="/">
        <FontAwesomeIcon className={styles.returnIcon} icon={faCircleLeft} />
      </Link>
      <div className={styles.passSection}>
        <AuthHeader size="size2xl">Forgot password</AuthHeader>
        <p className={styles.description}>
          {hasEmailBeenSent
            ? "If an account with that email exists, we’ve sent a password reset link to it."
            : "Please enter your email address to reset your password."}
        </p>

        {hasEmailBeenSent ? (
          <Button fullWidth hasExtraMargin to="/">
            Back to Sign In
          </Button>
        ) : (
          <form onSubmit={handleSendLink}>
            <label htmlFor="email"></label>
            <input
              className={error ? styles.error : ""}
              id="email"
              onChange={(e) => {
                setError(false);
                setEmail(e.target.value);
              }}
              type="email"
              placeholder="Email Address"
              value={email}
            />
            {error && (
              <p className={styles.errorText}>Email must not be empty.</p>
            )}

            <Button fullWidth>Recover Password</Button>
          </form>
        )}
      </div>
    </>
  );
};
