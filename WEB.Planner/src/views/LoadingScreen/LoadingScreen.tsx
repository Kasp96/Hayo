import { useEffect } from "react";
import styles from "./LoadingScreen.module.css";
import LOGO from "@/assets/hayo.png";
import { Loader } from "@/components/ui/Loader/Loader";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { getUserProfile } from "@/api/userProfile";

export const LoadingScreen = () => {
  const navigate = useNavigate();
  const { setToken } = useAuthStore();

  useEffect(() => {
    const hash = window.location.hash;

    if (hash.startsWith("#token=")) {
      const token = hash.replace("#token=", "");
      setToken(token);

      const OAuthLogin = async () => {
        try {
          const res = await getUserProfile();
          if (res.status === 200) {
            navigate("/main", { replace: true });
          }
        } catch (err) {
          navigate("/profile-setup", { replace: true });
        }
      };
      OAuthLogin();
    }
  }, [navigate, setToken]);

  return (
    <div className={styles.section}>
      <img src={LOGO} alt="app logo" />
      <h2>Hayo</h2>
      <Loader loadingScreenLoader />
    </div>
  );
};
