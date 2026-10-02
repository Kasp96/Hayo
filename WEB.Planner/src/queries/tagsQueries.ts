import { getUserTags } from "@/api/tags";
import { queryOptions } from "@tanstack/react-query";

export const tagsQuery = () =>
  queryOptions({
    queryFn: () => getUserTags(),
    queryKey: ["userTags"],
    retry: 1,
    retryDelay: 5000,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
