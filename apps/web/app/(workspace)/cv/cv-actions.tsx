"use client";

import { Check, Download } from "lucide-react";
import { useState } from "react";
import { StatusLabel } from "@/components/status-label";
import { Button } from "@/components/ui/button";
import { demoCv } from "@/lib/demo-data";

export function CvActions() {
  const [approved, setApproved] = useState(false);
  const [exportFormat, setExportFormat] = useState("");

  return (
    <section
      aria-labelledby="destination-heading"
      className="bg-muted space-y-4 rounded-lg p-4 sm:p-6"
    >
      <div className="space-y-2">
        <h2 id="destination-heading" className="text-xl font-semibold">
          Nơi ứng tuyển mẫu
        </h2>
        <p className="font-semibold">{demoCv.job.company}</p>
        <p className="text-muted-foreground text-sm">{demoCv.job.title}</p>
      </div>
      <div className="border-border flex flex-wrap items-center justify-between gap-2 border-t pt-4">
        <span className="text-muted-foreground text-sm">
          Phiên bản {demoCv.revision}
        </span>
        <span role="status">
          <StatusLabel tone={approved ? "success" : "warning"}>
            {approved ? "Đã duyệt mẫu" : "Chờ duyệt"}
          </StatusLabel>
        </span>
      </div>
      <Button
        className="w-full"
        variant={approved ? "outline" : "default"}
        onClick={() => {
          setApproved(!approved);
          setExportFormat("");
        }}
      >
        {!approved && <Check aria-hidden="true" />}
        {approved ? "Hủy duyệt mẫu" : "Duyệt CV mẫu"}
      </Button>
      <div className="flex flex-wrap gap-2 md:grid md:grid-cols-2">
        {["Markdown", "LaTeX"].map((format) => (
          <Button
            key={format}
            disabled={!approved}
            variant="outline"
            className="flex-1 px-2"
            aria-label={`Tải ${format}`}
            onClick={() => setExportFormat(format)}
          >
            <Download aria-hidden="true" /> {format}
          </Button>
        ))}
      </div>
      <p
        role="status"
        className={exportFormat ? "text-muted-foreground text-sm" : "sr-only"}
      >
        {exportFormat && `Tải ${exportFormat} chưa khả dụng trong bản mẫu.`}
      </p>
    </section>
  );
}
