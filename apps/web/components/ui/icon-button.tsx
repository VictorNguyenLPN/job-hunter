import type { AppIcon } from "@/components/ui/icons";
import type { ComponentProps } from "react";
import { Button } from "./button";

export function IconButton({
  label,
  icon: Icon,
  variant = "ghost",
  ...props
}: Omit<ComponentProps<typeof Button>, "children" | "size"> & {
  label: string;
  icon: AppIcon;
}) {
  return (
    <Button
      size="icon"
      variant={variant}
      aria-label={label}
      title={label}
      {...props}
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}
