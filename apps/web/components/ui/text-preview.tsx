import { ChevronDown } from "@/components/ui/icons";
import type { ReactNode } from "react";

export function TextPreview({ children }: { children: ReactNode }) {
  return (
    <details className="group min-w-0 flex-1">
      <summary className="flex min-h-(--control-height) cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
        {children}
        <ChevronDown
          aria-hidden="true"
          className="text-muted-foreground shrink-0 group-open:rotate-180"
        />
      </summary>
    </details>
  );
}
