import type { ReactNode } from "react";

export function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0 space-y-2">
        <h1 className="text-[1.75rem]/9 font-bold tracking-tight md:text-4xl/11">
          {title}
        </h1>
        <p className="text-muted-foreground max-w-xl text-pretty">
          {description}
        </p>
      </div>
      {action}
    </header>
  );
}
