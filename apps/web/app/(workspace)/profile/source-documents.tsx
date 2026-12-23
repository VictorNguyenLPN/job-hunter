"use client";

import { Download, Upload } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  documentLimitMiB,
  documentTitleLimit,
  type SourceDocument,
} from "@/lib/profile-fields";
import { MutationFeedback, useProfileMutation } from "./profile-mutation";

const documentsPath = "/api/profile/documents";

function DocumentRow({ document }: { document: SourceDocument }) {
  const { pending, feedback, mutate } = useProfileMutation();
  const path = `${documentsPath}/${document.id}`;

  async function rename(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = new FormData(event.currentTarget).get("title");
    await mutate(
      path,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      },
      "Đã đổi tên tài liệu.",
    );
  }

  async function remove() {
    if (window.confirm(`Xóa tài liệu “${document.title}”?`)) {
      await mutate(path, { method: "DELETE" }, "Đã xóa tài liệu.");
    }
  }

  return (
    <li className="space-y-2 py-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1 basis-48">
          <p className="text-sm font-semibold break-words">{document.title}</p>
          {document.filename !== document.title && (
            <p className="text-muted-foreground text-xs break-words">
              {document.filename}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <a
              href={`${path}/download`}
              aria-label={`Tải xuống ${document.title}`}
              download
            >
              <Download aria-hidden="true" /> Tải xuống
            </a>
          </Button>
          <Button
            variant="ghost"
            className="text-destructive"
            aria-label={`Xóa ${document.title}`}
            disabled={pending}
            onClick={remove}
          >
            Xóa
          </Button>
        </div>
      </div>
      <details>
        <summary className="inline-flex min-h-11 cursor-pointer items-center rounded-sm text-sm underline underline-offset-4">
          Đổi tên
        </summary>
        <form
          className="flex flex-wrap items-end gap-2 pb-2"
          method="post"
          onSubmit={rename}
        >
          <div className="max-w-sm min-w-0 flex-1 basis-48 space-y-2">
            <Label htmlFor={`title-${document.id}`}>Tên tài liệu</Label>
            <Input
              id={`title-${document.id}`}
              name="title"
              defaultValue={document.title}
              required
              maxLength={documentTitleLimit}
            />
          </div>
          <Button variant="outline" type="submit" disabled={pending}>
            Lưu tên
          </Button>
        </form>
      </details>
      {pending && (
        <p role="status" className="text-muted-foreground text-sm">
          Đang xử lý tài liệu…
        </p>
      )}
      <MutationFeedback feedback={feedback} />
    </li>
  );
}

export function SourceDocuments({
  documents,
  hasProfile,
}: {
  documents: SourceDocument[];
  hasProfile: boolean;
}) {
  const { pending, feedback, mutate } = useProfileMutation();

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (
      await mutate(
        documentsPath,
        { method: "POST", body: new FormData(form) },
        "Đã tải tài liệu lên.",
      )
    ) {
      form.reset();
    }
  }

  return (
    <section className="max-w-3xl space-y-4" aria-labelledby="sources-heading">
      <h2 id="sources-heading" className="text-xl font-semibold">
        Tài liệu nguồn
      </h2>
      {hasProfile ? (
        <form
          className="bg-muted space-y-3 rounded-lg p-4"
          method="post"
          encType="multipart/form-data"
          onSubmit={upload}
        >
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-0 flex-1 basis-48 space-y-2">
              <Label htmlFor="source-file">Chọn tệp</Label>
              <Input
                id="source-file"
                name="file"
                type="file"
                accept=".pdf,.txt,.md"
                required
                aria-describedby="source-limits"
              />
            </div>
            <Button type="submit" disabled={pending}>
              <Upload aria-hidden="true" />{" "}
              {pending ? "Đang tải lên…" : "Tải lên"}
            </Button>
          </div>
          <p id="source-limits" className="text-muted-foreground text-sm">
            PDF, TXT hoặc Markdown. Tối đa {documentLimitMiB} MB mỗi tệp.
          </p>
          <MutationFeedback feedback={feedback} />
        </form>
      ) : (
        <p className="text-muted-foreground text-sm">
          Lưu hồ sơ để tải tài liệu lên.
        </p>
      )}
      {documents.length > 0 ? (
        <ul className="border-border divide-border divide-y border-y">
          {documents.map((document) => (
            <DocumentRow key={document.id} document={document} />
          ))}
        </ul>
      ) : (
        hasProfile && (
          <p className="text-muted-foreground text-sm">
            Hồ sơ chưa có tài liệu nguồn.
          </p>
        )
      )}
    </section>
  );
}
