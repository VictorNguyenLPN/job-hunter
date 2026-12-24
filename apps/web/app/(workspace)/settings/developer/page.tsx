import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { AgentSettings } from "./agent-settings";

export const metadata: Metadata = { title: "Nhà phát triển" };

export default async function DeveloperSettingsPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Nhà phát triển" />
      <AgentSettings />
    </div>
  );
}
