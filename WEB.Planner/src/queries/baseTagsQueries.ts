import { queryOptions } from "@tanstack/react-query";
import { getBaseTags } from "@/api/tags";

export const baseTagsQuery = (value: string, limit: number) =>
  queryOptions({
    queryFn: () => getBaseTags(value, limit),
    queryKey: ["baseTags", value, limit],
  });
