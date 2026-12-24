import type { ComponentProps } from "react";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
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
    <div className="settings-field">
      <div className="min-w-0 space-y-1">
        <Label htmlFor={id}>{label}</Label>
        {description && (
          <p
            id={`${id}-description`}
            className="text-muted-foreground text-sm text-pretty"
          >
            {description}
          </p>
        )}
      </div>
      <Select
        id={id}
        aria-describedby={description ? `${id}-description` : undefined}
        className={cn("bg-muted/30 border-input/90", className)}
        {...props}
      />
    </div>
  );
}
