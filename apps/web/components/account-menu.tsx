"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { CircleHelp, LogOut, Palette, Settings } from "@/components/ui/icons";
import Link from "next/link";
import { useState } from "react";
import { AccountAvatar } from "@/components/default-avatar";
import type { AccountUser } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const itemClass =
  "flex min-h-(--button-height) cursor-pointer items-center gap-(--field-gap) rounded-md px-(--button-padding) py-(--button-padding-y) text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring [&_svg]:shrink-0";
const actionClass = cn(itemClass, "md:data-highlighted:bg-muted");

function AccountIdentity({
  user,
  hideWhenCollapsed = false,
  emailId,
}: {
  user: AccountUser;
  hideWhenCollapsed?: boolean;
  emailId?: string;
}) {
  return (
    <>
      <AccountAvatar accountId={user.id} image={user.image} />
      <span
        className={cn(
          "min-w-0 flex-1 text-left",
          hideWhenCollapsed && "sidebar-expanded:block hidden",
        )}
      >
        <span
          className="block truncate text-sm font-semibold"
          title={user.name}
        >
          {user.name}
        </span>
        <span
          id={emailId}
          title={user.email}
          className="text-muted-foreground block truncate text-xs"
        >
          {user.email}
        </span>
      </span>
    </>
  );
}

export function AccountMenu({
  user,
  expanded,
  onNavigate,
}: {
  user: AccountUser;
  expanded: boolean;
  onNavigate: () => void;
}) {
  const label = `Tài khoản ${user.name}`;
  const emailId = expanded ? "sidebar-account-email" : undefined;
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);

  async function signOut() {
    setSigningOut(true);
    setSignOutError(false);
    try {
      const result = await authClient.signOut();
      if (!result.error) {
        window.location.replace("/sign-in");
        return;
      }
    } catch {
      // Keep the menu open so the user can retry.
    }
    setSigningOut(false);
    setSignOutError(true);
  }

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label={label}
        aria-describedby={emailId}
        title={expanded ? undefined : label}
        className="hover:bg-sidebar-hover data-[state=open]:bg-muted flex min-h-(--control-height) w-full cursor-pointer items-center gap-(--control-padding) rounded-lg px-2"
      >
        <AccountIdentity user={user} hideWhenCollapsed emailId={emailId} />
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        side={expanded ? "top" : "right"}
        align={expanded ? "start" : "end"}
        sideOffset={8}
        collisionPadding={8}
        className="border-border bg-popover text-popover-foreground z-30 w-60 max-w-(--radix-dropdown-menu-content-available-width) max-h-(--radix-dropdown-menu-content-available-height) overflow-y-auto rounded-lg border p-1 shadow-md"
      >
        <DropdownMenu.Group aria-label="Thao tác tài khoản">
          <DropdownMenu.Item asChild className={actionClass}>
            <Link href="/settings" onNavigate={onNavigate}>
              <Settings aria-hidden="true" /> Cài đặt
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Item asChild className={actionClass}>
            <Link href="/settings/appearance" onNavigate={onNavigate}>
              <Palette aria-hidden="true" /> Giao diện
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Item asChild className={actionClass}>
            <Link href="/settings/help" onNavigate={onNavigate}>
              <CircleHelp aria-hidden="true" /> Trợ giúp
            </Link>
          </DropdownMenu.Item>
        </DropdownMenu.Group>

        <DropdownMenu.Separator className="bg-border my-1 h-px" />
        <DropdownMenu.Item
          disabled={signingOut}
          onSelect={(event) => {
            event.preventDefault();
            void signOut();
          }}
          className={cn(
            itemClass,
            "text-destructive md:data-highlighted:bg-destructive md:data-highlighted:text-destructive-foreground",
          )}
        >
          <LogOut aria-hidden="true" />{" "}
          {signingOut ? "Đang đăng xuất…" : "Đăng xuất"}
        </DropdownMenu.Item>
        {signOutError && (
          <p className="text-destructive px-3 py-2 text-sm" role="alert">
            Chưa thể đăng xuất. Vui lòng thử lại.
          </p>
        )}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
