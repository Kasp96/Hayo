import { jwtDecode } from "jwt-decode";
import { refreshToken } from "@/api/refreshToken";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { ApiError } from "./apiError";

let refreshPromise: Promise<string> | null = null;

export const __resetRefreshPromise = () => {
  refreshPromise = null;
};

export const ensureValidToken = async (): Promise<string> => {
  const { token, myUserId, setToken, clearToken } = useAuthStore.getState();

  if (!token) {
    clearToken();
    throw new Error("No token");
  }

  const { exp } = jwtDecode(token);
  if (!exp) throw new Error("Token has no expiration");
  const now = Math.floor(Date.now() / 1000);

  if (now < exp) {
    return token;
  }

  if (!refreshPromise) {
    refreshPromise = refreshToken(myUserId)
      .then((data) => {
        if (!data?.accessToken) {
          clearToken();
          throw new ApiError("Refresh failed");
        }
        setToken(data.accessToken);
        return data.accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};
