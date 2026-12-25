import { requireUser } from "@/lib/auth";
import { Trash2 } from "@/components/ui/icons";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Thùng rác" };

export default async function TrashSettingsPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Thùng rác" />
      <div className="workspace-panel grid justify-items-center gap-(--row-padding) px-(--panel-padding) py-[calc(var(--cell-padding)+1.5rem)] text-center">
        <Trash2
          aria-hidden="true"
          className="text-muted-foreground size-(--icon-size-xl)"
        />
        <p className="text-muted-foreground text-sm">Chưa có mục đã xóa.</p>
      </div>
    </div>
  );
}
