import type { ReactNode } from "react";
import { DemoWorkspace } from "@/components/demo-workspace";
import { WorkspaceSidebar } from "@/components/workspace-sidebar";
import { requireUser } from "@/lib/auth";

export default async function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="grid min-h-svh grid-cols-1 items-start md:grid-cols-[auto_minmax(0,1fr)] print:block print:min-h-0">
      <a
        href="#workspace-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-30 focus:rounded-lg focus:bg-background focus:p-3"
      >
        Đến nội dung chính
      </a>
      <WorkspaceSidebar user={user} />
      <main
        tabIndex={-1}
        id="workspace-main"
        className="mx-auto w-full min-w-0 max-w-(--brand-content-max) space-y-5 px-4 pt-3 pb-6 *:mx-auto md:space-y-8 md:px-6 md:py-8 lg:px-12 print:space-y-0 print:p-0"
      >
        <DemoWorkspace key={user.id}>{children}</DemoWorkspace>
      </main>
    </div>
  );
}
