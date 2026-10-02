export interface LevelsType {
  id: number;
  label: string;
  value: number;
}

export const LEVELS: LevelsType[] = [
  { id: 0, label: "Beginner", value: 0 },
  { id: 1, label: "Intermediate", value: 1 },
  { id: 2, label: "Advanced", value: 2 },
];
