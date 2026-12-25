import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { requireUser } from "@/lib/auth";
import { HelpPanel } from "./help-panel";

export const metadata: Metadata = { title: "Trợ giúp" };

export default async function HelpPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Trợ giúp" />
      <HelpPanel />
    </div>
  );
}
