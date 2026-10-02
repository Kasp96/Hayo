import { RuleBookingResponse } from "@/types/calendars.types";
import { BookingListItem } from "./components/EventDetailsModal/components/BookingsList/BookingsList";

export const mapBookingRulesStatusToString = (
  ruleBooking: RuleBookingResponse[],
): BookingListItem[] => {
  return ruleBooking.map((r) => {
    let statusLabel: BookingListItem["statusLabel"];
    let statusVariant: BookingListItem["statusVariant"];

    switch (r.status) {
      case 1:
        statusLabel = "Pending";
        statusVariant = "pending";
        break;
      case 2:
        statusLabel = "Confirmed";
        statusVariant = "confirmed";
        break;
      case 3:
        statusLabel = "Cancelled";
        statusVariant = "cancelled";
        break;
      case 4:
        statusLabel = "Declined";
        statusVariant = "default";
        break;
      default:
        statusLabel = "";
        statusVariant = "default";
    }
    return {
      ...r,
      bookedByName: r.bookedByName ?? "",
      statusLabel,
      statusVariant,
    };
  });
};
