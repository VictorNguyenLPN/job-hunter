import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      data-slot="select"
      className={cn(
        "border-input bg-background w-full min-w-0 rounded-lg border text-sm",
        className,
      )}
      {...props}
    />
  );
}
