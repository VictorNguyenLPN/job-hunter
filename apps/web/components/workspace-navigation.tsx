"use client";

import {
  Activity,
  BriefcaseBusiness,
  CreditCard,
  FileText,
  LayoutGrid,
  Palette,
  SlidersHorizontal,
  Workflow,
  Trash2,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const destinations = [
  { href: "/", label: "Tổng quan", icon: LayoutGrid },
  { href: "/profile", label: "Hồ sơ", icon: UserRound },
  { href: "/jobs", label: "Việc làm", icon: BriefcaseBusiness },
  { href: "/cv", label: "CV", icon: FileText },
] as const;

const settingsSections = [
  {
    heading: "Tài khoản",
    links: [
      { href: "/settings/account", label: "Tài khoản", icon: UserRound },
      { href: "/settings/usage", label: "Mức sử dụng", icon: Activity },
      { href: "/settings/billing", label: "Thanh toán", icon: CreditCard },
      { href: "/settings/trash", label: "Thùng rác", icon: Trash2 },
    ],
  },
  {
    heading: "Ứng dụng",
    links: [
      { href: "/settings/automation", label: "Tự động hóa", icon: Workflow },
      { href: "/settings/appearance", label: "Giao diện", icon: Palette },
      {
        href: "/settings/developer",
        label: "Nhà phát triển",
        icon: SlidersHorizontal,
      },
    ],
  },
] as const;

export function WorkspaceNavigation({
  compact,
  onNavigate,
  pathname,
  settings,
}: {
  compact: boolean;
  onNavigate: () => void;
  pathname: string;
  settings: boolean;
}) {
  const sections = settings
    ? settingsSections
    : [{ heading: undefined, links: destinations }];

  return (
    <nav
      aria-label={settings ? "Cài đặt" : "Không gian làm việc"}
      className="space-y-4"
    >
      {sections.map(({ heading, links }) => (
        <div key={links[0].href}>
          {heading && (
            <h2 className="text-muted-foreground sidebar-expanded:visible invisible truncate pr-3 pb-1 pl-3.5 text-xs font-medium">
              {heading}
            </h2>
          )}
          <ul className="space-y-1" aria-label={heading}>
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onNavigate={onNavigate}
                    title={compact ? label : undefined}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-lg pr-3 pl-3.5 text-sm font-medium",
                      active
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-muted",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    <span className="sr-only sidebar-expanded:not-sr-only">
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
