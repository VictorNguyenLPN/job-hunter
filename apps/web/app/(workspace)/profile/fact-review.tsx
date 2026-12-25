"use client";

import {
  Link2,
  StickyNote,
  Upload,
  Pencil,
  Plus,
  Trash2,
  Undo2,
  ListChecks,
} from "@/components/ui/icons";
import { useRef, useState, type FormEvent } from "react";
import { Dialog } from "@/components/ui/dialog";
import { IconButton } from "@/components/ui/icon-button";
import { DemoRow } from "@/components/demo-row";
import { useDemo } from "@/components/demo-workspace";
import { StatusLabel } from "@/components/status-label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { jobUrl } from "@/lib/demo-workflow";
import type { Fact } from "@/lib/demo-data";
import { fileIcon } from "./file-icon";

function EvidenceForm({
  fact,
  save,
}: {
  fact?: Fact;
  save: (fact: Fact) => void;
}) {
  const [error, setError] = useState("");
  const id = fact?.id ?? "new";
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title")).trim();
    const excerpt = String(data.get("excerpt")).trim();
    const url = String(data.get("url")).trim();
    if (!title || !excerpt || (url && !jobUrl(url))) {
      setError("Kiểm tra nội dung và liên kết HTTP hoặc HTTPS.");
      return;
    }
    save({
      id: fact?.id ?? crypto.randomUUID(),
      title,
      excerpt,
      confirmed: !!fact,
      location: fact?.location ?? "Nội dung bạn cung cấp",
      source: url || fact?.source || "Ghi chú",
    });
    setError("");
    if (!fact) event.currentTarget.reset();
  }
  return (
    <form onSubmit={submit} className="space-y-(--row-padding)">
      {!fact && (
        <div className="space-y-(--field-gap)">
          <Label htmlFor="source-url">Liên kết bài viết hoặc kho mã</Label>
          <Input id="source-url" name="url" type="url" placeholder="https://" />
        </div>
      )}
      <div className="space-y-(--field-gap)">
        <Label htmlFor={"excerpt-" + id}>Trích dẫn hoặc ghi chú</Label>
        <Textarea
          required
          name="excerpt"
          id={"excerpt-" + id}
          defaultValue={fact?.excerpt}
          maxLength={3000}
        />
      </div>
      <div className="space-y-(--field-gap)">
        <Label htmlFor={"title-" + id}>
          {fact?.question || "Thông tin đưa vào CV"}
        </Label>
        <Input
          required
          name="title"
          id={"title-" + id}
          defaultValue={fact?.question ? "" : fact?.title}
          maxLength={240}
        />
      </div>
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
      <Button type="submit">
        {fact ? "Lưu và xác nhận" : "Thêm thông tin"}
      </Button>
    </form>
  );
}

export function FactReview({ onUpload }: { onUpload: () => void }) {
  const { facts, setFacts } = useDemo();
  const [editing, setEditing] = useState<string>();
  const [selected, setSelected] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = facts.filter((f) => !f.confirmed && !f.question);
  function save(fact: Fact) {
    setFacts(
      facts.some((f) => f.id === fact.id)
        ? facts.map((f) => (f.id === fact.id ? fact : f))
        : [...facts, fact],
    );
    setEditing(undefined);
    dialog.current?.close();
    setSelected(selected.filter((id) => id !== fact.id));
    setNotice(
      fact.confirmed
        ? "Đã xác nhận thông tin."
        : "Đã thêm thông tin để bạn kiểm tra.",
    );
  }
  return (
    <section
      className="space-y-(--component-gap)"
      aria-labelledby="facts-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="facts-heading" className="text-xl font-semibold">
          Bằng chứng mẫu
        </h2>
        <div className="flex items-center">
          {pending.length > 0 && (
            <IconButton
              label="Chọn mục cần duyệt"
              icon={ListChecks}
              onClick={() => setSelected(pending.map((f) => f.id))}
            />
          )}
          <IconButton
            icon={Plus}
            label="Thêm tệp, ghi chú hoặc liên kết"
            onClick={() => dialog.current?.showModal()}
          />
        </div>
      </div>
      <Dialog dialogRef={dialog} title="Thêm nguồn">
        <Button
          variant="outline"
          className="mb-(--cell-padding) w-full"
          onClick={() => {
            dialog.current?.close();
            onUpload();
          }}
        >
          <Upload aria-hidden="true" /> Tải tệp lên
        </Button>
        <EvidenceForm save={save} />
      </Dialog>
      {notice && (
        <p role="status" className="text-sm">
          {notice}
        </p>
      )}
      {selected.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" onClick={() => setSelected([])}>
            Bỏ chọn
          </Button>
          <Button
            disabled={!selected.length}
            onClick={() => {
              setFacts(
                facts.map((f) =>
                  selected.includes(f.id) ? { ...f, confirmed: true } : f,
                ),
              );
              setSelected([]);
              setNotice("Đã xác nhận " + selected.length + " mục.");
            }}
          >
            Xác nhận ({selected.length})
          </Button>
        </div>
      )}
      <div className="workspace-panel workspace-rows">
        {facts.map((fact) => {
          const { icon, color } = jobUrl(fact.source)
            ? { icon: Link2, color: "text-muted-foreground" }
            : fact.source === "Ghi chú"
              ? { icon: StickyNote, color: "text-muted-foreground" }
              : fileIcon(fact.source);
          return (
            <DemoRow
              key={fact.id}
              id={fact.id}
              icon={icon}
              iconClassName={color}
              title={fact.title}
              subtitle={fact.source}
              status={
                <StatusLabel tone={fact.confirmed ? "success" : "warning"}>
                  {fact.confirmed ? "Đã xác nhận" : "Cần xác minh"}
                </StatusLabel>
              }
            >
              <p className="text-muted-foreground text-xs break-words">
                {fact.source} · {fact.location}
              </p>
              <blockquote className="border-accent-foreground text-muted-foreground border-l-2 pl-3 text-sm/6 whitespace-pre-wrap break-words">
                {fact.excerpt}
              </blockquote>
              {editing === fact.id ? (
                <>
                  <EvidenceForm fact={fact} save={save} />
                  <Button variant="ghost" onClick={() => setEditing(undefined)}>
                    Hủy chỉnh sửa
                  </Button>
                </>
              ) : (
                <>
                  {fact.question && (
                    <p className="text-sm font-medium">{fact.question}</p>
                  )}
                  {!fact.confirmed && !fact.question && (
                    <label className="flex min-h-(--control-height) cursor-pointer items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="accent-primary size-4"
                        checked={selected.includes(fact.id)}
                        onChange={(event) =>
                          setSelected(
                            event.target.checked
                              ? [...selected, fact.id]
                              : selected.filter((id) => id !== fact.id),
                          )
                        }
                      />
                      Chọn để xác nhận cùng lúc
                    </label>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {!fact.confirmed && !fact.question && (
                      <Button
                        onClick={() => {
                          save({ ...fact, confirmed: true });
                          setSelected(selected.filter((id) => id !== fact.id));
                        }}
                      >
                        Xác nhận
                      </Button>
                    )}
                    {fact.question ? (
                      <Button onClick={() => setEditing(fact.id)}>
                        Trả lời
                      </Button>
                    ) : (
                      <IconButton
                        icon={Pencil}
                        label="Chỉnh sửa"
                        onClick={() => setEditing(fact.id)}
                      />
                    )}
                    {fact.confirmed && (
                      <IconButton
                        icon={Undo2}
                        label="Bỏ xác nhận"
                        onClick={() => {
                          setFacts(
                            facts.map((f) =>
                              f.id === fact.id ? { ...f, confirmed: false } : f,
                            ),
                          );
                          setNotice(
                            "Đã bỏ xác nhận. Kiểm tra lại các CV liên quan.",
                          );
                        }}
                      />
                    )}
                    <IconButton
                      icon={Trash2}
                      label="Xóa thông tin"
                      className="text-destructive"
                      onClick={() => {
                        if (
                          !window.confirm(
                            "Xóa thông tin mẫu này? CV liên quan sẽ cần kiểm tra lại.",
                          )
                        )
                          return;
                        setFacts(facts.filter((f) => f.id !== fact.id));
                        setSelected(selected.filter((id) => id !== fact.id));
                        setNotice("Đã xóa thông tin mẫu.");
                      }}
                    />
                  </div>
                </>
              )}
            </DemoRow>
          );
        })}
      </div>
    </section>
  );
}
