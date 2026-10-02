import { ruleBookingsQuery } from "@/queries/calendarsQueries";
import { useQuery } from "@tanstack/react-query";

interface Props {
  calendarId: string | null;
  ruleId: string | null;
}

export const useRuleBookings = ({ calendarId, ruleId }: Props) => {
  const { data: bookingRules } = useQuery({
    ...ruleBookingsQuery(calendarId, ruleId),
  });

  return { bookingRules };
};
