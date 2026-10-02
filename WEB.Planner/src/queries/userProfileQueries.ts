import { getUserProfile } from "@/api/userProfile";
import { queryOptions } from "@tanstack/react-query";

export const userProfileQuery = () =>
  queryOptions({
    queryFn: () => getUserProfile(),
    queryKey: ["profile"],
    retry: 1,
    retryDelay: 5000,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
