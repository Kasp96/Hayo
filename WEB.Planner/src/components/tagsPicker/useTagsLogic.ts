import { useEffect, useState } from "react";
import {
  postUserTags,
  deleteUserTags,
  patchUserTags,
} from "@/api/tags";
import { LEVELS } from "@/constants/levels";
import { BaseTag, UserTagDetailed } from "@/types";
import { LevelsType } from "@/constants/levels";
import { handleApiError } from "@/utils/apiErrorHandler";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { tagsQuery } from "@/queries/tagsQueries";
import { baseTagsQuery } from "@/queries/baseTagsQueries";

interface SelectedTag extends BaseTag {
  isLevelRequired: boolean;
}

export interface SelectedTagInList {
  id: string;
  name: string;
  level?: string;
  levelValue?: number;
  levelLabel?: string;
}

export const useTagsLogic = () => {
  const [inputValue, setInputValue] = useState<string>("");
  const [limit, setLimit] = useState<number>(15);
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  const [filteredTags, setFilteredTags] = useState<BaseTag[]>([]);
  const [isModalShown, setIsModalShown] = useState<boolean>(false);
  const [selectedTag, setSelectedTag] = useState<SelectedTag | null>(null);
  const [selectedTags, setSelectedTags] = useState<SelectedTagInList[]>([]);
  const [isShowMoreBtnShown, setIsShowMoreBtnShown] = useState<boolean>(true);
  const [mapTagsId, setMapTagsId] = useState<Record<string, string>>({});
  const isQueryEnabled = inputValue.length > 1 || inputValue.length === 0;
  const queryClient = useQueryClient();

  const { data: baseTags, isPending } = useQuery({
    ...baseTagsQuery(inputValue, limit),
    enabled: isQueryEnabled,
  });

  const loadingFinal = isQueryEnabled && isPending;

  useEffect(() => {
    if (!baseTags) return;

    const mappedTagsIds = selectedTags.map((item) => item.id);

    const nonClickedTags = baseTags.items.filter(
      (item) => !mappedTagsIds.includes(item.id),
    );

    const limitedTags = nonClickedTags.slice(0, 10);

    setSuggestedTags(limitedTags.map((i) => i.name));
    setFilteredTags(limitedTags);
    setIsShowMoreBtnShown(baseTags.items.length >= limit);
  }, [baseTags, limit, selectedTags]);

  const { data: userTags, error } = useQuery({
    ...tagsQuery(),
  });

  useEffect(() => {
    if (!userTags || !baseTags) return;

    const newMapTagsId: Record<string, string> = {};

    const newSelectedTags = userTags.map((tag) => {
      const levelEntry = LEVELS.find((l) => l.value === tag.level);

      const baseTag = baseTags.items.find((b) => b.name === tag.name);

      if (!baseTag) {
        newMapTagsId[tag.id] = tag.id;

        return {
          id: tag.id,
          name: tag.name ?? "",
          ...(levelEntry && {
            levelValue: tag.level,
            levelLabel: levelEntry.label,
          }),
        };
      }

      const baseTagId = baseTag.id;
      newMapTagsId[baseTagId] = tag.id;

      if (!baseTag.isLevelRequired)
        return {
          id: baseTagId,
          name: tag.name ?? "",
        };

      return {
        id: baseTagId,
        name: tag.name ?? "",
        levelValue: tag.level,
        levelLabel: levelEntry?.label,
      };
    });

    setMapTagsId(newMapTagsId);
    setSelectedTags(newSelectedTags);
  }, [userTags, baseTags]);

  useEffect(() => {
    if (error) {
      handleApiError(error);
    }
  }, [error]);

  const handleShowMoreTags = () => setLimit((prevLimit) => prevLimit + 1);

  const sendUserTags = useMutation({
    mutationFn: ({ baseTagId, level }: { baseTagId: string; level?: number }) =>
      postUserTags(baseTagId, level),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userTags"] });
    },

    onError: handleApiError,
  });

  const patchMutation = useMutation({
    mutationFn: ({ userTagId, value }: { userTagId: string; value: number }) =>
      patchUserTags(userTagId, Number(value)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userTags"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (userTagId: string) => deleteUserTags(userTagId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userTags"] });
    },

    onMutate: (userTagId: string) => {
      const previousTags = queryClient.getQueryData<UserTagDetailed[]>([
        "userTags",
      ]);

      const updatedTags = previousTags?.filter((tag) => tag.id !== userTagId);
      queryClient.setQueryData(["userTags"], updatedTags);
      return { previousTags };
    },

    onError: (err, _, context) => {
      handleApiError(err);

      if (context?.previousTags) {
        queryClient.setQueryData(["userTags"], context.previousTags);
      }
    },
  });

  const handleDeleteTag = (baseTagId: string) => {
    const userTagId = mapTagsId[baseTagId];

    if (!userTagId) return;

    deleteMutation.mutate(userTagId);
  };

  const handleSelectTag = (tag: string | BaseTag) => {
    const foundTag =
      typeof tag === "string" ? filteredTags.find((t) => t.name === tag) : tag;
    if (!foundTag) return;

    const isTagAlreadySelected = selectedTags.some((t) => t.id === foundTag.id);
    if (isTagAlreadySelected) {
      return;
    }

    setSelectedTag({
      id: foundTag.id,
      name: foundTag.name,
      isLevelRequired: foundTag.isLevelRequired,
    });
    if (!foundTag.isLevelRequired) {
      setSelectedTags((prev) => [
        ...prev,
        { id: foundTag.id, name: foundTag.name, level: "" },
      ]);
      setLimit((prev) => prev + 1);
      sendUserTags.mutate({ baseTagId: foundTag.id });
    } else {
      setIsModalShown(true);
    }
    setInputValue("");
  };

  const handleSelectLevel = async (selectedLevel: LevelsType) => {
    if (selectedTag) {
      const tagId = selectedTag.id;
      const { value, label } = selectedLevel;

      setSelectedTags((prev) =>
        prev.some((tag) => tag.id === tagId)
          ? prev.map((tag) =>
              tag.id === tagId
                ? { ...tag, levelValue: value, levelLabel: label }
                : tag,
            )
          : [
              ...prev,
              {
                id: tagId,
                name: selectedTag.name,
                levelValue: value,
                levelLabel: label,
              },
            ],
      );

      const method = mapTagsId[tagId] ? "PATCH" : "POST";

      if (method === "POST") {
        sendUserTags.mutate({ baseTagId: tagId, level: Number(value) });
      } else {
        const userTagId = mapTagsId[tagId];

        patchMutation.mutate({ userTagId, value });
      }
      setSelectedTag(null);
      setIsModalShown(false);
    }
  };

  const handleEditTag = (id: string) => {
    const foundTag = selectedTags.find((item) => item.id === id);
    if (!foundTag) return;
    setIsModalShown(true);
    setSelectedTag({
      id: foundTag.id,
      name: foundTag.name,
      isLevelRequired: true,
    });
  };

  return {
    inputValue,
    setInputValue,
    suggestedTags,
    filteredTags,
    isPending: loadingFinal,
    handleShowMoreTags,
    handleSelectTag,
    isModalShown,
    setIsModalShown,
    handleSelectLevel,
    selectedTag,
    selectedTags,
    handleDeleteTag,
    handleEditTag,
    isShowMoreBtnShown,
  };
};
