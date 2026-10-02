import { useState } from "react";
import styles from "../shared/AuthShared.module.css";
import { AuthHeader } from "@/components/auth/AuthHeader/AuthHeader";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { AuthLinks } from "@/components/auth/AuthLinks/AuthLinks";
import { Button } from "@/components/ui/Button/Button";
import { Loader } from "@/components/ui/Loader/Loader";
import { resendVerify } from "@/api/auth";
import { useEmailStore } from "@/store/authFlow/useEmailStore";
import { handleApiError } from "@/utils/apiErrorHandler";

export const AuthVerifyPendingSection = () => {
  const email = useEmailStore((state) => state.email);
  const [isLoading, setIsLoading] = useState(false);
  const [hasEmailBeenSent, setHasEmailBeenSent] = useState(false);

  const handleResendVerify = async () => {
    if (hasEmailBeenSent) return;
    setIsLoading(true);
    try {
      await resendVerify(email);
      setHasEmailBeenSent(true);
    } catch (err) {
      handleApiError(err);
    }
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <Loader />}
      <div className={styles.authSection}>
        <AuthHeader>Hayo</AuthHeader>
        <AuthHeading size="size2xl">You're all set!</AuthHeading>
        <p>
          We've sent an email to {email}. Please check your email to verify your
          account.
        </p>
        <Button disabled={hasEmailBeenSent} onClick={handleResendVerify}>
          Resend Email
        </Button>
        <AuthLinks />
      </div>
    </>
  );
};
