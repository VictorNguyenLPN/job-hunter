import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "@/components/ui/icons";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { listDocuments } from "@/lib/profile-data";
import { documentHref, isSourceFilename } from "@/lib/profile-fields";
import { DocumentWorkspace } from "./document-workspace";

export const metadata = { title: "Tài liệu hồ sơ" };

export default async function DocumentPage({
  params,
  searchParams,
}: PageProps<"/profile/[filename]">) {
  const user = await requireUser();
  const { filename: segment } = await params;
  // Next encodes dynamic segments. Decode once so literal percent signs survive.
  const filename = decodeURIComponent(segment);
  const { id } = await searchParams;
  if (!isSourceFilename(filename)) notFound();
  const documents = await listDocuments(user.id, filename);
  const document =
    id === undefined ? documents[0] : documents.find((item) => item.id === id);
  if (!document) notFound();

  return (
    <div className="min-w-0 space-y-(--workspace-gap)">
      <PageHeading title="Tài liệu" />
      {id === undefined && documents.length > 1 ? (
        <section className="workspace-panel space-y-(--row-padding) p-(--panel-padding)">
          <Button asChild variant="ghost">
            <Link href="/profile">
              <ArrowLeft aria-hidden="true" /> Hồ sơ
            </Link>
          </Button>
          <h2 className="wrap-anywhere font-semibold">
            Chọn tài liệu {filename}
          </h2>
          {documents.map((item, index) => (
            <Link
              key={item.id}
              href={documentHref(filename, item.id)}
              prefetch={false}
              className="hover:bg-muted block rounded-lg p-(--row-padding) wrap-anywhere"
            >
              {index + 1}. {item.title}
            </Link>
          ))}
        </section>
      ) : (
        <DocumentWorkspace key={document.id} document={document} />
      )}
    </div>
  );
}
