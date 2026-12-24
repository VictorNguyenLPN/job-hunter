import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { requireUser } from "@/lib/auth";
import { Automation } from "./automation";

export const metadata: Metadata = { title: "Tự động hóa" };

export default async function AutomationPage() {
  await requireUser();
  return (
    <div className="max-w-3xl space-y-8">
      <PageHeading
        title="Tự động hóa"
        description="Cài đặt mẫu trong phiên này."
      />
      <Automation />
    </div>
  );
}
