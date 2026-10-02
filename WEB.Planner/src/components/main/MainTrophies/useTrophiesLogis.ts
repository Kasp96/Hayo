import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { deleteTrophies, postTrophies, putTrophies } from "@/api/trophies";
import { PostTrophyRequest, PutTrophyRequest, BaseTag, Trophy } from "@/types";
import { handleApiError } from "@/utils/apiErrorHandler";
import { trophiesQuery } from "@/queries/trophiesQueries";
import { VIEWS } from "@/constants/mainSections";

interface Props {
  selectedSport: Trophy | null;
  setSelectedSport: (sport: Trophy | null) => void;
  setView: (view: keyof typeof VIEWS) => void;
}

export const useTrophiesLogic = ({
  selectedSport,
  setSelectedSport,
  setView,
}: Props) => {
  const [isModalShown, setIsModalShown] = useState<boolean>(false);
  const [selectedTag, setSelectedTag] = useState<BaseTag | null>(null);
  const queryClient = useQueryClient();

  const {
    data: trophiesList = [],
    isPending,
    error,
  } = useQuery({
    ...trophiesQuery(),
  });

  useEffect(() => {
    if (selectedSport) {
      const sport = trophiesList.find(
        (t) => t.baseTagId === selectedSport?.baseTagId,
      );

      if ((sport && sport.trophies.length === 0) || sport === undefined) {
        setView(VIEWS.MAIN);
        setSelectedSport(null);
      }
    }
  }, [trophiesList]);

  useEffect(() => {
    if (error) {
      handleApiError(error);
    }
  }, [error]);

  const createMutation = useMutation({
    mutationFn: (request: PostTrophyRequest) => postTrophies(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trophies"] });
    },
    onError: handleApiError,
  });

  const deleteMutation = useMutation({
    mutationFn: (trophyId: string) => deleteTrophies(trophyId),

    onMutate: (trophyId: string) => {
      const previousTrophies = queryClient.getQueryData<Trophy[]>(["trophies"]);

      const updatedTrophies = (previousTrophies ?? []).map((tag) => ({
        ...tag,
        trophies: tag.trophies.filter((t) => t.id !== trophyId),
      }));
      queryClient.setQueryData(["trophies"], updatedTrophies);
      return { previousTrophies };
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trophies"] });
    },
    onError: (err, _, context) => {
      handleApiError(err);

      if (context?.previousTrophies) {
        queryClient.setQueryData(["trophies"], context.previousTrophies);
      }
    },
  });

  const editMutation = useMutation({
    mutationFn: (request: PutTrophyRequest) => putTrophies(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trophies"] });
    },
    onError: handleApiError,
  });

  const formatDatePL = (date: string) => {
    if (!date) return "";
    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year}`;
  };

  return {
    trophiesList,
    sendTrophy: createMutation.mutateAsync,
    deleteTrophy: deleteMutation.mutateAsync,
    editTrophy: editMutation.mutateAsync,
    formatDatePL,
    isPending,
    isModalShown,
    setIsModalShown,
    selectedTag,
    setSelectedTag,
  };
};
