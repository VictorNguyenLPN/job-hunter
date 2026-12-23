import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { CredentialsForm } from "../credentials-form";

export const metadata: Metadata = { title: "Đăng ký" };

export default async function SignUpPage() {
  if (await getSession()) redirect("/");

  return (
    <>
      <h1 className="text-[1.75rem]/9 font-bold tracking-tight md:text-4xl/11">
        Tạo tài khoản
      </h1>
      <CredentialsForm mode="sign-up" />
      <p className="text-muted-foreground text-center text-sm">
        Đã có tài khoản?{" "}
        <Link
          href="/sign-in"
          className="text-foreground inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
          Đăng nhập
        </Link>
      </p>
    </>
  );
}
