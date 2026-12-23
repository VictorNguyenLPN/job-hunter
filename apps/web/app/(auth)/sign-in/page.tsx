import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { CredentialsForm } from "../credentials-form";

export const metadata: Metadata = { title: "Đăng nhập" };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string | string[] }>;
}) {
  if (await getSession()) redirect("/");
  const { from } = await searchParams;

  return (
    <>
      <h1 className="text-[1.75rem]/9 font-bold tracking-tight md:text-4xl/11">
        Đăng nhập
      </h1>
      {from === "sign-up" && (
        <p
          className="bg-muted text-muted-foreground rounded-lg px-3 py-2 text-sm"
          role="status"
        >
          Dùng email và mật khẩu của bạn để đăng nhập.
        </p>
      )}
      <CredentialsForm mode="sign-in" />
      <p className="text-muted-foreground text-center text-sm">
        Chưa có tài khoản?{" "}
        <Link
          href="/sign-up"
          className="text-foreground inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
          Đăng ký
        </Link>
      </p>
    </>
  );
}
