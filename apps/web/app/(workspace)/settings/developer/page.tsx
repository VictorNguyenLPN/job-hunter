import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { AgentSettings } from "./agent-settings";

export const metadata: Metadata = { title: "Nhà phát triển" };

export default async function DeveloperSettingsPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-8">
      <PageHeading
        title="Nhà phát triển"
        description="Chọn mô hình ngôn ngữ và công cụ tìm kiếm cho cấu hình agent mẫu."
      />
      <AgentSettings />
    </div>
  );
}
