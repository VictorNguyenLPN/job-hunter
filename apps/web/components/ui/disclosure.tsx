import { ChevronDown, type LucideIcon } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

export function Disclosure({
  title,
  icon: Icon,
  children,
  id,
}: {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (!id) return;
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
      <summary className="hover:bg-muted/60 -mx-(--row-padding) flex min-h-(--control-height) cursor-pointer list-none items-center gap-(--control-padding) rounded-lg p-(--row-padding) text-sm font-medium [&::-webkit-details-marker]:hidden">
        <Icon
          className="text-muted-foreground size-4 shrink-0"
          aria-hidden="true"
        />
        <span className="flex-1">{title}</span>
        <ChevronDown
          className="text-muted-foreground size-4 shrink-0 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="space-y-(--row-padding) pt-1 pb-(--cell-padding) text-sm break-words">
        {children}
      </div>
    </details>
  );
}
