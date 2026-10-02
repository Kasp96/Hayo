import { BaseTag } from "@/types";
import { create } from "zustand";

export interface FiltersState {
  minAge: number;
  maxAge: number;
  distance: number;
  genders: number[];
  tags: BaseTag[];
}

export interface FiltersStore extends FiltersState {
  setField: <K extends keyof FiltersState>(
    key: K,
    value: FiltersState[K],
  ) => void;
  reset: () => void;
}

export const useFiltersStore = create<FiltersStore>((set) => ({
  minAge: 15,
  maxAge: 100,
  distance: 50,
  genders: [0, 1, 2],
  tags: [],

  setField: (key, value) => set({ [key]: value } as Partial<FiltersState>),
  reset: () =>
    set({
      minAge: 15,
      maxAge: 100,
      distance: 50,
      genders: [0, 1, 2],
      tags: [],
    }),
}));
