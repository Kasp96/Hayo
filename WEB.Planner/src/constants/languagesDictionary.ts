import { Language } from "@/types/languages.types";

export const buildLanguageDictionary = (
  languages: Language[],
): Record<string, string> =>
  Object.fromEntries(languages.map((l) => [l.code, l.name]));

export const codeToFlag = (code: string): string =>
  [...code.toUpperCase()]
    .map((c) => String.fromCodePoint(c.charCodeAt(0) + 0x1f1a5))
    .join("");
