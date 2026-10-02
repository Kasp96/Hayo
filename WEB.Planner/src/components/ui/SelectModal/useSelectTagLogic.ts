import { useEffect, useState, useCallback } from "react";
import { BaseTag } from "@/types";
import { getBaseTags } from "@/api/tags";
import { handleApiError } from "@/utils/apiErrorHandler";

export const useSelectTagLogic = (selectedTag: BaseTag | null) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [limit, setLimit] = useState<number>(7);
  const [tags, setTags] = useState<BaseTag[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const loadTags = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getBaseTags(inputValue, limit);

      const nonClickedTags = data.items.filter(
        (item) => selectedTag?.id !== item.id,
      );
      setTags(nonClickedTags);
    } catch (err) {
      handleApiError(err)
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, limit, selectedTag?.id]);

  useEffect(() => {
    loadTags();
  }, [loadTags]);

  return {
    inputValue,
    setInputValue,
    tags,
    isLoading,
    setLimit,
  };
};
