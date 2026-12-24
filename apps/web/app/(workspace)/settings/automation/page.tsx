import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { requireUser } from "@/lib/auth";
import { Automation } from "./automation";

export const metadata: Metadata = { title: "Tự động hóa" };

export default async function AutomationPage() {
  await requireUser();
  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading
        title="Tự động hóa"
        description="Cài đặt mẫu được lưu trong phiên của tab này."
      />
      <Automation />
    </div>
  );
}
