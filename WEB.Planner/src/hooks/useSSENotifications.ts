import { useEffect } from "react";
import { BACK_END_URL, endpoints } from "@/constants/api";
import { useAuthStore } from "@/store/auth/useAuthStore";
import { handleApiError } from "@/utils/apiErrorHandler";
import { useQueryClient } from "@tanstack/react-query";

export const useSSENotifications = () => {
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!token) return;

    const eventSource = new EventSource(
      `${BACK_END_URL}/${endpoints.notifications}/stream?access_token=${encodeURIComponent(token)}`,
    );

    eventSource.onmessage = async () => {
      try {
        queryClient.invalidateQueries({ queryKey: ["notifications"] });
      } catch (err) {
        handleApiError(err);
      }
    };

    eventSource.onerror = (err) => {
      console.error("SSE error:", err);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [token]);
};
