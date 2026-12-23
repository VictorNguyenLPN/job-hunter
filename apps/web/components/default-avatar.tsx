import {
  defaultAvatarGridSize,
  generateDefaultAvatar,
} from "@/lib/default-avatar";

const tracks = `repeat(${defaultAvatarGridSize}, minmax(0, 1fr))`;

export function DefaultAvatar({ accountId }: { accountId: string }) {
  return (
    <span
      aria-hidden="true"
      className="border-border grid size-8 shrink-0 overflow-hidden rounded-full border"
      style={{ gridTemplateColumns: tracks, gridTemplateRows: tracks }}
    >
      {generateDefaultAvatar(accountId).map((color, index) => (
        <span key={index} style={{ backgroundColor: color }} />
      ))}
    </span>
  );
}
