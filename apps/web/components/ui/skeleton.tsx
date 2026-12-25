import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export function Skeleton({ className }: { className: string }) {
  return (
    <span
      className={cn("skeleton block max-w-full shrink-0 rounded-md", className)}
    />
  );
}

// Keep the full line box so changes to text size also resize the placeholder.
export function Line({ className }: { className: string }) {
  return (
    <span className={cn("flex h-[1lh] max-w-full items-center", className)}>
      <Skeleton className="h-[0.65em] w-full rounded-sm" />
    </span>
  );
}

// Let the browser wrap public sample text at the same width as the loaded copy.
export function SkeletonText({ children }: { children: string }) {
  return <span className="skeleton skeleton-text">{children}</span>;
}

// Reserve the same width as the action when a toolbar wraps on a small screen.
export function SkeletonButton({
  children,
  icon = false,
  outline = false,
}: {
  children: string;
  icon?: boolean;
  outline?: boolean;
}) {
  return (
    <Button
      asChild
      variant="ghost"
      className={cn(
        "skeleton text-transparent",
        outline && "border border-transparent",
      )}
    >
      <span>
        {icon && <span className="size-(--icon-size) shrink-0" />}
        {children}
      </span>
    </Button>
  );
}

export function LoadingContent({
  children,
  className = "space-y-(--workspace-gap) *:mx-auto",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-loading>
      <span role="status" className="sr-only">
        Đang tải…
      </span>
      <div aria-busy="true" inert aria-hidden="true" className={className}>
        {children}
      </div>
    </div>
  );
}
