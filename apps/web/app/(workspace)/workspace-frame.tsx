import type { ReactNode } from "react";

export function WorkspaceFrame({
  sidebar,
  children,
}: {
  sidebar: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-svh grid-cols-1 items-start md:grid-cols-[auto_minmax(0,1fr)] print:block print:min-h-0">
      <a
        href="#workspace-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-30 focus:rounded-lg focus:bg-background focus:p-3"
      >
        Đến nội dung chính
      </a>
      {sidebar}
      <main
        tabIndex={-1}
        id="workspace-main"
        className="mx-auto w-full min-w-0 max-w-(--brand-content-max) space-y-(--workspace-gap) px-4 pb-(--section-gap) *:mx-auto md:px-6 md:pb-(--workspace-gap) lg:px-12 print:space-y-0 print:p-0"
      >
        {children}
      </main>
    </div>
  );
}
