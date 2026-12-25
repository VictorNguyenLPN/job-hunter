"use client";

import { Download, Pencil, Trash2 } from "@/components/ui/icons";
import { TextPreview } from "@/components/ui/text-preview";
import { IconButton } from "@/components/ui/icon-button";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  profileNameLimit,
  profileSummaryLimit,
  type Profile,
} from "@/lib/profile-fields";
import { MutationFeedback, useProfileMutation } from "./profile-mutation";

export function ProfileEditor({
  profile,
  accountName,
  startEditing,
}: {
  profile?: Profile;
  accountName: string;
  startEditing: boolean;
}) {
  const [name, setName] = useState(profile?.name ?? accountName);
  const [summary, setSummary] = useState(profile?.summary ?? "");
  const [editing, setEditing] = useState(!profile || startEditing);
  const { pending, feedback, mutate } = useProfileMutation();

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const saved = await mutate(
      "/api/profile",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, summary }),
      },
      "Đã lưu hồ sơ.",
    );
    if (saved) setEditing(false);
  }

  async function remove() {
    if (!window.confirm("Xóa hồ sơ và toàn bộ tài liệu nguồn của hồ sơ này?"))
      return;
    if (
      await mutate(
        "/api/profile",
        { method: "DELETE" },
        "Đã xóa hồ sơ và tài liệu nguồn.",
      )
    ) {
      setName(accountName);
      setSummary("");
      setEditing(true);
    }
  }

  return (
    <section
      className="space-y-(--component-gap)"
      aria-labelledby="profile-details"
    >
      <div className="flex items-center justify-between gap-2 max-[360px]:-mr-2">
        <h2
          id="profile-details"
          className="text-xl font-semibold max-[360px]:text-lg"
        >
          Thông tin cá nhân
        </h2>
        {profile && !editing && (
          <div className="flex shrink-0 items-center">
            <IconButton
              icon={Pencil}
              label="Chỉnh sửa hồ sơ"
              onClick={() => setEditing(true)}
            />
            <Button asChild variant="ghost" size="icon">
              <a
                href="/api/profile/download"
                download
                aria-label="Tải hồ sơ"
                title="Tải hồ sơ"
              >
                <Download aria-hidden="true" />
              </a>
            </Button>
            <IconButton
              icon={Trash2}
              label="Xóa hồ sơ"
              className="text-destructive"
              disabled={pending}
              onClick={remove}
            />
          </div>
        )}
      </div>
      {profile && !editing ? (
        <div className="workspace-panel p-(--panel-padding)">
          <p className="font-medium wrap-anywhere">{profile.name}</p>
          {profile.summary && (
            <TextPreview>
              <span className="text-muted-foreground min-w-0 flex-1 text-sm wrap-anywhere group-not-open:truncate group-open:whitespace-pre-wrap">
                {profile.summary}
              </span>
            </TextPreview>
          )}
        </div>
      ) : (
        <form
          className="workspace-panel space-y-(--cell-padding) p-(--panel-padding)"
          method="post"
          onSubmit={save}
        >
          <div className="space-y-(--field-gap)">
            <Label htmlFor="profile-name">Họ và tên</Label>
            <Input
              id="profile-name"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={profileNameLimit}
              required
            />
          </div>
          <div className="space-y-(--field-gap)">
            <Label htmlFor="profile-summary">Giới thiệu</Label>
            <Textarea
              id="profile-summary"
              rows={2}
              className="min-h-[calc(var(--control-height)+2.25rem)]"
              name="summary"
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              maxLength={profileSummaryLimit}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit" disabled={pending}>
              Lưu hồ sơ
            </Button>
            {profile && (
              <Button
                variant="ghost"
                disabled={pending}
                onClick={() => {
                  setName(profile.name);
                  setSummary(profile.summary);
                  setEditing(false);
                }}
              >
                Hủy
              </Button>
            )}
          </div>
          {pending && (
            <p role="status" className="text-muted-foreground text-sm">
              Đang xử lý hồ sơ…
            </p>
          )}
        </form>
      )}
      <MutationFeedback feedback={feedback} />
    </section>
  );
}
