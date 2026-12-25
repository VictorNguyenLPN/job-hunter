"use client";

import Link from "next/link";
import { useRef } from "react";
import { ContactDialog } from "@/components/contact-dialog";
import { BookOpen, ChevronRight, Mail, Shield } from "@/components/ui/icons";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

const links = [
  { href: "/settings/help/guide", label: "Hướng dẫn sử dụng", icon: BookOpen },
  { href: "/settings/help/policy", label: "Chính sách bản mẫu", icon: Shield },
];

const rowClass =
  "flex w-full cursor-pointer items-center gap-(--control-padding) py-(--cell-padding) text-left text-sm font-medium hover:text-accent-foreground focus-visible:outline-ring";

export function HelpPanel({ loading = false }: { loading?: boolean }) {
  const contactRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <div className="workspace-panel workspace-rows">
        {links.map(({ href, label, icon: Icon }) =>
          loading ? (
            <div key={href} className={rowClass}>
              <Skeleton className="size-(--icon-size)" />
              <SkeletonText>{label}</SkeletonText>
              <Skeleton className="ml-auto size-(--icon-size)" />
            </div>
          ) : (
            <Link key={href} href={href} className={rowClass}>
              <Icon aria-hidden="true" className="shrink-0" />
              {label}
              <ChevronRight
                aria-hidden="true"
                className="text-muted-foreground ml-auto shrink-0"
              />
            </Link>
          ),
        )}
        {loading ? (
          <div className={rowClass}>
            <Skeleton className="size-(--icon-size)" />
            <SkeletonText>Liên hệ</SkeletonText>
          </div>
        ) : (
          <button
            ref={triggerRef}
            type="button"
            className={rowClass}
            aria-haspopup="dialog"
            onClick={() => contactRef.current?.showModal()}
          >
            <Mail aria-hidden="true" className="shrink-0" />
            Liên hệ
          </button>
        )}
      </div>
      {!loading && (
        <ContactDialog
          dialogRef={contactRef}
          onClose={() => triggerRef.current?.focus()}
        />
      )}
    </>
  );
}
