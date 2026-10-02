import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleApiError } from "@/utils/apiErrorHandler";
import { notificationsQuery } from "@/queries/notificationsQueries";

export const useNotificationsLogic = () => {
  const { data, error } = useQuery(notificationsQuery());

  useEffect(() => {
    if (error) {
      handleApiError(error);
    }
  }, [error]);

  return {
    count: data?.count ?? 0,
    notifications: data?.notifications ?? [],
  };
};
