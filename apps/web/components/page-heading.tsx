import type { ReactNode } from "react";
import { MobileMenuButton } from "@/components/workspace-sidebar";

export function PageHeading({
  title,
  description,
  action,
  toolbar,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  toolbar?: ReactNode;
}) {
  return (
    <header className="@container">
      <div className="border-border grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-y-(--field-gap) border-b py-(--field-gap)">
        <MobileMenuButton />
        <h1 className="col-start-2 row-start-1 flex min-h-(--control-height) items-center justify-center text-center text-base font-medium tracking-normal">
          {title}
        </h1>
        {action && (
          <div className="col-start-3 row-start-1 justify-self-end">
            {action}
          </div>
        )}
        {toolbar && (
          <div className="col-span-3 row-start-2 @2xl:col-span-1 @2xl:col-start-3 @2xl:row-start-1 @2xl:justify-self-end">
            {toolbar}
          </div>
        )}
      </div>
      {description && (
        <p className="text-muted-foreground mx-auto mt-(--cell-padding) max-w-xl text-center text-sm text-pretty">
          {description}
        </p>
      )}
    </header>
  );
}
