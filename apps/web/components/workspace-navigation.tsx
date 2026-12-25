"use client";

import {
  Activity,
  BriefcaseBusiness,
  CircleHelp,
  CreditCard,
  FileText,
  LayoutGrid,
  Palette,
  SlidersHorizontal,
  Workflow,
  Trash2,
  UserRound,
} from "@/components/ui/icons";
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
      { href: "/settings/help", label: "Trợ giúp", icon: CircleHelp },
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
      className="space-y-(--component-gap)"
    >
      {sections.map(({ heading, links }) => (
        <div key={links[0].href}>
          {heading && (
            <h2 className="text-muted-foreground sidebar-expanded:visible invisible truncate px-(--control-padding) pb-1 text-xs font-medium">
              {heading}
            </h2>
          )}
          <ul className="space-y-(--nav-gap)" aria-label={heading}>
            {links.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href || pathname.startsWith(`${href}/`);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onNavigate={onNavigate}
                    title={compact ? label : undefined}
                    className={cn(
                      "flex min-h-(--control-height) items-center gap-(--control-padding) rounded-lg py-(--row-padding) pr-2 pl-(--control-padding) text-sm leading-5 font-medium",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "hover:bg-sidebar-hover",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-(--icon-size-lg) shrink-0"
                    />
                    <span className="sr-only sidebar-expanded:not-sr-only sidebar-expanded:truncate">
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
