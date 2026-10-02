import { userCalendarsQuery } from "@/queries/calendarsQueries";
import { useQuery } from "@tanstack/react-query";

interface Props {
  userId: string | undefined;
}

export const useUserCalendar = ({ userId }: Props) => {
  const { data: userCalendars } = useQuery({
    ...userCalendarsQuery(userId ?? ""),
  });

  return { userCalendars };
};
