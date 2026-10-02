import styles from "./AuthSocials.module.css";
import { Loader } from "../../ui/Loader/Loader";
import GOOGLE_LOGO from "@/assets/google-logo.svg";
import FACEBOOK_LOGO from "@/assets/facebook-logo.svg";
import { useAuthSocialsLogic } from "./useAuthSocialsLogic";

export const AuthSocials = () => {
  const { handleOauth2Login, isLoading } = useAuthSocialsLogic();

  return (
    <>
      {isLoading && <Loader />}
      <div className={styles.socials}>
        <img
          onClick={handleOauth2Login}
          data-provider="google"
          src={GOOGLE_LOGO}
          alt="google logo"
        />
        <img
          onClick={handleOauth2Login}
          data-provider="facebook"
          src={FACEBOOK_LOGO}
          alt="facebook logo"
        />
      </div>
    </>
  );
};
