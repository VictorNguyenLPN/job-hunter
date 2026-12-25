"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  CircleHelp,
  LogOut,
  Mail,
  Palette,
  Settings,
  Shield,
} from "@/components/ui/icons";
import Link from "next/link";
import { useRef, useState } from "react";
import { ContactDialog } from "@/components/contact-dialog";
import { AccountAvatar } from "@/components/default-avatar";
import type { AccountUser } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const itemClass =
  "flex min-h-(--button-height) cursor-pointer items-center gap-(--field-gap) rounded-md px-(--button-padding) py-(--button-padding-y) text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring [&_svg]:shrink-0";
const actionClass = cn(itemClass, "md:data-highlighted:bg-muted");

function HelpMenuItems({
  onNavigate,
  onContact,
}: {
  onNavigate: () => void;
  onContact: () => void;
}) {
  return (
    <>
      <DropdownMenu.Item asChild className={actionClass}>
        <Link href="/help/guide" onNavigate={onNavigate}>
          <BookOpen aria-hidden="true" /> Hướng dẫn sử dụng
        </Link>
      </DropdownMenu.Item>
      <DropdownMenu.Item asChild className={actionClass}>
        <Link href="/help/policy" onNavigate={onNavigate}>
          <Shield aria-hidden="true" /> Chính sách
        </Link>
      </DropdownMenu.Item>
      <DropdownMenu.Item className={actionClass} onSelect={onContact}>
        <Mail aria-hidden="true" /> Liên hệ
      </DropdownMenu.Item>
    </>
  );
}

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
  isDesktop,
  onNavigate,
}: {
  user: AccountUser;
  expanded: boolean;
  isDesktop: boolean;
  onNavigate: () => void;
}) {
  const label = `Tài khoản ${user.name}`;
  const emailId = expanded ? "sidebar-account-email" : undefined;
  const [mobileHelpOpen, setMobileHelpOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const helpItemRef = useRef<HTMLDivElement>(null);
  const helpBackRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDialogElement>(null);

  function openContact() {
    contactRef.current?.showModal();
  }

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
    <>
      <DropdownMenu.Root
        modal={false}
        onOpenChange={(open) => {
          if (!open) setMobileHelpOpen(false);
        }}
      >
        <DropdownMenu.Trigger
          ref={triggerRef}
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
          onCloseAutoFocus={(event) => {
            if (contactRef.current?.open) event.preventDefault();
          }}
          className="border-border bg-popover text-popover-foreground z-30 w-60 max-w-(--radix-dropdown-menu-content-available-width) max-h-(--radix-dropdown-menu-content-available-height) overflow-y-auto rounded-lg border p-1 shadow-md"
        >
          {!isDesktop && mobileHelpOpen ? (
            <>
              <DropdownMenu.Item
                ref={helpBackRef}
                className={actionClass}
                onSelect={(event) => {
                  event.preventDefault();
                  setMobileHelpOpen(false);
                  requestAnimationFrame(() => helpItemRef.current?.focus());
                }}
              >
                <ArrowLeft aria-hidden="true" /> Quay lại
              </DropdownMenu.Item>
              <DropdownMenu.Separator className="bg-border my-1 h-px" />
              <HelpMenuItems onNavigate={onNavigate} onContact={openContact} />
            </>
          ) : (
            <>
              {/* <DropdownMenu.Label className="flex min-w-0 items-center gap-3 px-2 py-2">
                <AccountIdentity user={user} />
              </DropdownMenu.Label> */}

              {/* <DropdownMenu.Separator className="bg-border my-1 h-px" /> */}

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
                {isDesktop ? (
                  <DropdownMenu.Sub>
                    <DropdownMenu.SubTrigger
                      className={cn(actionClass, "data-[state=open]:bg-muted")}
                    >
                      <CircleHelp aria-hidden="true" /> Trợ giúp
                      <ChevronRight aria-hidden="true" className="ml-auto" />
                    </DropdownMenu.SubTrigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.SubContent
                        sideOffset={6}
                        alignOffset={-4}
                        collisionPadding={8}
                        className="border-border bg-popover text-popover-foreground z-30 w-48 max-h-(--radix-dropdown-menu-content-available-height) overflow-y-auto rounded-lg border p-1 shadow-md"
                      >
                        <HelpMenuItems
                          onNavigate={onNavigate}
                          onContact={openContact}
                        />
                      </DropdownMenu.SubContent>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Sub>
                ) : (
                  <DropdownMenu.Item
                    ref={helpItemRef}
                    className={actionClass}
                    onSelect={(event) => {
                      event.preventDefault();
                      setMobileHelpOpen(true);
                      requestAnimationFrame(() => helpBackRef.current?.focus());
                    }}
                  >
                    <CircleHelp aria-hidden="true" /> Trợ giúp
                    <ChevronRight aria-hidden="true" className="ml-auto" />
                  </DropdownMenu.Item>
                )}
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
            </>
          )}
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <ContactDialog
        dialogRef={contactRef}
        onClose={() => triggerRef.current?.focus()}
      />
    </>
  );
}
