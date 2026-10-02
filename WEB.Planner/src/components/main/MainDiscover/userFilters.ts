import { FiltersState } from "@/store/filters/useFiltersStore";
import { ProfileItem } from "@/types";

export const filterUsersByFilters = (
  users: ProfileItem[],
  { minAge, maxAge, distance, genders, tags }: FiltersState,
) => {
  return users
    .filter((a) => a.age >= minAge && a.age <= maxAge)
    .filter((d) => d.distanceInKilometers <= distance)
    .filter((g) => genders.includes(g.gender))
    .filter(
      (t) =>
        tags.length === 0 ||
        t.tags.some((tag) => tags.some((f) => f.id === tag.baseTagId)),
    );
};
