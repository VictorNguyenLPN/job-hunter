import { requireUser } from "@/lib/auth";
import { Trash2 } from "lucide-react";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Thùng rác" };

export default async function TrashSettingsPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-8">
      <PageHeading
        title="Thùng rác"
        description="Xem các mục đã xóa khỏi tài khoản."
      />
      <div className="border-border grid justify-items-center gap-3 rounded-lg border px-4 py-10 text-center">
        <Trash2 aria-hidden="true" className="text-muted-foreground size-6" />
        <p className="text-muted-foreground text-sm">Chưa có mục đã xóa.</p>
      </div>
    </div>
  );
}
