import { queryOptions } from "@tanstack/react-query";
import { getSubscriptions } from "@/api/subscriptions";

export const subscriptionsQuery = () =>
  queryOptions({
    queryFn: () => getSubscriptions(true),
    queryKey: ["subscriptions"],
    retry: 1,
    staleTime: 60 * 60 * 1000, 
    gcTime: 30 * 60 * 1000,    
  });
