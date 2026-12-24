"use client";

import { Download, FileText, Pencil, Trash2, Upload } from "lucide-react";
import { RowText } from "@/components/demo-row";
import { TextPreview } from "@/components/ui/text-preview";
import { useRef, useState, type FormEvent } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { Dialog } from "@/components/ui/dialog";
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
  const [editing, setEditing] = useState(false);
  const path = `${documentsPath}/${document.id}`;

  async function rename(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = new FormData(event.currentTarget).get("title");
    const saved = await mutate(
      path,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      },
      "Đã đổi tên tài liệu.",
    );
    if (saved) setEditing(false);
  }

  async function remove() {
    if (window.confirm(`Xóa tài liệu “${document.title}”?`)) {
      await mutate(path, { method: "DELETE" }, "Đã xóa tài liệu.");
    }
  }

  return (
    <li className="space-y-2 py-3">
      <div className="flex items-center gap-2">
        <FileText
          aria-hidden="true"
          className="text-muted-foreground hidden size-5 shrink-0 sm:block"
        />
        <TextPreview>
          <RowText
            title={document.title}
            subtitle={
              document.filename !== document.title
                ? document.filename
                : undefined
            }
          />
        </TextPreview>
        <div className="flex shrink-0 items-center">
          <IconButton
            label={"Đổi tên " + document.title}
            icon={Pencil}
            aria-expanded={editing}
            onClick={() => setEditing(!editing)}
          />
          <Button asChild variant="ghost" size="icon">
            <a
              href={`${path}/download`}
              aria-label={`Tải xuống ${document.title}`}
              title="Tải xuống"
              download
            >
              <Download aria-hidden="true" />
            </a>
          </Button>
          <IconButton
            label={"Xóa " + document.title}
            icon={Trash2}
            className="text-destructive"
            disabled={pending}
            onClick={remove}
          />
        </div>
      </div>
      {editing && (
        <form
          className="flex items-end gap-2 pb-2"
          method="post"
          onSubmit={rename}
        >
          <div className="max-w-sm min-w-0 flex-1 space-y-2">
            <Label htmlFor={`title-${document.id}`}>Tên tài liệu</Label>
            <Input
              id={`title-${document.id}`}
              name="title"
              defaultValue={document.title}
              required
              maxLength={documentTitleLimit}
            />
          </div>
          <Button
            variant="outline"
            type="submit"
            disabled={pending}
            className="shrink-0"
          >
            Lưu tên
          </Button>
        </form>
      )}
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

  const dialog = useRef<HTMLDialogElement>(null);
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
      dialog.current?.close();
    }
  }

  return (
    <section
      className="border-border space-y-3 border-t pt-6"
      aria-labelledby="sources-heading"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="sources-heading" className="text-xl font-semibold">
          Tài liệu nguồn
        </h2>
        {hasProfile && (
          <IconButton
            label="Tải tài liệu lên"
            icon={Upload}
            onClick={() => dialog.current?.showModal()}
          />
        )}
      </div>
      {hasProfile ? (
        <Dialog dialogRef={dialog} title="Tải tài liệu lên">
          <form
            className="space-y-3"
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
                  className="px-2 text-sm"
                  accept=".pdf,.txt,.md"
                  required
                  aria-describedby="source-limits"
                />
              </div>
              <Button
                type="submit"
                disabled={pending}
                className="w-full sm:w-auto"
              >
                <Upload aria-hidden="true" />{" "}
                {pending ? "Đang tải lên…" : "Tải lên"}
              </Button>
            </div>
            <p id="source-limits" className="text-muted-foreground text-sm">
              PDF, TXT hoặc Markdown. Tối đa {documentLimitMiB} MB mỗi tệp.
            </p>
            {feedback?.error && <MutationFeedback feedback={feedback} />}
          </form>
        </Dialog>
      ) : (
        <p className="text-muted-foreground text-sm">
          Lưu hồ sơ để tải tài liệu lên.
        </p>
      )}
      {feedback && !feedback.error && <MutationFeedback feedback={feedback} />}
      {documents.length > 0 ? (
        <ul className="border-border divide-border divide-y border-t">
          {documents.map((document) => (
            <DocumentRow key={document.id} document={document} />
          ))}
        </ul>
      ) : (
        hasProfile && (
          <p className="text-muted-foreground text-sm">Chưa có tài liệu.</p>
        )
      )}
    </section>
  );
}
