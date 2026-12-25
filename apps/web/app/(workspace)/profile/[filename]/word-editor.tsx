import { DocxEditor } from "@docx-editor.dev/react";
import type { Editor } from "@docx-editor.dev/core";
import "@docx-editor.dev/core/styles/editor.css";

const zoomMode = {
  type: "fit",
  fit: "pageWidth",
  minZoom: 0.8,
  maxZoom: 1,
} as const;
const labels: Record<string, string> = {
  "disabledReason.nothingToUndo": "Chưa có thao tác để hoàn tác",
  "disabledReason.nothingToRedo": "Chưa có thao tác để làm lại",
  "formattingBar.undoShortcut": "Hoàn tác (Ctrl+Z)",
  "formattingBar.redoShortcut": "Làm lại (Ctrl+Y)",
  "formattingBar.boldShortcut": "In đậm (Ctrl+B)",
  "formattingBar.italicShortcut": "In nghiêng (Ctrl+I)",
  "formattingBar.underlineShortcut": "Gạch chân (Ctrl+U)",
  "alignment.alignLeft": "Căn trái",
  "alignment.center": "Căn giữa",
  "alignment.alignRight": "Căn phải",
  "lists.bulletList": "Danh sách dấu đầu dòng",
  "lists.numberedList": "Danh sách đánh số",
};
const controls = [
  "history.undo",
  "history.redo",
  "text.bold",
  "text.italic",
  "text.underline",
  "alignment.left",
  "alignment.center",
  "alignment.right",
  "list.bullet",
  "list.numbered",
] as const;

export default function WordEditor({
  bytes,
  onReady,
  onChange,
}: {
  bytes: ArrayBuffer;
  onReady: (editor: Editor) => void;
  onChange: () => void;
}) {
  const theme = document.documentElement.dataset.theme;
  return (
    <div className="workspace-panel flex h-[75svh] min-h-96 flex-col overflow-hidden">
      <DocxEditor.Root
        document={bytes}
        fonts={[]}
        locale="vi-VN"
        translate={(key) => labels[key]}
        colorMode={theme === "dark" || theme === "light" ? theme : "system"}
        zoomMode={zoomMode}
        onReady={onReady}
        onChange={(change) => {
          if (!change.source) onChange();
        }}
      >
        <DocxEditor.Toolbar
          preset={false}
          overflow={false}
          t={(key) => labels[key]}
        >
          {controls.map((slotId) => (
            <DocxEditor.Toolbar.Button key={slotId} slotId={slotId} />
          ))}
        </DocxEditor.Toolbar>
        <DocxEditor.OpenFailure />
        <DocxEditor.Viewport className="min-h-0 flex-1">
          <DocxEditor.Content />
        </DocxEditor.Viewport>
      </DocxEditor.Root>
    </div>
  );
}
