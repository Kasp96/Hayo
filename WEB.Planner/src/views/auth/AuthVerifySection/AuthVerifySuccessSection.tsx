import { useEffect } from "react";
import styles from "../shared/AuthShared.module.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthSuccessMessage } from "../shared/AuthSuccessMessage";
import { verify } from "@/api/auth";
import { handleApiError } from "@/utils/apiErrorHandler";

export const AuthVerifySuccessSection = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");
  const uid = searchParams.get("uid");

  useEffect(() => {
    if (!token || !uid) {
      navigate("/not-found");
    }

    const runVerification = async () => {
      try {
        await verify(uid!, token!);
      } catch (err) {
        handleApiError(err);
      }
    };

    if (uid && token) {
      runVerification();
    }
  }, [uid, token, navigate]);

  return (
    <div className={styles.authSection}>
      <AuthSuccessMessage
        description="Your email has been confirmed.
      Time to get moving and meet new people!"
        buttonLink="/"
        buttonText="Log In"
      />
    </div>
  );
};
