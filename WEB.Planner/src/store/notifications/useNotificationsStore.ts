import { create } from "zustand";
import { GetNotificationsItems } from "@/types/notifications.types";

export interface NotificationsStore {
  newNotifications: GetNotificationsItems[];
  prependNotification: (n: GetNotificationsItems) => void;
  clearNotifications: () => void;
}

export const useNotificationsStore = create<NotificationsStore>((set) => ({
  newNotifications: [],

  prependNotification: (n) =>
    set((state) => ({
      newNotifications: [n, ...state.newNotifications],
    })),

  clearNotifications: () => set({ newNotifications: [] }),
}));
``;
