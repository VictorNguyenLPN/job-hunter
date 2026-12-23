import type { ReactNode } from "react";
import { BrandLink } from "@/components/brand-link";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto grid min-h-svh w-full max-w-(--brand-content-max) grid-rows-[auto_1fr] px-4 md:px-6 lg:px-12">
      <header className="flex items-center justify-between gap-4 py-4 sm:py-5">
        <BrandLink variant="wordmark" />
        <ThemeToggle />
      </header>
      <div className="mx-auto flex w-full max-w-[25rem] flex-col gap-6 pt-10 pb-10 sm:justify-center sm:pt-8 sm:pb-20">
        {children}
      </div>
    </main>
  );
}
