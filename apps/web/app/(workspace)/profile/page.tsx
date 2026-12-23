import { ChevronDown, FileText } from "lucide-react";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { StatusLabel } from "@/components/status-label";
import { requireUser } from "@/lib/auth";
import { demoFacts } from "@/lib/demo-data";
import { listDocuments, readProfile } from "@/lib/profile-data";
import { ProfileEditor } from "./profile-editor";
import { SourceDocuments } from "./source-documents";

export const metadata: Metadata = { title: "Hồ sơ" };

export default async function ProfilePage() {
  const user = await requireUser();
  const [profile, documents] = await Promise.all([
    readProfile(user.id),
    listDocuments(user.id),
  ]);

  return (
    <>
      <PageHeading
        title="Hồ sơ"
        description="Cập nhật thông tin cá nhân và quản lý tài liệu nguồn của bạn."
      />
      <ProfileEditor key={user.id} profile={profile} accountName={user.name} />
      <SourceDocuments documents={documents} hasProfile={Boolean(profile)} />
      <section aria-labelledby="facts-heading" className="space-y-4">
        <h2 id="facts-heading" className="text-xl font-semibold">
          Thông tin hồ sơ mẫu
        </h2>
        <div className="divide-border border-border divide-y border-y">
          {demoFacts.map((fact) => (
            <details key={fact.id} id={fact.id} className="group scroll-mt-4">
              <summary className="hover:bg-muted flex min-h-16 cursor-pointer list-none flex-wrap items-center gap-3 px-3 py-3 [&::-webkit-details-marker]:hidden">
                <FileText
                  aria-hidden="true"
                  className="text-muted-foreground size-5 shrink-0"
                />
                <span className="flex-1 basis-32 space-y-1">
                  <span className="block text-sm font-semibold">
                    {fact.title}
                  </span>
                  <span className="text-muted-foreground block text-xs">
                    {fact.source}
                  </span>
                </span>
                <StatusLabel tone={fact.confirmed ? "success" : "warning"}>
                  {fact.confirmed ? "Đã xác nhận" : "Cần xác minh"}
                </StatusLabel>
                <ChevronDown
                  aria-hidden="true"
                  className="text-muted-foreground size-4 shrink-0 group-open:rotate-180"
                />
              </summary>
              <div className="px-3 pt-1 pb-4 sm:pl-11">
                <blockquote className="border-accent-foreground text-muted-foreground max-w-2xl border-l-2 pl-3 text-sm/6">
                  {fact.excerpt}
                </blockquote>
                {!fact.confirmed && (
                  <p className="mt-3 text-sm font-medium">
                    Bạn phụ trách phần việc nào trong nhóm?
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
