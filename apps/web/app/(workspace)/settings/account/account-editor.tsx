"use client";

import { LockKeyhole, Pencil, X } from "@/components/ui/icons";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { AccountAvatar } from "@/components/default-avatar";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Disclosure } from "@/components/ui/disclosure";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordField } from "@/components/ui/password-field";
import type { AccountUser } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import {
  accountNameLimit,
  avatarLimitBytes,
  avatarLimitMiB,
  avatarTypes,
} from "@/lib/auth-fields.mts";

type AccountError = { status: number; code?: string };

function messageFor(error: AccountError) {
  if (error.status === 401)
    return "Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.";
  if (error.status === 429)
    return "Bạn đã thử quá nhiều lần. Vui lòng thử lại sau.";
  if (error.code === "INVALID_PASSWORD") return "Mật khẩu hiện tại không đúng.";
  if (error.code === "INVALID_NAME") return "Hãy nhập họ và tên hợp lệ.";
  if (error.code === "INVALID_AVATAR")
    return "Ảnh không hợp lệ hoặc quá lớn. Hãy chọn ảnh khác.";
  return "Không thể lưu thay đổi. Vui lòng thử lại.";
}

function readImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function useAccountUpdate() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ error: boolean; text: string }>();

  function report(text: string) {
    setFeedback({ error: true, text });
  }

  async function save(
    action: () => Promise<{ error: AccountError | null }>,
    success: string,
  ) {
    if (pending) return false;
    setPending(true);
    setFeedback(undefined);
    try {
      const { error } = await action();
      if (error) {
        report(messageFor(error));
        return false;
      }
      setFeedback({ error: false, text: success });
      router.refresh();
      return true;
    } catch {
      report("Không thể lưu thay đổi. Vui lòng thử lại.");
      return false;
    } finally {
      setPending(false);
    }
  }

  const notice = feedback && (
    <p
      role={feedback.error ? "alert" : "status"}
      className={
        feedback.error
          ? "text-destructive text-sm"
          : "text-success-foreground text-sm"
      }
    >
      {feedback.text}
    </p>
  );

  return { pending, save, report, notice, clear: () => setFeedback(undefined) };
}

export function AccountEditor({ user }: { user: AccountUser }) {
  const { pending, save, report, notice, clear } = useAccountUpdate();
  const dialog = useRef<HTMLDialogElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const avatarButton = useRef<HTMLButtonElement>(null);
  const [draft, setDraft] = useState<Pick<AccountUser, "name" | "image">>();
  const [reading, setReading] = useState(false);
  const busy = pending || reading;
  const title = "Chỉnh sửa tài khoản";

  function openEditor() {
    clear();
    setDraft({ name: user.name, image: user.image });
    dialog.current?.showModal();
  }

  async function chooseAvatar(file: File) {
    if (!draft || busy) return;
    clear();
    if (
      !avatarTypes.includes(file.type) ||
      !file.size ||
      file.size > avatarLimitBytes
    ) {
      return report(`Chọn ảnh JPG, PNG hoặc WebP tối đa ${avatarLimitMiB} MB.`);
    }
    setReading(true);
    try {
      const image = await readImage(file);
      const preview = new Image();
      preview.src = image;
      await preview.decode();
      setDraft({ ...draft, image });
    } catch {
      report("Không thể đọc ảnh. Hãy chọn ảnh khác.");
    } finally {
      setReading(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft || busy) return;
    const name = draft.name.trim();
    if (!name) return report("Hãy nhập họ và tên.");

    const changes = {
      name: name === user.name ? undefined : name,
      image: draft.image === user.image ? undefined : draft.image,
    };
    if (changes.name === undefined && changes.image === undefined) {
      dialog.current?.close();
      return;
    }
    if (
      await save(() => authClient.updateUser(changes), "Đã cập nhật tài khoản.")
    ) {
      dialog.current?.close();
    }
  }

  return (
    <>
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
        <AccountAvatar
          accountId={user.id}
          image={user.image}
          className="row-span-2 size-11 @sm:size-14"
        />
        <p
          className="truncate text-base font-semibold @xs:text-xl"
          title={user.name}
        >
          {user.name}
        </p>
        <Button
          variant="outline"
          aria-haspopup="dialog"
          aria-label={title}
          title={title}
          className="@lg:row-span-2 @max-lg:size-(--icon-button-size) @max-lg:p-0"
          onClick={openEditor}
        >
          <Pencil aria-hidden="true" />
          <span className="hidden @lg:inline">{title}</span>
        </Button>
        <p className="text-muted-foreground col-start-2 text-sm wrap-anywhere @max-lg:col-span-2">
          {user.email}
        </p>
      </div>
      <Dialog
        dialogRef={dialog}
        title={title}
        className="max-w-md"
        busy={busy}
        onClose={() => setDraft(undefined)}
      >
        {draft && (
          <form
            method="post"
            aria-busy={busy}
            onSubmit={submit}
            className="space-y-(--component-gap)"
          >
            <div className="flex flex-col items-center gap-(--field-gap) pt-(--field-gap) text-center">
              <div className="relative size-28 sm:size-32">
                <button
                  ref={avatarButton}
                  type="button"
                  aria-label="Đổi ảnh đại diện"
                  aria-describedby="avatar-limits"
                  title="Đổi ảnh đại diện"
                  disabled={busy}
                  className="hover:ring-ring/30 block size-full cursor-pointer rounded-full hover:ring-2 disabled:cursor-wait"
                  onClick={() => picker.current?.click()}
                >
                  <AccountAvatar
                    accountId={user.id}
                    image={draft.image}
                    className="size-full"
                  />
                </button>
                {draft.image && (
                  <button
                    type="button"
                    aria-label="Xóa ảnh đại diện"
                    title="Xóa ảnh đại diện"
                    disabled={busy}
                    className="group absolute -right-1 -bottom-1 grid size-11 cursor-pointer place-items-center rounded-full disabled:cursor-wait"
                    onClick={() => {
                      clear();
                      setDraft({ ...draft, image: null });
                      avatarButton.current?.focus();
                    }}
                  >
                    <span className="border-border bg-card group-hover:bg-muted grid size-8 place-items-center rounded-full border shadow-sm">
                      <X aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>
              <input
                ref={picker}
                type="file"
                hidden
                accept={avatarTypes.join(",")}
                aria-label="Chọn ảnh đại diện"
                disabled={busy}
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  event.currentTarget.value = "";
                  if (file) void chooseAvatar(file);
                }}
              />
              <div className="space-y-1">
                <p className="text-sm font-medium">Nhấn vào ảnh để chọn tệp</p>
                <p
                  id="avatar-limits"
                  className="text-muted-foreground text-xs text-balance"
                >
                  JPG, PNG hoặc WebP · Tối đa {avatarLimitMiB} MB và 16 MP
                </p>
              </div>
            </div>
            <div className="space-y-(--field-gap)">
              <Label htmlFor="account-name">Họ và tên</Label>
              <Input
                id="account-name"
                name="name"
                autoComplete="name"
                maxLength={accountNameLimit}
                value={draft.name}
                readOnly={busy}
                required
                onChange={(event) => {
                  clear();
                  setDraft({ ...draft, name: event.currentTarget.value });
                }}
              />
            </div>
            {notice}
            <div className="border-border flex justify-end gap-(--field-gap) border-t pt-(--cell-padding)">
              <Button
                variant="outline"
                className="min-w-20"
                disabled={busy}
                onClick={() => dialog.current?.close()}
              >
                Hủy
              </Button>
              <Button
                type="submit"
                className="min-w-20"
                disabled={
                  busy ||
                  (draft.name.trim() === user.name &&
                    draft.image === user.image)
                }
              >
                {reading ? "Đang đọc ảnh…" : pending ? "Đang lưu…" : "Lưu"}
              </Button>
            </div>
          </form>
        )}
      </Dialog>
    </>
  );
}

export function AccountPassword() {
  const { pending, save, report, notice, clear } = useAccountUpdate();

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const currentPassword = String(fields.get("current-password"));
    const newPassword = String(fields.get("new-password"));
    if (newPassword !== fields.get("confirm-password"))
      return report("Hai mật khẩu mới chưa khớp.");
    if (newPassword === currentPassword)
      return report("Hãy chọn mật khẩu mới khác mật khẩu hiện tại.");

    const saved = await save(
      () =>
        authClient.changePassword({
          currentPassword,
          newPassword,
          revokeOtherSessions: true,
        }),
      "Đã đổi mật khẩu và đăng xuất các phiên khác.",
    );
    if (saved) form.reset();
  }

  return (
    <div className="py-(--row-padding)">
      <Disclosure title="Đổi mật khẩu" icon={LockKeyhole}>
        <form
          method="post"
          onSubmit={changePassword}
          onChange={clear}
          className="space-y-(--row-padding)"
          aria-busy={pending}
        >
          <PasswordField id="current-password" label="Mật khẩu hiện tại" />
          <PasswordField
            id="new-password"
            label="Mật khẩu mới"
            newPassword
            showRequirements
          />
          <PasswordField
            id="confirm-password"
            label="Nhập lại mật khẩu mới"
            newPassword
          />
          {notice}
          <Button type="submit" disabled={pending}>
            {pending ? "Đang lưu…" : "Lưu mật khẩu"}
          </Button>
        </form>
      </Disclosure>
    </div>
  );
}
