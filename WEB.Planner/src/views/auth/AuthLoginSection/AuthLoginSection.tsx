import styles from "../shared/AuthShared.module.css";
import { Link } from "react-router-dom";
import { AuthHeading } from "@/components/auth/AuthHeading/AuthHeading";
import { AuthForm } from "@/components/auth/AuthForm/AuthForm";
import { Separator } from "@/components/ui/Separator/Separator";
import { AuthSocials } from "@/components/auth/AuthSocials/AuthSocials";
import { AuthHeader } from "@/components/auth/AuthHeader/AuthHeader";

export const AuthLoginSection = () => {
  return (
    <>
      <AuthHeader>Hayo</AuthHeader>
      <AuthHeading>Match. Meet. Repeat.</AuthHeading>
      <AuthForm mode="login" showForgotPassword confirmPass={false}>
        Log In
      </AuthForm>
      <Separator>or continue with</Separator>
      <AuthSocials />
      <p className={styles.signUpPrompt}>
        Don't have an account? <Link to="/sign-up"> Sign up</Link>
      </p>
    </>
  );
};
