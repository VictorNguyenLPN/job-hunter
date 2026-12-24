import type { ReactNode } from "react";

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
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-0 space-y-2">
        <h1>{title}</h1>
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
