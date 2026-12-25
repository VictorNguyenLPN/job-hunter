import { X } from "@/components/ui/icons";
import { useId, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { IconButton } from "./icon-button";

export function Dialog({
  dialogRef,
  title,
  onClose,
  className,
  busy = false,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  onClose?: () => void;
  className?: string;
  busy?: boolean;
  children: ReactNode;
}) {
  const titleId = useId();
  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(event) => {
        if (busy) event.preventDefault();
      }}
      aria-labelledby={titleId}
      className={cn(
        "workspace-panel backdrop:bg-foreground/30 fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto p-(--panel-padding)",
        className,
      )}
    >
      <div className="border-border mb-(--cell-padding) flex items-center justify-between gap-2 border-b pb-(--row-padding)">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>
        <IconButton
          label="Đóng"
          icon={X}
          disabled={busy}
          onClick={() => dialogRef.current?.close()}
        />
      </div>
      {children}
    </dialog>
  );
}
