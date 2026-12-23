import type { ComponentProps } from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function SettingsSelect({
  id,
  label,
  description,
  className,
  ...props
}: ComponentProps<"select"> & {
  id: string;
  label: string;
  description?: string;
}) {
  return (
    <div className="border-border grid gap-3 border-b py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)] sm:items-center">
      <div className="min-w-0 space-y-1">
        <Label htmlFor={id}>{label}</Label>
        {description && (
          <p id={`${id}-description`} className="text-muted-foreground text-sm">
            {description}
          </p>
        )}
      </div>
      <select
        id={id}
        aria-describedby={description ? `${id}-description` : undefined}
        className={cn(
          "border-input bg-background min-h-11 w-full min-w-0 rounded-lg border px-3 text-sm",
          className,
        )}
        {...props}
      />
    </div>
  );
}
