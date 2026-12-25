import { ChevronDown, type AppIcon } from "@/components/ui/icons";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function RowLabel({
  icon: Icon,
  iconClassName,
  title,
  subtitle,
  status,
}: {
  icon: AppIcon;
  iconClassName: string;
  title: string;
  subtitle?: string;
  status?: ReactNode;
}) {
  return (
    <>
      <span
        className={cn("row-icon", !subtitle && "bg-transparent", iconClassName)}
      >
        <Icon aria-hidden="true" className="size-(--icon-size-lg)" />
      </span>
      <span className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 wrap-anywhere sm:gap-x-3">
        <span
          className="col-span-2 text-sm font-medium group-not-open:truncate sm:col-span-1"
          title={title}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className="text-muted-foreground block text-xs group-not-open:truncate group-open:whitespace-pre-wrap"
            title={subtitle}
          >
            {subtitle}
          </span>
        )}
        {status && (
          <span className="col-start-2 row-start-2 whitespace-nowrap sm:row-span-2 sm:row-start-1">
            {status}
          </span>
        )}
      </span>
    </>
  );
}

export function DemoRow({
  id,
  icon,
  iconClassName = "text-muted-foreground hidden sm:grid",
  title,
  subtitle,
  status,
  children,
}: {
  id: string;
  icon: AppIcon;
  iconClassName?: string;
  title: string;
  subtitle: string;
  status: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function reveal() {
      if (location.hash === "#" + id && ref.current) {
        ref.current.open = true;
        ref.current.scrollIntoView({ block: "start" });
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [id]);
  return (
    <details id={id} ref={ref} className="group scroll-mt-4">
      <summary className="hover:bg-muted/60 -mx-(--row-padding) flex min-h-(--control-height) cursor-pointer list-none items-center gap-(--field-gap) rounded-lg p-(--row-padding) sm:gap-(--control-padding) [&::-webkit-details-marker]:hidden">
        <RowLabel
          icon={icon}
          iconClassName={iconClassName}
          title={title}
          subtitle={subtitle}
          status={status}
        />
        <ChevronDown
          aria-hidden="true"
          className="text-muted-foreground shrink-0 group-open:rotate-180"
        />
      </summary>
      <div className="space-y-(--cell-padding) pt-(--row-padding) pb-(--cell-padding) sm:pl-[calc(var(--row-icon-size)+var(--control-padding))]">
        {children}
      </div>
    </details>
  );
}
