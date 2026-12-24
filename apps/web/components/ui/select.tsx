import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      data-slot="select"
      className={cn(
        "border-input bg-background min-h-(--control-height) w-full min-w-0 rounded-lg border px-(--control-padding) text-sm",
        className,
      )}
      {...props}
    />
  );
}
