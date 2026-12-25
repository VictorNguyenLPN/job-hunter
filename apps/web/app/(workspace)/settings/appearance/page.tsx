import { requireUser } from "@/lib/auth";
import type { Metadata } from "next";
import { AppearanceSettings } from "./appearance-settings";

export const metadata: Metadata = { title: "Giao diện" };

export default async function AppearanceSettingsPage() {
  await requireUser();

  return (
    <div className="max-w-3xl space-y-(--section-gap)">
      <AppearanceSettings />
    </div>
  );
}
