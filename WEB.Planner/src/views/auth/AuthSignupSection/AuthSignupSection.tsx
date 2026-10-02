import { useState } from "react";
import styles from "../shared/AuthShared.module.css";
import { AuthHeader } from "@/components/auth/AuthHeader/AuthHeader";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { AuthForm } from "@/components/auth/AuthForm/AuthForm";
import { Separator } from "@/components/ui/Separator/Separator";
import { AuthSocials } from "@/components/auth/AuthSocials/AuthSocials";
import { AuthVerifyPendingSection } from "../AuthVerifySection/AuthVerifyPendingSection";
import { Link } from "react-router-dom";

export const AuthSignupSection = () => {
  const [hasEmailBeenSent, setHasEmailBeenSent] = useState(false);

  return hasEmailBeenSent ? (
    <AuthVerifyPendingSection />
  ) : (
    <>
      <AuthHeader>Hayo</AuthHeader>
      <AuthHeading>Match. Meet. Repeat.</AuthHeading>
      <AuthForm
        setHasEmailBeenSent={() => setHasEmailBeenSent(true)}
        mode="register"
        showForgotPassword={false}
        confirmPass
      >
        Sign up
      </AuthForm>
      <Separator>or sign up with</Separator>
      <AuthSocials />
      <p className={styles.signUpPrompt}>
        Already have an account? <Link to="/"> Sign In</Link>
      </p>
    </>
  );
};
