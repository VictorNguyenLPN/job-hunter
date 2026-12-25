import type { Application } from "./demo-workflow";

const dayMs = 86_400_000;
const period = 365;

export function activityLevel(count: number) {
  return Math.min(4, Math.ceil(count / 10));
}

// Group timestamps by the Vietnamese calendar day, independent of the server timezone.
function calendarDay(timestamp: number) {
  return Math.floor((timestamp + 7 * 3_600_000) / dayMs);
}

export function accountActivity(
  rows: Pick<Application, "status" | "sentAt">[],
  now: number,
) {
  const start = calendarDay(now) - period + 1;
  const counts = Array<number>(period).fill(0);
  for (const { status, sentAt } of rows) {
    if (status !== "sent" || sentAt === undefined) continue;
    const index = calendarDay(sentAt) - start;
    if (index >= 0 && index < period) counts[index]++;
  }

  let total = 0;
  let activeDays = 0;
  let currentStreak = 0;
  let longestStreak = 0;
  const days = counts.map((count, index) => {
    total += count;
    if (count) activeDays++;
    currentStreak = count ? currentStreak + 1 : 0;
    longestStreak = Math.max(longestStreak, currentStreak);
    const date = new Date((start + index) * dayMs);
    return { date, count, index, weekday: (date.getUTCDay() + 6) % 7 };
  });

  const weeks = [];
  for (let i = 0; i < days.length;) {
    const end = i + 7 - days[i].weekday;
    weeks.push(days.slice(i, end));
    i = end;
  }
  return {
    days,
    weeks,
    total,
    peak: Math.max(...counts),
    activeDays,
    longestStreak,
    currentStreak,
  };
}
