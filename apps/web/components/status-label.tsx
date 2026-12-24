import { Check, CircleAlert, Clock3, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const tones = {
  neutral: "text-muted-foreground",
  success: "text-success-foreground",
  warning: "text-warning-foreground",
  error: "text-destructive",
};

export function StatusLabel({
  children,
  tone = "neutral",
  icon: Icon = tone === "success"
    ? Check
    : tone === "warning" || tone === "error"
      ? CircleAlert
      : Clock3,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  icon?: LucideIcon;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-medium ${tones[tone]}`}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {children}
    </span>
  );
}
