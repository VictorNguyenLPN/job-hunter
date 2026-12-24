import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-(--control-height) cursor-pointer items-center justify-center gap-(--field-gap) rounded-lg px-(--button-padding) py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/85 active:bg-primary/75",
        outline:
          "border border-input bg-background hover:bg-muted active:bg-secondary",
        ghost: "hover:bg-muted active:bg-secondary",
      },
      size: {
        default: "",
        icon: "size-(--icon-button-size) min-h-(--icon-button-size) p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({
  asChild,
  className,
  variant,
  size,
  type = "button",
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (asChild) {
    return <Slot data-slot="button" className={classes} {...props} />;
  }

  return (
    <button data-slot="button" type={type} className={classes} {...props} />
  );
}
