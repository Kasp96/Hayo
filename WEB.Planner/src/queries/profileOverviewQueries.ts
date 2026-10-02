import { getProfileOverview } from "@/api/userProfile";
import { queryOptions } from "@tanstack/react-query";

export const profileOverviewQuery = (userId: string) =>
  queryOptions({
    queryFn: () => getProfileOverview(userId),
    queryKey: ["profileOverview", userId],
    retry: 5,
    retryDelay: 5000,
    staleTime: 120_000,
  });
