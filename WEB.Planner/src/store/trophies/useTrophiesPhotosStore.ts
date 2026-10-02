import { create } from "zustand";


interface TrophiesPhotosStore {
  files: (File | null)[];
  setFile: (index: number, file: File | null) => void;
  clearFiles: () => void;
}

export const useTrophiesPhotosStore = create<TrophiesPhotosStore>((set) => ({
  files: [null, null, null],

  setFile: (index, file) =>
    set((state) => ({
      files: state.files.map((p, i) => (i === index ? file : p)),
    })),
  clearFiles: () =>
    set(() => ({
      files: [null, null, null],
    })),
}));
