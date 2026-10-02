import { getNotifications, getNotificationCount } from "@/api/notifications";
import { queryOptions } from "@tanstack/react-query";

export const notificationsQuery = () =>
  queryOptions({
    queryFn: async () => {
      const [countRes, notificationsRes] = await Promise.all([
        getNotificationCount(),
        getNotifications(),
      ]);

      return {
        count: countRes.count,
        notifications: notificationsRes.items,
      };
    },
    queryKey: ["notifications"],
  });
