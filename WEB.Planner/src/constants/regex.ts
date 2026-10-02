export interface PassStrengthType {
  strength: string;
  color: string;
  width: string;
}

export const PASSWORD_REGEX = {
  weak: /^.{1,}$/,
  medium: /^(?=.{9,})(?=.*[\d@$!%*?&]).*$/,
  strong: /^(?=.{10,})(?=.*\d)(?=.*[@$!%*?&]).*$/,
} as const;
export const passStrengthArr: PassStrengthType[] = [
  { strength: "", color: "var(--clr-transparent)", width: "0%" },
  { strength: "Weak", color: "var(--clr-red-500)", width: "30%" },
  { strength: "Medium", color: "var(--clr-amber-500)", width: "50%" },
  { strength: "Strong", color: "var(--clr-green-500)", width: "80%" },
];
