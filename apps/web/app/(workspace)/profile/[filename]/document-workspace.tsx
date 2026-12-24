"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { documentFormat, type SourceDocument } from "@/lib/profile-fields";
import { FileIcon } from "../file-icon";

function LoadingFile() {
  return <Skeleton className="h-[65svh] w-full" />;
}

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
        <DocumentContent file={file} filename={document.filename} />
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
  filename,
}: {
  file: FileContent;
  filename: string;
}) {
  const format = documentFormat(filename);
  if (format === "pdf") return <PdfViewer bytes={file.bytes} />;
  if (format === "png")
    return <ImageViewer bytes={file.bytes} filename={filename} />;
  return (
    <div className="workspace-panel p-(--panel-padding)">
      <pre className="text-sm whitespace-pre-wrap wrap-anywhere">
        {format === "docx"
          ? "Tải tệp Word xuống để xem."
          : new TextDecoder().decode(file.bytes)}
      </pre>
    </div>
  );
}
