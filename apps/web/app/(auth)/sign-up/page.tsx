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
      <h1>Tạo tài khoản</h1>
      <CredentialsForm mode="sign-up" />
      <p className="text-muted-foreground text-center text-sm">
        Đã có tài khoản?{" "}
        <Link
          href="/sign-in"
          className="text-foreground inline-flex min-h-(--control-height) items-center font-semibold underline underline-offset-4"
        >
          Đăng nhập
        </Link>
      </p>
    </>
  );
}
