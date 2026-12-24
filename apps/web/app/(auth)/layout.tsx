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
      <div className="workspace-panel mx-auto my-(--workspace-gap) flex w-full max-w-[25rem] flex-col gap-(--cell-padding) self-start p-(--panel-padding) sm:self-center [&_h1]:text-center">
        {children}
      </div>
    </main>
  );
}
