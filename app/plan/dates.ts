// Dates are stored as YYYY-MM-DD and read as local calendar days
function parseDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// "2026-11-03" -> "Nov 3"
export function formatDate(value: string) {
  return parseDate(value).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function daysLeftText(deadline: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((parseDate(deadline).getTime() - today.getTime()) / 86400000);
  if (days < 0) return "Deadline passed";
  return days === 1 ? "1 day left" : `${days} days left`;
}
