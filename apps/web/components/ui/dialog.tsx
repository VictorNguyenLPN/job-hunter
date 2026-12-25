import { X } from "@/components/ui/icons";
import { useId, type ReactNode, type RefObject } from "react";
import { IconButton } from "./icon-button";

export function Dialog({
  dialogRef,
  title,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  children: ReactNode;
}) {
  const titleId = useId();
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="workspace-panel backdrop:bg-foreground/30 fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto p-(--panel-padding)"
    >
      <div className="border-border mb-(--cell-padding) flex items-center justify-between gap-2 border-b pb-(--row-padding)">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>
        <IconButton
          label="Đóng"
          icon={X}
          onClick={() => dialogRef.current?.close()}
        />
      </div>
      {children}
    </dialog>
  );
}
