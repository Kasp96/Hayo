import { logout } from "@/api/logout";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { handleApiError } from "@/utils/apiErrorHandler";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

export const useAccountActionsLogic = () => {
  const { clearToken } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      handleApiError(err);
    } finally {
      clearToken();
      queryClient.clear();
      navigate("/");
    }
  };

  return { handleLogout };
};
