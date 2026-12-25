"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, Download, Eye, Pencil, Save } from "@/components/ui/icons";
import { useEffect, useRef, useState } from "react";
import type { Editor } from "@docx-editor.dev/core";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { documentFormat, type SourceDocument } from "@/lib/profile-fields";
import { FileIcon } from "../file-icon";
import { MutationFeedback } from "../profile-mutation";

function LoadingFile() {
  return <Skeleton className="h-[65svh] w-full" />;
}

const MarkdownPreview = dynamic(() => import("./markdown-preview"), {
  loading: LoadingFile,
});
const WordEditor = dynamic(() => import("./word-editor"), {
  ssr: false,
  loading: LoadingFile,
});
const PdfViewer = dynamic(() => import("./pdf-viewer"), {
  ssr: false,
  loading: LoadingFile,
});

type FileContent = { bytes: ArrayBuffer; version: string };

export function DocumentWorkspace({ document }: { document: SourceDocument }) {
  const path = `/api/profile/documents/${document.id}`;
  const [file, setFile] = useState<FileContent>();
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function open() {
      const response = await fetch(path + "/download", {
        signal: controller.signal,
        cache: "no-store",
      });
      const version = response.headers.get("etag");
      if (!response.ok || !version) throw new Error();
      const bytes = await response.arrayBuffer();
      if (!controller.signal.aborted) setFile({ bytes, version });
    }
    open().catch(() => {
      if (!controller.signal.aborted)
        setError(
          "Không thể mở tài liệu. Hãy tải lại trang hoặc tải tệp xuống.",
        );
    });
    return () => controller.abort();
  }, [path]);

  return (
    <>
      <div className="flex items-center gap-(--control-padding)">
        <Button asChild variant="ghost" size="icon">
          <Link href="/profile" aria-label="Về hồ sơ" title="Về hồ sơ">
            <ArrowLeft aria-hidden="true" />
          </Link>
        </Button>
        <FileIcon filename={document.filename} />
        <div className="min-w-0 flex-1 wrap-anywhere">
          <h2 className="font-semibold">{document.title}</h2>
          {document.title !== document.filename && (
            <p className="text-muted-foreground text-sm">{document.filename}</p>
          )}
        </div>
        <Button asChild variant="ghost" size="icon">
          <a
            href={path + "/download"}
            download
            aria-label="Tải xuống"
            title="Tải xuống"
          >
            <Download aria-hidden="true" />
          </a>
        </Button>
      </div>
      {error ? (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      ) : file ? (
        <DocumentContent file={file} path={path} filename={document.filename} />
      ) : (
        <LoadingFile />
      )}
    </>
  );
}

function ImageViewer({
  bytes,
  filename,
}: {
  bytes: ArrayBuffer;
  filename: string;
}) {
  const [url, setUrl] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const url = URL.createObjectURL(new Blob([bytes], { type: "image/png" }));
    setUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [bytes]);
  if (failed)
    return <p role="alert">Không thể hiển thị ảnh. Hãy kiểm tra tệp PNG.</p>;
  if (!url) return <LoadingFile />;
  return (
    <div className="workspace-panel p-(--panel-padding)">
      <img
        src={url}
        alt={filename}
        className="mx-auto max-h-[75svh] max-w-full object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function DocumentContent({
  file,
  path,
  filename,
}: {
  file: FileContent;
  path: string;
  filename: string;
}) {
  const format = documentFormat(filename);
  if (format === "pdf") return <PdfViewer bytes={file.bytes} />;
  if (format === "png")
    return <ImageViewer bytes={file.bytes} filename={filename} />;
  return <DocumentEditor file={file} path={path} format={format} />;
}

function DocumentEditor({
  file,
  path,
  format,
}: {
  file: FileContent;
  path: string;
  format: string;
}) {
  const [original] = useState(() =>
    format === "docx"
      ? ""
      : new TextDecoder("utf-8", { ignoreBOM: true }).decode(file.bytes),
  );
  const [text, setText] = useState(original.replace(/^\uFEFF/, ""));
  const [preview, setPreview] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ error: boolean; text: string }>();
  const version = useRef(file.version);
  const editor = useRef<Editor | null>(null);
  const revision = useRef(0);

  function changed() {
    revision.current += 1;
    setDirty(true);
    setFeedback(undefined);
  }

  async function save() {
    if (!dirty || pending) return;
    const current = revision.current;
    setPending(true);
    setFeedback(undefined);
    try {
      // Textareas normalize newlines. Preserve the original file's BOM and CRLF.
      const prefix = original.startsWith("\uFEFF") ? "\uFEFF" : "";
      const value = original.includes("\r\n")
        ? text.replaceAll(/\r?\n/g, "\r\n")
        : text;
      const body =
        format === "docx"
          ? await editor.current?.save()
          : new TextEncoder().encode(prefix + value);
      if (!body) throw new Error();
      const response = await fetch(path + "/content", {
        method: "PUT",
        headers: {
          "If-Match": version.current,
          "Content-Type": "application/octet-stream",
        },
        body,
      });
      const result = await response.json();
      if (!response.ok) {
        setFeedback({ error: true, text: result.error });
        return;
      }
      version.current = result.version;
      if (current === revision.current) {
        setDirty(false);
        setFeedback({ error: false, text: "Đã lưu tài liệu." });
      }
    } catch {
      setFeedback({
        error: true,
        text: "Không thể lưu tài liệu. Vui lòng thử lại.",
      });
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    if (!dirty) return;
    function unload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = true;
    }
    function leave(event: MouseEvent) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      const link =
        event.target instanceof Element && event.target.closest("a[href]");
      if (
        link &&
        !link.hasAttribute("download") &&
        !link.hasAttribute("target") &&
        !window.confirm("Bạn có thay đổi chưa lưu. Rời trang này?")
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
    window.addEventListener("beforeunload", unload);
    document.addEventListener("click", leave, true);
    return () => {
      window.removeEventListener("beforeunload", unload);
      document.removeEventListener("click", leave, true);
    };
  }, [dirty]);

  return (
    <section
      aria-label="Soạn thảo tài liệu"
      className="space-y-(--row-padding)"
      onKeyDown={(event) => {
        if (
          (event.ctrlKey || event.metaKey) &&
          event.key.toLowerCase() === "s"
        ) {
          event.preventDefault();
          void save();
        }
      }}
    >
      <div className="flex flex-wrap items-center justify-end gap-(--field-gap)">
        {format === "md" && (
          <Button variant="outline" onClick={() => setPreview(!preview)}>
            {preview ? (
              <Pencil aria-hidden="true" />
            ) : (
              <Eye aria-hidden="true" />
            )}
            {preview ? "Chỉnh sửa" : "Xem trước"}
          </Button>
        )}
        <Button onClick={save} disabled={!dirty || pending}>
          <Save aria-hidden="true" />
          {pending ? "Đang lưu…" : "Lưu"}
        </Button>
      </div>
      <MutationFeedback feedback={feedback} />
      {format === "docx" ? (
        <WordEditor
          bytes={file.bytes}
          onReady={(instance) => {
            editor.current = instance;
          }}
          onChange={changed}
        />
      ) : preview ? (
        <MarkdownPreview text={text} />
      ) : (
        <Textarea
          aria-label={
            format === "md" ? "Nội dung Markdown" : "Nội dung văn bản"
          }
          className="min-h-[65svh] resize-y p-(--panel-padding) leading-relaxed"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            changed();
          }}
        />
      )}
    </section>
  );
}
