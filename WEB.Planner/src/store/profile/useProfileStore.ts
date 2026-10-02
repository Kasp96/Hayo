import { create } from "zustand";

export interface ProfileState {
  birthDate: string;
  firstName: string;
  file: (File | null)[];
  gender: number | null;
  cityName: string;
  cityId: string;
  latitude: number | null;
  longitude: number | null;
}

interface ProfileStore extends ProfileState {
  setField: (key: keyof ProfileState, value: unknown) => void;
  setFields: (fields: Partial<ProfileState>) => void;
  setFile: (index: number, file: File | null) => void;
}

export const useProfileStore = create<ProfileStore>((set) => ({
  birthDate: "",
  firstName: "",
  file: [null],
  gender: null,
  cityName: "",
  cityId: "",
  latitude: null,
  longitude: null,

  setField: (key, value) => set({ [key]: value } as Partial<ProfileStore>),
  setFields: (fields) => set(fields as Partial<ProfileStore>),
  setFile: (index, file) =>
    set((state) => ({
      file: state.file.map((p, i) => (i === index ? file : p)),
    })),
}));
