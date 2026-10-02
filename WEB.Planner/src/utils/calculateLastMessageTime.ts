import { getRelativeTime } from "./getRelativeTime";

export const calculateLastMessageTime = (lastMessageAt: string | null) => {
  if (!lastMessageAt) return;

  const now = new Date();
  const messageDate = new Date(lastMessageAt);
  const nowCopy = new Date(now);
  const msgDateCopy = new Date(messageDate);

  if (nowCopy.setHours(0, 0, 0, 0) === msgDateCopy.setHours(0, 0, 0, 0)) {
    return messageDate.toLocaleTimeString([], {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
    });
  } else {
    return getRelativeTime(lastMessageAt);
  }
};
