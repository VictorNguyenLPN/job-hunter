import { ChevronDown, type LucideIcon } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

export function RowText({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <span className="min-w-0 flex-1 space-y-1 wrap-anywhere">
      <span
        className="block text-sm font-medium group-not-open:truncate"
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
    </span>
  );
}

export function DemoRow({
  id,
  icon: Icon,
  title,
  subtitle,
  status,
  children,
}: {
  id: string;
  icon: LucideIcon;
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
      <summary className="hover:bg-muted flex min-h-16 cursor-pointer list-none items-center gap-3 py-3 sm:px-3 [&::-webkit-details-marker]:hidden">
        <Icon
          aria-hidden="true"
          className="text-muted-foreground hidden size-5 shrink-0 sm:block"
        />
        <span className="flex min-w-0 flex-1 items-center gap-3">
          <RowText title={title} subtitle={subtitle} />
          <span className="shrink-0 whitespace-nowrap">{status}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className="text-muted-foreground size-4 shrink-0 group-open:rotate-180"
        />
      </summary>
      <div className="space-y-4 pb-4 sm:pr-3 sm:pl-11">{children}</div>
    </details>
  );
}
