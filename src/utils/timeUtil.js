import { format } from "date-fns";

export function formatLogTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();

  const isSameMinute =
    date.getHours() === now.getHours() &&
    date.getMinutes() === now.getMinutes();

  if (isSameMinute) return "Just now";

  return format(date, "MMM d, yyyy 'at' h:mm a");
}
