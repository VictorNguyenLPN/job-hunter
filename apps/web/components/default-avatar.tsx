import Image from "next/image";
import {
  defaultAvatarGridSize,
  generateDefaultAvatar,
} from "@/lib/default-avatar";
import { cn } from "@/lib/utils";

const tracks = `repeat(${defaultAvatarGridSize}, minmax(0, 1fr))`;

export function AccountAvatar({
  accountId,
  image,
  className,
}: {
  accountId: string;
  image: string | null;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "border-border grid size-8 shrink-0 overflow-hidden rounded-full border",
        className,
      )}
      style={
        image
          ? undefined
          : { gridTemplateColumns: tracks, gridTemplateRows: tracks }
      }
    >
      {image ? (
        <Image
          src={image}
          alt=""
          width={256}
          height={256}
          unoptimized
          className="size-full object-cover"
        />
      ) : (
        generateDefaultAvatar(accountId).map((color, index) => (
          <span key={index} style={{ backgroundColor: color }} />
        ))
      )}
    </span>
  );
}
