"use client";

import { useState, type FormEvent } from "react";
import { useDemo } from "@/components/demo-workspace";
import { SettingsSelect } from "@/components/settings-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoCandidate } from "@/lib/demo-data";

function Permission({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <label className="border-border flex min-h-11 cursor-pointer items-center justify-between gap-4 border-b py-4 text-sm has-disabled:cursor-default">
      <span className="space-y-1">
        <span className="block font-medium">{label}</span>
        <span className="text-muted-foreground block">{description}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
        className="bg-secondary checked:bg-primary ring-input checked:ring-primary relative h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full ring-1 ring-inset before:absolute before:top-1 before:left-1 before:size-4 before:rounded-full before:bg-foreground before:content-[''] checked:before:translate-x-5 checked:before:bg-primary-foreground disabled:cursor-default disabled:opacity-50"
      />
    </label>
  );
}

export function Automation() {
  const { settings, setSettings } = useDemo();
  const [saved, setSaved] = useState(false);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSettings({
      ...settings,
      role: String(data.get("role")),
      location: String(data.get("location")),
      arrangement: String(data.get("arrangement")),
      level: String(data.get("level")),
      exclusions: String(data.get("exclusions")),
    });
    setSaved(true);
  }
  return (
    <>
      <section className="space-y-4" aria-labelledby="preferences-title">
        <h2 id="preferences-title" className="text-xl font-semibold">
          Tìm việc định kỳ
        </h2>
        <Permission
          label="Tự động tìm việc"
          description="Tạm dừng vẫn cho phép nhập liên kết."
          checked={!settings.paused}
          onChange={(enabled) => setSettings({ ...settings, paused: !enabled })}
        />
        <form
          onSubmit={save}
          onChange={() => setSaved(false)}
          className="space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="role">Vị trí mong muốn</Label>
              <Input
                id="role"
                name="role"
                defaultValue={settings.role}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Địa điểm</Label>
              <Input
                id="location"
                name="location"
                defaultValue={settings.location}
                placeholder="Mọi địa điểm"
              />
            </div>
          </div>
          <SettingsSelect
            id="arrangement"
            name="arrangement"
            label="Hình thức làm việc"
            defaultValue={settings.arrangement}
          >
            {["Tất cả", "Tại văn phòng", "Từ xa", "Kết hợp"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </SettingsSelect>
          <SettingsSelect
            id="level"
            name="level"
            label="Kinh nghiệm"
            defaultValue={settings.level}
          >
            {["Tất cả", "Thực tập", "Mới tốt nghiệp", "Junior", "Senior"].map(
              (item) => (
                <option key={item}>{item}</option>
              ),
            )}
          </SettingsSelect>
          <div className="space-y-2">
            <Label htmlFor="exclusions">Từ khóa cần loại trừ</Label>
            <Input
              id="exclusions"
              name="exclusions"
              defaultValue={settings.exclusions}
              placeholder="Ví dụ: bán hàng, ca đêm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">Lưu tùy chọn</Button>
            <p className="text-muted-foreground text-sm" role="status">
              {saved && "Đã lưu tùy chọn tìm việc."}
            </p>
          </div>
        </form>
      </section>
      <section
        aria-labelledby="account-title"
        className="border-border border-t pt-6"
      >
        <h2 id="account-title" className="text-xl font-semibold">
          Tài khoản gửi và theo dõi
        </h2>
        <div className="flex items-center justify-between gap-2 py-4">
          <div className="min-w-0 space-y-1 text-sm wrap-anywhere">
            <p className="font-medium">
              Gmail · {settings.connected ? "Đã kết nối" : "Chưa kết nối"}
            </p>
            <p className="text-muted-foreground">{demoCandidate.email}</p>
          </div>
          <Button
            variant="outline"
            className="shrink-0"
            onClick={() =>
              setSettings({
                ...settings,
                connected: !settings.connected,
                sending: false,
                tracking: false,
              })
            }
          >
            {settings.connected ? "Ngắt kết nối" : "Kết nối Gmail mẫu"}
          </Button>
        </div>
        <Permission
          label="Gửi hồ sơ đã duyệt"
          description="Tắt để dừng các đơn chờ gửi."
          checked={settings.sending}
          disabled={!settings.connected}
          onChange={(sending) => setSettings({ ...settings, sending })}
        />
        <Permission
          label="Theo dõi phản hồi"
          description={
            settings.tracking
              ? "Cập nhật trạng thái từ thư của nhà tuyển dụng."
              : "Đã tạm dừng theo dõi. Trạng thái gần nhất được giữ lại."
          }
          checked={settings.tracking}
          disabled={!settings.connected}
          onChange={(tracking) => setSettings({ ...settings, tracking })}
        />
        <Permission
          label="Tự động nộp không cần duyệt"
          description="Mỗi đơn cần được duyệt trước khi nộp."
          checked={false}
          disabled
        />
      </section>
    </>
  );
}
