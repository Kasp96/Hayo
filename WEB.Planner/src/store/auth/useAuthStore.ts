import { create } from "zustand";
import { jwtDecode } from "jwt-decode";

interface AuthStore {
  token: string | null;
  myUserId: string | null;
  setToken: (newToken: string) => void;
  clearToken: () => void;
}

const decodeUserId = (token: string | null): string | null => {
  try {
    return token ? (jwtDecode(token).sub ?? null) : null;
  } catch {
    return null;
  }
};

export const useAuthStore = create<AuthStore>((set) => {
  const initialToken = localStorage.getItem("token");

  return {
    token: initialToken,
    myUserId: decodeUserId(initialToken),

    setToken: (newToken) => {
      localStorage.setItem("token", newToken);

      set({
        token: newToken,
        myUserId: decodeUserId(newToken),
      });
    },

    clearToken: () => {
      localStorage.removeItem("token");
      set({ token: null, myUserId: null });
    },
  };
});
