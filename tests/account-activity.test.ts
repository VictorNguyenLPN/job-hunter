import { expect, it } from "vitest";
import {
  accountActivity,
  activityLevel,
} from "../apps/web/lib/account-activity";
import { demoFacts, demoJobs } from "../apps/web/lib/demo-data";
import {
  approve,
  cancel,
  createApplication,
  deliver,
} from "../apps/web/lib/demo-workflow";

it("groups daily sends into ten-application bands and caps the darkest shade", () => {
  const counts = [0, 1, 10, 11, 20, 21, 30, 31, 100];
  expect(counts.map(activityLevel)).toEqual([0, 1, 1, 2, 2, 3, 3, 4, 4]);
});

it("counts successful sends only, using the delivery day in Vietnam", () => {
  const beforeMidnight = Date.UTC(2026, 11, 31, 16, 59);
  const afterMidnight = beforeMidnight + 60_000;
  const queued = approve(
    createApplication(demoJobs[0]),
    demoFacts,
    true,
    beforeMidnight,
  );
  const sent = deliver(queued, 1, demoFacts, true, afterMidnight);
  const activity = accountActivity(
    [
      sent,
      queued,
      cancel(queued),
      deliver(queued, 1, demoFacts, false, afterMidnight),
      { status: "failed", sentAt: afterMidnight },
      { status: "unknown", sentAt: afterMidnight },
    ],
    afterMidnight,
  );

  expect(activity.total).toBe(1);
  expect(activity.days.at(-1)?.date.toISOString()).toBe(
    "2027-01-01T00:00:00.000Z",
  );
  expect(activity.days.at(-1)?.count).toBe(1);
});

it("groups multiple sends per day and resets the current streak after an idle day", () => {
  const today = Date.UTC(2026, 11, 24);
  const rows = [365, 364, 3, 2, 1, 1, 0, -1].map((ago) => ({
    status: "sent" as const,
    sentAt: today - ago * 86_400_000,
  }));
  const activity = accountActivity(rows, today);
  expect(activity).toMatchObject({
    total: 6,
    activeDays: 5,
    peak: 2,
    longestStreak: 4,
    currentStreak: 4,
  });
  expect(activity.weeks.flat()).toEqual(activity.days);
  expect(activity.days).toHaveLength(365);
  expect(accountActivity(rows, today + 2 * 86_400_000).currentStreak).toBe(0);
  expect(accountActivity([], today)).toMatchObject({
    total: 0,
    activeDays: 0,
    peak: 0,
    longestStreak: 0,
    currentStreak: 0,
  });
});
