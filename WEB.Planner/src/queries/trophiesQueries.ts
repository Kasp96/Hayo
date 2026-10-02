import { getTrophies } from "@/api/trophies";
import { queryOptions } from "@tanstack/react-query";

export const trophiesQuery = () =>
  queryOptions({
    queryFn: () => getTrophies(),
    queryKey: ["trophies"],
    retry: 1,
    retryDelay: 5000,
    staleTime: 10 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });
