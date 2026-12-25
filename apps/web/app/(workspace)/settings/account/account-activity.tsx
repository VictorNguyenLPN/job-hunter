"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { useDemo } from "@/components/demo-workspace";
import { accountActivity, activityLevel } from "@/lib/account-activity";
import { useDesktopHover } from "@/lib/use-desktop-hover";
import { cn } from "@/lib/utils";

const levels = [
  "bg-muted",
  "bg-success-foreground/25",
  "bg-success-foreground/50",
  "bg-success-foreground/75",
  "bg-success-foreground",
];
export const activityLabels = {
  total: "Hồ sơ đã gửi",
  peak: "Cao nhất/ngày",
  activeDays: "Ngày có gửi",
  longestStreak: "Chuỗi dài nhất",
  currentStreak: "Chuỗi hiện tại",
};
const dateFormat = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export function AccountActivity({ now }: { now: number }) {
  const { rows } = useDemo();
  const activity = accountActivity(rows, now);
  const { days, weeks } = activity;
  const last = days.length - 1;
  const [selected, setSelected] = useState(last);
  const [hovered, setHovered] = useState<number>();
  const canHover = useDesktopHover();
  const current = days[hovered ?? selected];

  useEffect(() => {
    if (!canHover) setHovered(undefined);
  }, [canHover]);
  const stats = [
    { label: activityLabels.total, value: activity.total },
    { label: activityLabels.peak, value: activity.peak },
    { label: activityLabels.activeDays, value: activity.activeDays },
    {
      label: activityLabels.longestStreak,
      value: activity.longestStreak + " ngày",
    },
    {
      label: activityLabels.currentStreak,
      value: activity.currentStreak + " ngày",
    },
  ];

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, number> = {
      ArrowLeft: selected - 7,
      ArrowRight: selected + 7,
      ArrowUp: selected - 1,
      ArrowDown: selected + 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = Math.max(0, Math.min(last, next));
    event.currentTarget
      .querySelector<HTMLButtonElement>(`[data-day="${index}"]`)
      ?.focus();
  }

  return (
    <section
      aria-labelledby="activity-heading"
      className="space-y-(--component-gap)"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="activity-heading" className="text-xl font-semibold">
          Hoạt động trong năm qua
        </h2>
        <span className="text-muted-foreground text-xs">Dữ liệu mẫu</span>
      </div>
      <dl className="grid grid-cols-6 gap-2 @2xl:grid-cols-5">
        {stats.map(({ label, value }, index) => (
          <div
            key={label}
            className={cn(
              "bg-muted/60 flex flex-col-reverse justify-end gap-1 rounded-lg p-(--field-gap) @sm:p-(--control-padding) @2xl:col-span-1",
              index < 2 ? "col-span-3" : "col-span-2",
            )}
          >
            <dt className="text-muted-foreground text-xs text-balance">
              {label}
            </dt>
            <dd className="text-base font-semibold tabular-nums @sm:text-lg">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <figure
        data-picture
        aria-label="Hồ sơ đã gửi theo ngày trong 365 ngày qua"
        className="space-y-3"
      >
        <div
          role="group"
          aria-label="Chọn ngày để xem số hồ sơ đã gửi"
          onKeyDown={navigate}
          onPointerLeave={() => setHovered(undefined)}
          className="grid grid-cols-[repeat(27,minmax(0,1fr))] gap-x-0.5 gap-y-3 @xl:grid-cols-[repeat(53,minmax(0,1fr))] @xl:gap-x-[3px]"
        >
          {weeks.map((week, column) => {
            const month = week.find(({ date }) => date.getUTCDate() === 1);
            return (
              <div
                key={column}
                className="relative grid grid-rows-7 gap-0.5 pt-6 @xl:gap-[3px]"
              >
                {month && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "text-muted-foreground absolute top-0 text-xs whitespace-nowrap",
                      column === weeks.length - 1 ? "right-0" : "left-0",
                      column >= 25 &&
                        column < 27 &&
                        "@max-xl:right-0 @max-xl:left-auto",
                    )}
                  >
                    T{month.date.getUTCMonth() + 1}
                  </span>
                )}
                {week.map(({ date, count, index, weekday }) => (
                  <button
                    key={index}
                    type="button"
                    data-day={index}
                    tabIndex={selected === index ? 0 : -1}
                    aria-pressed={selected === index}
                    aria-label={`${dateFormat.format(date)} · ${count} hồ sơ đã gửi`}
                    onPointerEnter={(event) => {
                      if (canHover && event.pointerType === "mouse")
                        setHovered(index);
                    }}
                    onFocus={() => {
                      setHovered(undefined);
                      setSelected(index);
                    }}
                    onClick={() => setSelected(index)}
                    style={{ gridRowStart: weekday + 1 }}
                    className={cn(
                      "aspect-square w-full cursor-pointer rounded-[2px] focus-visible:outline-offset-1",
                      levels[activityLevel(count)],
                      current.index === index && "ring-1 ring-ring",
                    )}
                  />
                ))}
              </div>
            );
          })}
        </div>
        <figcaption className="text-muted-foreground flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="tabular-nums">
            {dateFormat.format(current.date)} · {current.count} hồ sơ đã gửi
          </span>
          <span
            className="flex items-center gap-1"
            role="img"
            aria-label="Số hồ sơ gửi mỗi ngày từ nhạt đến đậm: 0, 1 đến 10, 11 đến 20, 21 đến 30, từ 31 trở lên"
          >
            {levels.map((color) => (
              <span key={color} className={cn("size-3 rounded-[2px]", color)} />
            ))}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
