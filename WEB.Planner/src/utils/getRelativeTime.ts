export const getRelativeTime = (dateStr: string | null): string => {
  if (!dateStr) return "";

  const now = new Date();
  const date = new Date(dateStr);

  const nowDay = new Date(now).setHours(0, 0, 0, 0);
  const dateDay = new Date(date).setHours(0, 0, 0, 0);
  const diffDays = Math.round((nowDay - dateDay) / (1000 * 60 * 60 * 24));
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${diffWeeks} week${diffWeeks > 1 ? "s" : ""} ago`;
  if (diffMonths <= 6)
    return `${diffMonths} month${diffMonths > 1 ? "s" : ""} ago`;
  return "Over 6 months ago";
};
