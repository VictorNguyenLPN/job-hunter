import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { requireUser } from "@/lib/auth";
import { listDocuments, readProfile } from "@/lib/profile-data";
import { ProfileEditor } from "./profile-editor";
import { ProfileSources } from "./source-documents";

export const metadata: Metadata = { title: "Hồ sơ" };

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const user = await requireUser();
  const { edit } = await searchParams;
  const [profile, documents] = await Promise.all([
    readProfile(user.id),
    listDocuments(user.id),
  ]);
  return (
    <div className="max-w-3xl space-y-(--workspace-gap)">
      <PageHeading title="Hồ sơ" />
      <ProfileEditor
        key={user.id}
        profile={profile}
        accountName={user.name}
        startEditing={edit === "1"}
      />
      <ProfileSources documents={documents} hasProfile={Boolean(profile)} />
    </div>
  );
}
