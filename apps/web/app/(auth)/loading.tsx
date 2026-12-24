"use client";

import { usePathname } from "next/navigation";
import { Line, LoadingContent, Skeleton } from "@/components/ui/skeleton";

export default function AuthLoading() {
  const signingUp = usePathname() === "/sign-up";
  return (
    <LoadingContent className="space-y-(--cell-padding)">
      <h1>{signingUp ? "Tạo tài khoản" : "Đăng nhập"}</h1>
      <div className="space-y-(--cell-padding)">
        {Array.from({ length: signingUp ? 4 : 2 }, (_, index) => (
          <div key={index} className="space-y-(--field-gap)">
            <Line className="w-20 text-sm" />
            <Skeleton className="h-(--control-height) w-full rounded-lg" />
            {signingUp && index === 2 && <Line className="w-28 text-xs" />}
          </div>
        ))}
        <Skeleton className="h-(--control-height) w-full rounded-lg" />
      </div>
      <div className="flex h-(--control-height) items-center justify-center">
        <Line className="w-48 text-sm" />
      </div>
    </LoadingContent>
  );
}
