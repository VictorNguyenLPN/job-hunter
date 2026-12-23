import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { AppearanceSettings } from "./appearance-settings";

export const metadata: Metadata = { title: "Giao diện" };

export default async function AppearanceSettingsPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-8">
      <PageHeading
        title="Giao diện"
        description="Tùy chỉnh cách Job Hunter hiển thị trên trình duyệt này."
      />
      <AppearanceSettings />
    </div>
  );
}
