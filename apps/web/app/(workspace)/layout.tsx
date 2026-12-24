import type { ReactNode } from "react";
import { DemoWorkspace } from "@/components/demo-workspace";
import { WorkspaceSidebar } from "@/components/workspace-sidebar";
import { requireUser } from "@/lib/auth";
import { WorkspaceFrame } from "./workspace-frame";

export default async function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireUser();

  return (
    <WorkspaceFrame sidebar={<WorkspaceSidebar user={user} />}>
      <DemoWorkspace key={user.id} accountId={user.id}>
        {children}
      </DemoWorkspace>
    </WorkspaceFrame>
  );
}
