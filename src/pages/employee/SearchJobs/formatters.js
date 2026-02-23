export const timeAgo = (dateString) => {
  if (!dateString) return "Date unavailable";
  try {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "Invalid date";
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diffInSeconds < 0) return "In the future";
    if (diffInSeconds < 5) return "Just now";
    const intervals = [
      { label: "year", seconds: 31536000 },
      { label: "month", seconds: 2592000 },
      { label: "week", seconds: 604800 },
      { label: "day", seconds: 86400 },
      { label: "hour", seconds: 3600 },
      { label: "minute", seconds: 60 },
    ];
    for (const interval of intervals) {
      const count = Math.floor(diffInSeconds / interval.seconds);
      if (count >= 1)
        return `${count} ${interval.label}${count !== 1 ? "s" : ""} ago`;
    }
    return `${diffInSeconds} second${diffInSeconds !== 1 ? "s" : ""} ago`;
  } catch (error) {
    console.error("Error parsing date in timeAgo:", error);
    return "Date error";
  }
};
