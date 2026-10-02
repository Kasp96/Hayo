import { getLanguages } from "@/api/languages";
import { Language } from "@/types/languages.types";
import { handleApiError } from "@/utils/apiErrorHandler";
import { useEffect, useState } from "react";

export const useLanguagesLogic = () => {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  useEffect(() => {
    const loadLanguages = async () => {
      try {
        const data: Language[] = await getLanguages();
        setLanguages(data);
      } catch (err) {
        handleApiError(err)
      }
    };
    loadLanguages();
  }, []);

  const filteredSearch = languages.filter((lang) =>
    lang.name.toLowerCase().includes(inputValue.toLowerCase().trim()),
  );

  

  return { languages, inputValue, setInputValue, filteredSearch };
};
