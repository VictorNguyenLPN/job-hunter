import {
  defaultAvatarGridSize,
  generateDefaultAvatar,
} from "@/lib/default-avatar";
import { cn } from "@/lib/utils";

const tracks = `repeat(${defaultAvatarGridSize}, minmax(0, 1fr))`;

export function DefaultAvatar({
  accountId,
  className,
}: {
  accountId: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "border-border grid size-8 shrink-0 overflow-hidden rounded-full border",
        className,
      )}
      style={{ gridTemplateColumns: tracks, gridTemplateRows: tracks }}
    >
      {generateDefaultAvatar(accountId).map((color, index) => (
        <span key={index} style={{ backgroundColor: color }} />
      ))}
    </span>
  );
}
