"use client";

import { ArrowLeft, ArrowLeftFromLine, ArrowRightFromLine } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useSyncExternalStore } from "react";
import { AccountMenu } from "@/components/account-menu";
import { BrandLink } from "@/components/brand-link";
import { SubscriptionIndicator } from "@/components/subscription-indicator";
import { Button } from "@/components/ui/button";
import { WorkspaceNavigation } from "@/components/workspace-navigation";
import type { AccountUser } from "@/lib/auth";
import { demoCandidate } from "@/lib/demo-data";

const desktopQuery = "(min-width: 48rem)";

function subscribeToViewport(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function WorkspaceSidebar({ user }: { user: AccountUser }) {
  const pathname = usePathname();
  const settings =
    pathname === "/settings" || pathname.startsWith("/settings/");
  const isDesktop = useSyncExternalStore(
    subscribeToViewport,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  );
  const [desktopExpanded, setDesktopExpanded] = useState(true);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const expanded = isDesktop ? desktopExpanded : mobileExpanded;
  const overlayOpen = !isDesktop && mobileExpanded;
  const toggleLabel = expanded ? "Thu gọn thanh bên" : "Mở rộng thanh bên";

  function closeOverlay(restoreFocus: boolean) {
    setMobileExpanded(false);
    if (restoreFocus) toggleRef.current?.focus();
  }

  function handleNavigate() {
    if (overlayOpen) closeOverlay(false);
  }

  return (
    <div
      data-sidebar-mobile-expanded={mobileExpanded}
      data-sidebar-desktop-expanded={desktopExpanded}
      className="sticky top-0 z-20 w-16 md:data-[sidebar-desktop-expanded=true]:w-64"
    >
      {overlayOpen && (
        <div
          aria-hidden="true"
          className="bg-foreground/20 fixed inset-0"
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => closeOverlay(true)}
        />
      )}
      <aside
        id="workspace-sidebar"
        aria-label="Thanh bên"
        className="border-border bg-card sidebar-expanded:w-72 sidebar-expanded:pr-3 relative flex h-svh w-full flex-col gap-2 overflow-y-auto border px-2 py-3"
        onKeyDown={(event) => {
          if (
            event.key === "Escape" &&
            !event.defaultPrevented &&
            overlayOpen
          ) {
            closeOverlay(true);
          }
        }}
        onBlur={(event) => {
          if (
            overlayOpen &&
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            closeOverlay(false);
          }
        }}
      >
        <div
          className={`sidebar-expanded:justify-between sidebar-expanded:gap-2 flex items-center justify-center ${expanded ? "pl-3" : " pl-0"}`}
        >
          <div className="sidebar-expanded:block hidden min-w-0 flex-1">
            {settings ? (
              <Link
                href="/"
                onNavigate={handleNavigate}
                className="hover:text-accent-foreground flex min-h-11 min-w-0 flex-1 items-center gap-2 text-sm font-semibold"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="text-foreground size-4 shrink-0"
                />
                Về trang chủ
              </Link>
            ) : (
              <BrandLink variant="wordmark" onNavigate={handleNavigate} />
            )}
          </div>
          <Button
            ref={toggleRef}
            variant="ghost"
            size="icon"
            aria-label={toggleLabel}
            aria-controls="workspace-sidebar"
            aria-expanded={expanded}
            title={toggleLabel}
            className="group/toggle sidebar-expanded:justify-end shrink-0 hover:bg-transparent active:bg-transparent [&_svg]:size-5"
            onClick={() => {
              if (isDesktop) setDesktopExpanded(!expanded);
              else setMobileExpanded(!expanded);
            }}
          >
            <ArrowLeftFromLine
              aria-hidden="true"
              className="sidebar-expanded:block hidden"
            />
            <span
              aria-hidden="true"
              className="sidebar-expanded:hidden contents"
            >
              <span className="w-(--brand-mark-size) group-hover/toggle:hidden group-focus-visible/toggle:hidden">
                <Image
                  src="/brand/mark.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="h-auto w-full dark:hidden"
                />
                <Image
                  src="/brand/mark-dark.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="hidden h-auto w-full dark:block"
                />
              </span>
              <ArrowRightFromLine
                aria-hidden="true"
                className="hidden group-hover/toggle:block group-focus-visible/toggle:block"
              />
            </span>
          </Button>
        </div>
        <WorkspaceNavigation
          compact={!expanded}
          onNavigate={handleNavigate}
          pathname={pathname}
          settings={settings}
        />
        <footer className="border-border sidebar-expanded:grid-cols-[minmax(0,1fr)_auto] mt-auto grid items-center gap-1 border-t pt-2">
          <div className="min-w-0">
            <AccountMenu
              user={user}
              expanded={expanded}
              isDesktop={isDesktop}
              onNavigate={handleNavigate}
            />
          </div>
          {expanded && (
            <SubscriptionIndicator
              {...demoCandidate.subscription}
              isDesktop={isDesktop}
              onNavigate={handleNavigate}
            />
          )}
        </footer>
      </aside>
    </div>
  );
}
