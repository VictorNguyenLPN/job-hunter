import type { ComponentProps } from "react";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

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
    <div className="border-border grid gap-3 border-b py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] sm:items-center">
      <div className="min-w-0 space-y-1">
        <Label htmlFor={id}>{label}</Label>
        {description && (
          <p id={`${id}-description`} className="text-muted-foreground text-sm">
            {description}
          </p>
        )}
      </div>
      <Select
        id={id}
        aria-describedby={description ? `${id}-description` : undefined}
        className={className}
        {...props}
      />
    </div>
  );
}
