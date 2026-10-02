import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { refreshToken } from "@/api/refreshToken";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { getUserProfile } from "@/api/userProfile";

const checkProfile = async (navigate: ReturnType<typeof useNavigate>) => {
  try {
    await getUserProfile();
    navigate("/main");
  } catch (err) {
    const error = err as { status?: number; title?: string };

    if (error.status === 404) {
      navigate("/profile-setup");
    } else {
      navigate("/");
    }
  }
};

export const useRefreshTokenLogic = (): { isLoading: boolean } => {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const check = async () => {
      const { token, myUserId, setToken } = useAuthStore.getState();
      const currentDate = Math.floor(Date.now() / 1000);

      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const { exp } = jwtDecode(token);
        if (!exp) throw new Error("Token has no expiration");
        if (currentDate < exp) {
          await checkProfile(navigate);
          setIsLoading(false);
        } else {
          if (!myUserId) {
            setIsLoading(false);
            navigate("/");
            return;
          }
          const data = await refreshToken(myUserId);
          if (data?.accessToken) {
            setToken(data.accessToken);
            await checkProfile(navigate);
            setIsLoading(false);
          } else {
            setIsLoading(false);
            navigate("/");
          }
        }
      } catch (err) {
        setIsLoading(false);
        navigate("/");
      }
    };
    check();
  }, [navigate]);

  return { isLoading };
};
