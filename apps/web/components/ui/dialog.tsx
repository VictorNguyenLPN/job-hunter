import { X } from "lucide-react";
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
      className="bg-card text-card-foreground border-border backdrop:bg-foreground/30 fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg border p-4 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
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
