"use client";

import { Download } from "lucide-react";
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
}: {
  profile?: Profile;
  accountName: string;
}) {
  const [name, setName] = useState(profile?.name ?? accountName);
  const [summary, setSummary] = useState(profile?.summary ?? "");
  const { pending, feedback, mutate } = useProfileMutation();

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await mutate(
      "/api/profile",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, summary }),
      },
      "Đã lưu hồ sơ.",
    );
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
    }
  }

  return (
    <section className="max-w-3xl space-y-4" aria-labelledby="profile-details">
      <h2 id="profile-details" className="text-xl font-semibold">
        Thông tin cá nhân
      </h2>
      <form className="space-y-4" method="post" onSubmit={save}>
        <div className="space-y-2">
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
        <div className="space-y-2">
          <Label htmlFor="profile-summary">Giới thiệu</Label>
          <Textarea
            id="profile-summary"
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
            <>
              <Button asChild variant="outline">
                <a href="/api/profile/download" download>
                  <Download aria-hidden="true" /> Tải hồ sơ
                </a>
              </Button>
              <Button
                variant="ghost"
                className="text-destructive"
                disabled={pending}
                onClick={remove}
              >
                Xóa hồ sơ
              </Button>
            </>
          )}
        </div>
        {pending && (
          <p role="status" className="text-muted-foreground text-sm">
            Đang xử lý hồ sơ…
          </p>
        )}
        <MutationFeedback feedback={feedback} />
      </form>
    </section>
  );
}
