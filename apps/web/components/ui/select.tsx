import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "border-input bg-background min-h-11 w-full min-w-0 rounded-lg border px-2 text-sm sm:px-3",
        className,
      )}
      {...props}
    />
  );
}
