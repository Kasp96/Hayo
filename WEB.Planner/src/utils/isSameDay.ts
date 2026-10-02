import { Dayjs } from "dayjs";

export const isSameDay = (day: Dayjs, secondDay: Dayjs | null) => {
  if (day.isSame(secondDay, "day")) {
    return true;
  }
  return false;
};
