import type { ReactNode } from "react";
import { MobileMenuButton } from "@/components/workspace-sidebar";

export function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 max-md:border-border max-md:border-b max-md:pb-3">
      <div className="min-w-0 space-y-2">
        <div className="flex items-center gap-2">
          <MobileMenuButton />
          <h1>{title}</h1>
        </div>
        {description && (
          <p className="text-muted-foreground max-w-xl text-pretty">
            {description}
          </p>
        )}
      </div>
      {action}
    </header>
  );
}
