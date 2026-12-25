import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
  type RenderTask,
} from "pdfjs-dist";
import { useEffect, useRef, useState } from "react";
import { IconButton } from "@/components/ui/icon-button";
import { Skeleton } from "@/components/ui/skeleton";

GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

function PdfPage({ pdf, number }: { pdf: PDFDocumentProxy; number: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let task: RenderTask | undefined;
    async function render() {
      const page = await pdf.getPage(number);
      const element = canvas.current;
      if (!element || cancelled) return;
      const original = page.getViewport({ scale: 1 });
      const scale = Math.min(
        2,
        Math.sqrt(8_000_000 / (original.width * original.height)),
      );
      const viewport = page.getViewport({ scale });
      element.width = Math.ceil(viewport.width);
      element.height = Math.ceil(viewport.height);
      task = page.render({ canvas: element, viewport });
      await task.promise;
      page.cleanup();
    }
    render().catch(() => {
      if (!cancelled) setFailed(true);
    });
    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [pdf, number]);

  if (failed)
    return (
      <p role="alert">
        Không thể hiển thị trang này. Hãy tải tệp xuống để xem.
      </p>
    );
  return (
    <canvas
      ref={canvas}
      aria-label={`Trang ${number} của tài liệu PDF`}
      className="mx-auto h-auto w-full max-w-3xl rounded-sm bg-white shadow-sm"
    />
  );
}

export default function PdfViewer({ bytes }: { bytes: ArrayBuffer }) {
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [number, setNumber] = useState(1);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    // PDF.js transfers the input buffer to its worker.
    const task = getDocument({
      data: bytes.slice(0),
      enableXfa: false,
      useWasm: false,
    });
    task.promise
      .then((doc) => {
        if (!cancelled) setPdf(doc);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      void task.destroy();
    };
  }, [bytes]);
  if (failed)
    return <p role="alert">Không thể mở PDF. Hãy tải tệp xuống để xem.</p>;
  if (!pdf) return <Skeleton className="h-[65svh] w-full" />;
  return (
    <div className="space-y-(--row-padding)">
      {pdf.numPages > 1 && (
        <div className="flex items-center justify-center gap-(--control-padding)">
          <IconButton
            label="Trang trước"
            icon={ChevronLeft}
            disabled={number === 1}
            onClick={() => setNumber(number - 1)}
          />
          <span className="text-sm tabular-nums" aria-live="polite">
            Trang {number} / {pdf.numPages}
          </span>
          <IconButton
            label="Trang sau"
            icon={ChevronRight}
            disabled={number === pdf.numPages}
            onClick={() => setNumber(number + 1)}
          />
        </div>
      )}
      <PdfPage key={number} pdf={pdf} number={number} />
    </div>
  );
}
