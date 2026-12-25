"use client";

import * as Popover from "@radix-ui/react-popover";
import {
  CalendarDays,
  CodeXml,
  Mail,
  Plus,
  Unplug,
} from "@/components/ui/icons";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useDemo } from "@/components/demo-workspace";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { gmailConnection } from "@/lib/automation-settings";
import { demoCandidate } from "@/lib/demo-data";
import { useDesktopHover } from "@/lib/use-desktop-hover";
import { Permission } from "../permission";

const services = [
  {
    id: "gmail",
    name: "Gmail",
    account: demoCandidate.email,
    logo: (
      <span className="grid size-8 place-items-center rounded-full bg-red-50 text-red-600">
        <Mail className="size-(--icon-size-lg)" />
      </span>
    ),
  },
  {
    id: "linkedIn",
    name: "LinkedIn",
    account: "@minh-anh",
    label: "Tìm việc từ LinkedIn",
    logo: (
      <span className="grid size-8 place-items-center rounded-full bg-[#0a66c2] text-lg leading-none font-[700] tracking-tight text-white">
        in
      </span>
    ),
  },
  {
    id: "drive",
    name: "Google Drive",
    account: demoCandidate.email,
    label: "Lưu bản sao CV",
    logo: (
      <span className="grid size-8 place-items-center rounded-full bg-emerald-50">
        <span className="size-(--icon-size-lg) bg-[conic-gradient(#fbbc04_0_33%,#4285f4_33%_66%,#0f9d58_66%)] [clip-path:polygon(50%_0,100%_90%,0_90%,50%_0,50%_34%,27%_73%,73%_73%,50%_34%)]" />
      </span>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    account: "@minh-anh",
    label: "Dùng kho mã làm nguồn hồ sơ",
    logo: (
      <span className="grid size-8 place-items-center rounded-full bg-neutral-800 text-white">
        <CodeXml className="size-(--icon-size-lg)" />
      </span>
    ),
  },
  {
    id: "calendar",
    name: "Google Calendar",
    account: demoCandidate.email,
    label: "Thêm lịch phỏng vấn",
    logo: (
      <span className="grid size-8 place-items-center rounded-full bg-blue-50 text-blue-600">
        <CalendarDays className="size-(--icon-size-lg)" />
      </span>
    ),
  },
] as const;

type Service = (typeof services)[number];
type ServiceId = Service["id"];

export function ConnectedServices() {
  const { settings, setSettings } = useDemo();
  const canHover = useDesktopHover();
  const [active, setActive] = useState<{ id: ServiceId; hover: boolean }>();
  const [notice, setNotice] = useState("");
  const closeTimer = useRef<number>(undefined);
  const focusedService = useRef<ServiceId>(undefined);
  const menu = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const picker = useRef<HTMLDialogElement>(null);
  const isConnected = ({ id }: Service) =>
    id === "gmail" ? settings.connected : settings[id] !== "disconnected";
  const connected = services.filter(isConnected);
  const available = services.filter((service) => !isConnected(service));

  useEffect(() => {
    if (!canHover)
      setActive((current) => (current?.hover ? undefined : current));
    return () => window.clearTimeout(closeTimer.current);
  }, [canHover]);

  function leave(event: PointerEvent, id: ServiceId) {
    if (!canHover || event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setActive((current) =>
        current?.id === id && current.hover ? undefined : current,
      );
    }, 220);
  }

  function setConnection({ id, name }: Service, connect: boolean) {
    setSettings(
      id === "gmail"
        ? gmailConnection(settings, connect)
        : { ...settings, [id]: connect ? "paused" : "disconnected" },
    );
    setActive(undefined);
    setNotice(`Đã ${connect ? "kết nối" : "ngắt kết nối"} ${name}.`);
    if (connect) picker.current?.close();
    else heading.current?.focus();
  }

  return (
    <section
      aria-labelledby="connected-services-heading"
      className="space-y-(--component-gap)"
    >
      <h2 id="connected-services-heading" className="text-xl font-semibold">
        Dịch vụ đã kết nối
      </h2>
      <div className="workspace-panel flex flex-col gap-2 p-(--panel-padding)">
        <h3 ref={heading} tabIndex={-1} className="setting-heading text-sm">
          Ứng dụng đã kết nối
        </h3>
        <div className="-ml-1.5 flex flex-wrap items-center gap-1">
          {connected.map((service) => {
            const { id, name, account, logo } = service;
            const open = active?.id === id;
            return (
              <Popover.Root
                key={id}
                open={open}
                onOpenChange={(next) =>
                  setActive(next ? { id, hover: false } : undefined)
                }
              >
                <Popover.Trigger
                  aria-label={`Cấu hình ${name}`}
                  className="hover:bg-muted data-[state=open]:bg-accent grid size-(--icon-button-size) cursor-pointer place-items-center rounded-full"
                  onPointerEnter={(event) => {
                    if (!canHover || event.pointerType !== "mouse") return;
                    window.clearTimeout(closeTimer.current);
                    if (!active || active.hover) setActive({ id, hover: true });
                  }}
                  onPointerLeave={(event) => leave(event, id)}
                  onClick={(event) => {
                    if (!open || !active.hover) return;
                    event.preventDefault();
                    menu.current
                      ?.querySelector<HTMLInputElement>("input")
                      ?.focus();
                  }}
                >
                  <span aria-hidden="true">{logo}</span>
                </Popover.Trigger>
                <Popover.Portal>
                  <Popover.Content
                    ref={menu}
                    aria-label={`Cấu hình ${name}`}
                    align="start"
                    sideOffset={6}
                    collisionPadding={12}
                    className="border-border bg-popover text-popover-foreground z-30 w-72 max-w-(--radix-popover-content-available-width) max-h-(--radix-popover-content-available-height) overflow-y-auto rounded-lg border p-(--cell-padding) shadow-md"
                    onOpenAutoFocus={(event) => {
                      if (active?.hover) event.preventDefault();
                    }}
                    onCloseAutoFocus={(event) => {
                      if (focusedService.current !== id) event.preventDefault();
                      else focusedService.current = undefined;
                    }}
                    onPointerEnter={() =>
                      window.clearTimeout(closeTimer.current)
                    }
                    onPointerLeave={(event) => leave(event, id)}
                    onFocus={() => {
                      focusedService.current = id;
                      setActive({ id, hover: false });
                    }}
                  >
                    <div className="flex items-center gap-(--control-padding) pb-(--row-padding)">
                      <span aria-hidden="true">{logo}</span>
                      <div className="min-w-0 text-sm">
                        <h4 className="font-semibold">
                          {name}{" "}
                          <span className="text-muted-foreground text-xs font-normal">
                            · Mẫu
                          </span>
                        </h4>
                        <p className="text-muted-foreground text-xs wrap-anywhere">
                          {account}
                        </p>
                      </div>
                    </div>
                    <div className="border-border divide-border divide-y border-y">
                      {id === "gmail" ? (
                        <>
                          <Permission
                            label="Gửi hồ sơ đã duyệt"
                            checked={settings.sending}
                            onChange={(sending) =>
                              setSettings({ ...settings, sending })
                            }
                          />
                          <Permission
                            label="Theo dõi phản hồi"
                            checked={settings.tracking}
                            onChange={(tracking) =>
                              setSettings({ ...settings, tracking })
                            }
                          />
                        </>
                      ) : (
                        <Permission
                          label={service.label}
                          checked={settings[id] === "enabled"}
                          onChange={(enabled) =>
                            setSettings({
                              ...settings,
                              [id]: enabled ? "enabled" : "paused",
                            })
                          }
                        />
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      className="text-destructive mt-(--row-padding) w-full justify-start px-2"
                      aria-label={`Ngắt kết nối ${name}`}
                      onClick={() => setConnection(service, false)}
                    >
                      <Unplug aria-hidden="true" /> Ngắt kết nối
                    </Button>
                  </Popover.Content>
                </Popover.Portal>
              </Popover.Root>
            );
          })}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-haspopup="dialog"
            aria-label="Thêm ứng dụng"
            title="Thêm ứng dụng"
            onClick={() => {
              setActive(undefined);
              picker.current?.showModal();
            }}
          >
            <span className="border-input grid size-8 place-items-center rounded-full border">
              <Plus aria-hidden="true" />
            </span>
          </Button>
        </div>
        <p
          role="status"
          className="text-muted-foreground text-sm empty:sr-only"
        >
          {notice}
        </p>
      </div>
      <Dialog dialogRef={picker} title="Thêm ứng dụng">
        {available.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            Tất cả ứng dụng mẫu đã được kết nối.
          </p>
        ) : (
          <div className="divide-border divide-y">
            {available.map((service) => (
              <button
                key={service.id}
                type="button"
                className="hover:bg-muted flex min-h-(--control-height) w-full cursor-pointer items-center gap-(--control-padding) rounded-md px-(--control-padding) py-(--row-padding) text-left text-sm font-medium"
                aria-label={`Kết nối ${service.name}`}
                onClick={() => setConnection(service, true)}
              >
                <span aria-hidden="true">{service.logo}</span>
                {service.name}
                <Plus className="ml-auto shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </Dialog>
    </section>
  );
}
