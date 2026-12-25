"use client";

import { X } from "@/components/ui/icons";
import { useState, type FormEvent, type RefObject } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactDialog({
  dialogRef,
  onClose,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
}) {
  const [notice, setNotice] = useState("");

  function composeEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const recipient = String(data.get("recipient") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!subject || !message) {
      setNotice("Hãy nhập tiêu đề và nội dung email.");
      return;
    }

    const address = encodeURIComponent(recipient).replace(/%40/g, "@");
    const body = encodeURIComponent(message.replace(/\r?\n/g, "\r\n"));
    setNotice("Hãy kiểm tra ứng dụng email để gửi bản nháp.");
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${body}`;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-title"
      aria-describedby="contact-description"
      onClose={() => {
        setNotice("");
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") event.stopPropagation();
      }}
      className="border-border bg-card text-card-foreground backdrop:bg-foreground/30 fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-lg border p-0 shadow-lg"
    >
      <div className="space-y-(--cell-padding) p-(--panel-padding)">
        <div className="flex items-center justify-between gap-3">
          <h2 id="contact-title" className="text-2xl font-semibold">
            Liên hệ
          </h2>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Đóng"
            onClick={() => dialogRef.current?.close()}
          >
            <X aria-hidden="true" />
          </Button>
        </div>
        <p id="contact-description" className="text-muted-foreground text-sm">
          Mở bản nháp trong ứng dụng email để kiểm tra và gửi.
        </p>
        <form onSubmit={composeEmail} className="space-y-(--cell-padding)">
          <div className="space-y-(--field-gap)">
            <Label htmlFor="contact-recipient">Người nhận</Label>
            <Input
              id="contact-recipient"
              name="recipient"
              type="email"
              defaultValue={process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? ""}
              required
            />
          </div>
          <div className="space-y-(--field-gap)">
            <Label htmlFor="contact-subject">Tiêu đề</Label>
            <Input id="contact-subject" name="subject" required />
          </div>
          <div className="space-y-(--field-gap)">
            <Label htmlFor="contact-message">Nội dung</Label>
            <Textarea id="contact-message" name="message" rows={4} required />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">Soạn email</Button>
            <p role="status" className="text-muted-foreground text-sm">
              {notice}
            </p>
          </div>
        </form>
      </div>
    </dialog>
  );
}
