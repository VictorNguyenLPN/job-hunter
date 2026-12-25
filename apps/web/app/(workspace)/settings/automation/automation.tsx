"use client";

import { useState, type FormEvent } from "react";
import { useDemo } from "@/components/demo-workspace";
import { SettingsSelect } from "@/components/settings-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoCandidate } from "@/lib/demo-data";
import {
  arrangements,
  gmailConnection,
  levels,
} from "@/lib/automation-settings";
import { Permission } from "../permission";

export const permissionDescriptions = {
  search: "Tạm dừng vẫn cho phép nhập liên kết.",
  send: "Tắt để dừng các đơn chờ gửi.",
  track: "Cập nhật trạng thái từ thư của nhà tuyển dụng.",
  approval: "Mỗi đơn cần được duyệt trước khi nộp.",
};

export function Automation() {
  const { settings, setSettings } = useDemo();
  const [saved, setSaved] = useState(false);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSettings({
      ...settings,
      role: String(data.get("role")).trim(),
      location: String(data.get("location")).trim(),
      arrangement: String(data.get("arrangement")),
      level: String(data.get("level")),
      exclusions: String(data.get("exclusions")).trim(),
    });
    setSaved(true);
  }
  return (
    <>
      <section
        className="space-y-(--component-gap)"
        aria-labelledby="preferences-title"
      >
        <h2 id="preferences-title" className="text-xl font-semibold">
          Tìm việc định kỳ
        </h2>
        <form
          key={JSON.stringify([
            settings.role,
            settings.location,
            settings.arrangement,
            settings.level,
            settings.exclusions,
          ])}
          onSubmit={save}
          onChange={() => setSaved(false)}
          className="workspace-panel workspace-rows @container"
        >
          <Permission
            label="Tự động tìm việc"
            description={permissionDescriptions.search}
            checked={!settings.paused}
            onChange={(enabled) =>
              setSettings({ ...settings, paused: !enabled })
            }
          />
          <div className="settings-field">
            <Label htmlFor="role">Vị trí mong muốn</Label>
            <Input
              id="role"
              className="bg-muted/30 border-input/90"
              name="role"
              defaultValue={settings.role}
              pattern=".*\S.*"
              title="Nhập vị trí mong muốn"
              required
            />
          </div>
          <div className="settings-field">
            <Label htmlFor="location">Địa điểm</Label>
            <Input
              id="location"
              className="bg-muted/30 border-input/90"
              name="location"
              defaultValue={settings.location}
              placeholder="Mọi địa điểm"
            />
          </div>
          <SettingsSelect
            id="arrangement"
            name="arrangement"
            label="Hình thức làm việc"
            defaultValue={settings.arrangement}
          >
            {arrangements.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </SettingsSelect>
          <SettingsSelect
            id="level"
            name="level"
            label="Kinh nghiệm"
            defaultValue={settings.level}
          >
            {levels.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </SettingsSelect>
          <div className="settings-field">
            <Label htmlFor="exclusions">Từ khóa cần loại trừ</Label>
            <Input
              id="exclusions"
              className="bg-muted/30 border-input/90"
              name="exclusions"
              defaultValue={settings.exclusions}
              placeholder="Ví dụ: bán hàng, ca đêm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 py-(--cell-padding)">
            <Button type="submit">Lưu tùy chọn</Button>
            <p className="text-muted-foreground text-sm" role="status">
              {saved && "Đã lưu tùy chọn tìm việc."}
            </p>
          </div>
        </form>
      </section>
      <section
        aria-labelledby="account-title"
        className="space-y-(--component-gap)"
      >
        <h2 id="account-title" className="text-xl font-semibold">
          Tài khoản gửi và theo dõi
        </h2>
        <div className="workspace-panel workspace-rows">
          <div className="flex flex-wrap items-center justify-between gap-2 py-(--cell-padding)">
            <div className="min-w-0 space-y-1 text-sm wrap-anywhere">
              <p className="setting-heading">
                Gmail · {settings.connected ? "Đã kết nối" : "Chưa kết nối"}
              </p>
              <p className="text-muted-foreground">{demoCandidate.email}</p>
            </div>
            <Button
              variant="outline"
              className="shrink-0"
              onClick={() =>
                setSettings(gmailConnection(settings, !settings.connected))
              }
            >
              {settings.connected ? "Ngắt kết nối" : "Kết nối Gmail mẫu"}
            </Button>
          </div>
          <Permission
            label="Gửi hồ sơ đã duyệt"
            description={permissionDescriptions.send}
            checked={settings.sending}
            disabled={!settings.connected}
            onChange={(sending) => setSettings({ ...settings, sending })}
          />
          <Permission
            label="Theo dõi phản hồi"
            description={
              settings.tracking
                ? permissionDescriptions.track
                : "Đã tạm dừng theo dõi. Trạng thái gần nhất được giữ lại."
            }
            checked={settings.tracking}
            disabled={!settings.connected}
            onChange={(tracking) => setSettings({ ...settings, tracking })}
          />
          <Permission
            label="Tự động nộp không cần duyệt"
            description={permissionDescriptions.approval}
            checked={false}
            disabled
          />
        </div>
      </section>
    </>
  );
}
