"use client";

import { Download, Pencil, Trash2, Upload } from "@/components/ui/icons";
import { RowLabel } from "@/components/demo-row";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  documentAccept,
  documentFormats,
  documentHref,
  documentLimitMiB,
  documentLimitBytes,
  documentTitleLimit,
  isSourceFilename,
  type SourceDocument,
} from "@/lib/profile-fields";
import { MutationFeedback, useProfileMutation } from "./profile-mutation";
import { FactReview } from "./fact-review";
import { FileIcon, fileIcon } from "./file-icon";

const documentsPath = "/api/profile/documents";

function validateFile(file: File) {
  if (!file.size) return "Tệp trống. Hãy chọn tệp có nội dung.";
  if (file.size > documentLimitBytes)
    return `Tệp vượt quá ${documentLimitMiB} MB. Hãy chọn tệp nhỏ hơn.`;
  if (!isSourceFilename(file.name))
    return `Chọn tệp có tên hợp lệ. Hỗ trợ ${documentFormats}.`;
}

function DocumentRow({
  document,
  href,
}: {
  document: SourceDocument;
  href: string;
}) {
  const { pending, feedback, mutate } = useProfileMutation();
  const [editing, setEditing] = useState(false);
  const path = `${documentsPath}/${document.id}`;
  const { icon, color } = fileIcon(document.filename);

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
    <li className="space-y-(--field-gap) py-(--row-padding)">
      <div className="flex flex-wrap items-center gap-x-2">
        <Link
          href={href}
          prefetch={false}
          className="hover:bg-muted/60 -mx-(--field-gap) flex min-h-(--control-height) min-w-0 flex-1 items-center gap-(--control-padding) rounded-lg px-(--field-gap)"
        >
          <RowLabel
            icon={icon}
            iconClassName={color}
            title={document.title}
            subtitle={
              document.filename !== document.title
                ? document.filename
                : undefined
            }
          />
        </Link>
        <div className="flex shrink-0 items-center max-[360px]:w-full max-[360px]:justify-end">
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
          <div className="max-w-sm min-w-0 flex-1 space-y-(--field-gap)">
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

export function ProfileSources({
  documents,
  hasProfile,
}: {
  documents: SourceDocument[];
  hasProfile: boolean;
}) {
  const { pending, feedback, mutate, clearFeedback } = useProfileMutation();
  const [file, setFile] = useState<File>();
  const dialog = useRef<HTMLDialogElement>(null);
  const fileError = file && validateFile(file);
  const names = new Set<string>();
  const duplicates = new Set<string>();
  for (const { filename } of documents) {
    if (names.has(filename)) duplicates.add(filename);
    names.add(filename);
  }

  function openUpload() {
    clearFeedback();
    dialog.current?.showModal();
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || fileError) return;
    const form = event.currentTarget;
    if (
      await mutate(
        documentsPath,
        { method: "POST", body: new FormData(form) },
        "Đã tải tài liệu lên.",
      )
    ) {
      form.reset();
      setFile(undefined);
      dialog.current?.close();
    }
  }

  return (
    <>
      <section
        className="space-y-(--component-gap)"
        aria-labelledby="sources-heading"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="sources-heading" className="text-xl font-semibold">
            Tài liệu nguồn
          </h2>
          {documents.length > 0 && (
            <IconButton
              label="Tải tài liệu lên"
              icon={Upload}
              onClick={openUpload}
            />
          )}
        </div>
        <Dialog dialogRef={dialog} title="Tải tài liệu lên">
          <form
            className="space-y-(--row-padding)"
            method="post"
            encType="multipart/form-data"
            onSubmit={upload}
          >
            <Label
              htmlFor="source-file"
              className="border-input hover:bg-muted/60 has-focus-visible:ring-ring relative flex min-h-[calc(2*var(--control-height))] cursor-pointer items-center justify-center gap-(--control-padding) rounded-lg border border-dashed p-(--cell-padding) has-focus-visible:ring-2"
            >
              <Input
                id="source-file"
                name="file"
                type="file"
                className="absolute inset-0 h-full cursor-pointer opacity-0"
                accept={documentAccept}
                required
                disabled={pending}
                aria-label="Chọn tệp"
                aria-invalid={!!fileError || feedback?.error}
                aria-describedby="source-limits"
                onChange={(event) => {
                  setFile(event.target.files?.[0]);
                  clearFeedback();
                }}
              />
              {file ? (
                <>
                  <FileIcon filename={file.name} />
                  <span className="min-w-0 wrap-anywhere">{file.name}</span>
                </>
              ) : (
                <>
                  <Upload
                    aria-hidden="true"
                    className="size-(--icon-size-lg) shrink-0"
                  />
                  <span>Chọn tệp hoặc kéo thả vào đây</span>
                </>
              )}
            </Label>
            <p id="source-limits" className="text-muted-foreground text-sm">
              {documentFormats}. Tối đa {documentLimitMiB} MB mỗi tệp.
            </p>
            {!hasProfile && (
              <p className="text-muted-foreground text-sm">
                Lần tải đầu tiên sẽ tạo hồ sơ bằng tên tài khoản của bạn.
              </p>
            )}
            {fileError && (
              <p role="alert" className="text-destructive text-sm">
                {fileError}
              </p>
            )}
            {feedback?.error && <MutationFeedback feedback={feedback} />}
            <Button
              type="submit"
              disabled={!file || !!fileError || pending}
              className="w-full sm:w-auto"
            >
              <Upload aria-hidden="true" />
              {pending ? "Đang tải lên…" : "Tải lên"}
            </Button>
          </form>
        </Dialog>
        {feedback && !feedback.error && (
          <MutationFeedback feedback={feedback} />
        )}
        {documents.length > 0 ? (
          <ul className="workspace-panel workspace-rows">
            {documents.map((document) => (
              <DocumentRow
                key={document.id}
                document={document}
                href={documentHref(
                  document.filename,
                  duplicates.has(document.filename) ? document.id : undefined,
                )}
              />
            ))}
          </ul>
        ) : (
          <div className="workspace-panel flex flex-wrap items-center justify-between gap-(--row-padding) p-(--panel-padding)">
            <p className="text-muted-foreground text-sm">Chưa có tài liệu.</p>
            <Button variant="outline" onClick={openUpload}>
              <Upload aria-hidden="true" /> Tải tài liệu lên
            </Button>
          </div>
        )}
      </section>
      <FactReview onUpload={openUpload} />
    </>
  );
}
