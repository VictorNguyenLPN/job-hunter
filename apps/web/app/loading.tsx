"use client";

import { usePathname } from "next/navigation";
import { BrandLink } from "@/components/brand-link";
import { Line, Skeleton } from "@/components/ui/skeleton";
import AuthLayout from "./(auth)/layout";
import AuthLoading from "./(auth)/loading";
import WorkspaceLoading from "./(workspace)/loading";
import { WorkspaceFrame } from "./(workspace)/workspace-frame";

function SidebarLoading({ settings }: { settings: boolean }) {
  return (
    <aside
      aria-hidden="true"
      inert
      className="border-border bg-sidebar sticky top-0 hidden h-svh w-72 flex-col gap-(--field-gap) border-r px-2 py-(--row-padding) md:flex"
    >
      <div className="flex h-(--control-height) items-center justify-between px-(--control-padding)">
        {settings ? (
          <Line className="w-28 text-sm" />
        ) : (
          <BrandLink variant="wordmark" />
        )}
        <Skeleton className="size-(--icon-size-lg)" />
      </div>
      <div className="space-y-(--component-gap)">
        {(settings ? [4, 3] : [4]).map((count, index) => (
          <div key={index}>
            {settings && (
              <Line className="mb-1 ml-(--control-padding) w-16 text-xs" />
            )}
            <div className="space-y-(--nav-gap)">
              {Array.from({ length: count }, (_, row) => (
                <div
                  key={row}
                  className="flex min-h-(--control-height) items-center gap-(--control-padding) py-(--row-padding) pl-(--control-padding)"
                >
                  <Skeleton className="size-(--icon-size-lg)" />
                  <Line className="w-24 text-sm leading-5" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-border mt-auto flex items-center gap-(--control-padding) border-t px-2 pt-(--field-gap)">
        <Skeleton className="size-8 rounded-full" />
        <div className="flex min-h-(--control-height) flex-1 flex-col justify-center">
          <Line className="w-24 text-sm" />
          <Line className="w-32 text-xs" />
        </div>
        <Skeleton className="size-6 rounded-full" />
      </div>
    </aside>
  );
}

export default function InitialLoading() {
  const path = usePathname();
  if (path === "/sign-in" || path === "/sign-up") {
    return (
      <AuthLayout>
        <AuthLoading />
      </AuthLayout>
    );
  }
  return (
    <WorkspaceFrame
      sidebar={<SidebarLoading settings={path.startsWith("/settings")} />}
    >
      <WorkspaceLoading />
    </WorkspaceFrame>
  );
}
