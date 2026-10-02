import { useQuery } from "@tanstack/react-query";
import { profileOverviewQuery } from "@/queries/profileOverviewQueries";

export const useProfileOverview = (
  userId: string | undefined,
  isOpen: boolean,
) => {
  const {
    data: profileData,
    isPending,
    isError,
  } = useQuery({
    ...profileOverviewQuery(userId!),
    enabled: !!userId && isOpen,
  });

  return { profileData, isPending, isError };
};
