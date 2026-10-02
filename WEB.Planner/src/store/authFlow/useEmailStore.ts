import { create } from "zustand";

interface EmailStore {
  email: string;
  setEmail: (newEmail: string) => void;
  clearEmail: () => void;
}

export const useEmailStore = create<EmailStore>((set) => ({
  email: "",
  setEmail: (newEmail) => set({ email: newEmail }),
  clearEmail: () => set({ email: "" }),
}));
