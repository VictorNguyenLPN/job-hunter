"use client";

import {
  ArrowLeft,
  ArrowLeftFromLine,
  ArrowRightFromLine,
  Menu,
  X,
} from "@/components/ui/icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AccountMenu } from "@/components/account-menu";
import { BrandLink } from "@/components/brand-link";
import { SubscriptionIndicator } from "@/components/subscription-indicator";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { WorkspaceNavigation } from "@/components/workspace-navigation";
import type { AccountUser } from "@/lib/auth";
import { demoCandidate } from "@/lib/demo-data";

const desktopQuery = "(min-width: 48rem)";
const sidebarId = "workspace-sidebar";

export function MobileMenuButton() {
  return (
    <IconButton
      icon={Menu}
      label="Mở menu"
      aria-haspopup="dialog"
      aria-controls={sidebarId}
      className="-ml-2 shrink-0 md:hidden print:hidden [&_svg]:size-(--icon-size-lg)"
      onClick={() =>
        document
          .querySelector<HTMLDialogElement>("dialog#" + sidebarId)
          ?.showModal()
      }
    />
  );
}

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
    () => true,
  );
  const [desktopExpanded, setDesktopExpanded] = useState(true);
  const drawer = useRef<HTMLDialogElement>(null);
  const expanded = !isDesktop || desktopExpanded;
  const toggleLabel = expanded ? "Thu gọn thanh bên" : "Mở rộng thanh bên";

  useEffect(() => {
    const panel = drawer.current;
    if (!panel) return;
    let start: Touch | undefined;

    function startSwipe(event: TouchEvent) {
      const target = event.target;
      start =
        event.touches.length === 1 &&
        target instanceof Element &&
        !target.closest("dialog, input, textarea, select, [contenteditable]")
          ? event.touches[0]
          : undefined;
    }

    const endSwipe = (event: TouchEvent) => {
      const origin = start;
      start = undefined;
      if (!origin || event.touches.length || panel.open) return;
      const end = event.changedTouches[0];
      if (!end || end.identifier !== origin.identifier) return;
      const distance = end.clientX - origin.clientX;
      if (
        distance < 60 ||
        distance < 2 * Math.abs(end.clientY - origin.clientY)
      )
        return;
      event.preventDefault();
      panel.showModal();
    };

    document.addEventListener("touchstart", startSwipe, { passive: true });
    document.addEventListener("touchend", endSwipe, { passive: false });
    return () => {
      document.removeEventListener("touchstart", startSwipe);
      document.removeEventListener("touchend", endSwipe);
      panel.close();
    };
  }, [isDesktop]);

  function handleNavigate() {
    drawer.current?.close();
  }

  const content = (
    <div className="flex h-full flex-col gap-(--field-gap) overflow-y-auto overscroll-contain px-2 py-(--row-padding)">
      <div className="sidebar-expanded:justify-between sidebar-expanded:gap-(--field-gap) sidebar-expanded:pl-(--control-padding) flex items-center justify-center">
        <div className="sidebar-expanded:block hidden min-w-0 flex-1">
          {settings ? (
            <Link
              href="/"
              onNavigate={handleNavigate}
              className="hover:text-sidebar-accent-foreground flex min-h-(--control-height) min-w-0 flex-1 items-center gap-2 overflow-hidden text-sm font-medium whitespace-nowrap underline-offset-4 hover:underline"
            >
              <ArrowLeft
                aria-hidden="true"
                className="text-foreground shrink-0"
              />
              Về trang chủ
            </Link>
          ) : (
            <BrandLink variant="wordmark" onNavigate={handleNavigate} />
          )}
        </div>
        {isDesktop ? (
          <Button
            variant="ghost"
            size="icon"
            aria-label={toggleLabel}
            aria-controls={sidebarId}
            aria-expanded={expanded}
            title={toggleLabel}
            className="group/toggle sidebar-expanded:justify-end shrink-0 hover:bg-transparent active:bg-transparent [&_svg]:size-(--icon-size-lg)"
            onClick={() => setDesktopExpanded(!desktopExpanded)}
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
        ) : (
          <IconButton icon={X} label="Đóng menu" onClick={handleNavigate} />
        )}
      </div>
      <WorkspaceNavigation
        compact={!expanded}
        onNavigate={handleNavigate}
        pathname={pathname}
        settings={settings}
      />
      <footer className="border-border sidebar-expanded:grid-cols-[minmax(0,1fr)_auto] mt-auto grid items-center gap-1 border-t pt-(--field-gap)">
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
    </div>
  );

  return isDesktop ? (
    <aside
      id={sidebarId}
      aria-label="Thanh bên"
      data-sidebar-expanded={expanded}
      className="border-border bg-sidebar sticky top-0 z-20 hidden h-svh w-16 border-r data-[sidebar-expanded=true]:w-72 md:block print:hidden"
    >
      {content}
    </aside>
  ) : (
    <dialog
      ref={drawer}
      id={sidebarId}
      aria-label="Menu điều hướng"
      data-sidebar-expanded="true"
      className="mobile-sidebar bg-sidebar text-foreground backdrop:bg-foreground/30 fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-[calc(100%-2rem)] p-0 md:hidden print:hidden"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleNavigate();
      }}
    >
      {content}
    </dialog>
  );
}
