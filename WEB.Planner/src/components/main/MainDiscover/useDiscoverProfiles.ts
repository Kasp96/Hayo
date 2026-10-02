import { useEffect, useState } from "react";
import { getAllProfiles } from "@/api/userProfile";
import { ProfileItem } from "@/types";
import { useFiltersStore } from "@/store/filters/useFiltersStore";
import { filterUsersByFilters } from "./userFilters";
import { handleApiError } from "@/utils/apiErrorHandler";

interface Props {
  activeDiscoverTab: boolean;
}

export const useDiscoverProfiles = ({ activeDiscoverTab }: Props) => {
  const { minAge, maxAge, distance, genders, tags } = useFiltersStore();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [usersData, setUsersData] = useState<ProfileItem[]>([]);

  const filters = filterUsersByFilters(usersData, {
    minAge,
    maxAge,
    distance,
    genders,
    tags,
  });
  const filteredUsersData = activeDiscoverTab ? filters : usersData;

  useEffect(() => {
    loadAllProfiles();
  }, []);

  const loadAllProfiles = async () => {
    try {
      const data = await getAllProfiles(0);
      setUsersData(data.items);
    } catch (err) {
      handleApiError(err)
    }
    setIsLoading(false);
  };

  return { isLoading, filteredUsersData };
};
