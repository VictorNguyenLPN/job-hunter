import Image from "next/image";
import Link from "next/link";

export function BrandLink({
  variant = "logo",
  onNavigate,
}: {
  variant?: "logo" | "wordmark";
  onNavigate?: () => void;
}) {
  const dimensions =
    variant === "wordmark"
      ? { width: 310, height: 54 }
      : { width: 424, height: 104 };

  return (
    <Link
      href="/"
      aria-label="Job Hunter"
      onNavigate={onNavigate}
      className="flex min-h-(--control-height) w-fit min-w-0 max-w-full items-center rounded-sm"
    >
      <span
        className={
          variant === "wordmark"
            ? "w-36 max-w-full"
            : "w-(--brand-logo-width-compact) max-w-full md:w-(--brand-logo-width)"
        }
      >
        <Image
          src={`/brand/${variant}.svg`}
          alt=""
          {...dimensions}
          className="h-auto w-full dark:hidden"
        />
        <Image
          src={`/brand/${variant}-dark.svg`}
          alt=""
          {...dimensions}
          className="hidden h-auto w-full dark:block"
        />
      </span>
    </Link>
  );
}
