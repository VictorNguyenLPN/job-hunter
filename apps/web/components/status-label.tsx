import type { ReactNode } from "react";

const tones = {
  neutral: "bg-info text-info-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
};

export function StatusLabel({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`inline-flex w-fit rounded-sm px-2 py-1 text-xs ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
