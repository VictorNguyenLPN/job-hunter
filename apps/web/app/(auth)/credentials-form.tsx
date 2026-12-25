"use client";

import { CircleAlert, Mail, UserRound } from "@/components/ui/icons";
import { useRef, useState, type FormEvent } from "react";
import { z } from "zod/mini";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordField } from "@/components/ui/password-field";
import { authClient } from "@/lib/auth-client";
import { accountNameLimit } from "@/lib/auth-fields.mts";

const emailSchema = z.email();
const emailRequiredMessage = "Nhập địa chỉ email.";
const emailFormatMessage = "Nhập email đúng định dạng, ví dụ ban@example.com.";

export function CredentialsForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const emailInput = useRef<HTMLInputElement>(null);
  const signingUp = mode === "sign-up";
  const retryMessage = signingUp
    ? "Chưa thể đăng ký. Vui lòng thử lại."
    : "Chưa thể đăng nhập. Vui lòng thử lại.";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email")).trim();
    if (!emailSchema.safeParse(email).success) {
      setEmailError(email ? emailFormatMessage : emailRequiredMessage);
      emailInput.current?.focus();
      return;
    }
    const password = String(fields.get("password"));
    if (signingUp && password !== fields.get("password-confirmation")) {
      setError("Hai mật khẩu chưa khớp.");
      return;
    }
    setPending(true);
    setError("");

    try {
      const result = signingUp
        ? await authClient.signUp.email({
            name: String(fields.get("name")).trim(),
            email,
            password,
          })
        : await authClient.signIn.email({ email, password });
      if (!result.error) {
        window.location.replace(signingUp ? "/sign-in?from=sign-up" : "/");
        return;
      }

      if (!signingUp && result.error.status === 401) {
        setError("Email hoặc mật khẩu không đúng.");
      } else if (result.error.status === 429) {
        setError("Bạn đã thử quá nhiều lần. Vui lòng thử lại sau.");
      } else if (
        signingUp &&
        (result.error.status === 400 || result.error.status === 422)
      ) {
        setError("Kiểm tra lại họ tên, email và mật khẩu.");
      } else {
        setError(retryMessage);
      }
    } catch {
      setError(retryMessage);
    }

    setPending(false);
  }

  return (
    <form
      className="space-y-(--cell-padding)"
      method="post"
      aria-busy={pending}
      onSubmit={submit}
    >
      {signingUp && (
        <div className="space-y-(--field-gap)">
          <Label htmlFor="name">Họ và tên</Label>
          <div className="relative">
            <UserRound aria-hidden="true" className="input-icon" />
            <Input
              id="name"
              name="name"
              autoComplete="name"
              maxLength={accountNameLimit}
              required
            />
          </div>
        </div>
      )}
      <div className="space-y-(--field-gap)">
        <Label htmlFor="email">Email</Label>
        <div className="relative">
          <Mail aria-hidden="true" className="input-icon" />
          <Input
            ref={emailInput}
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="ban@example.com"
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "email-error" : undefined}
            onChange={() => setEmailError("")}
            onBlur={(event) => {
              const email = event.currentTarget.value.trim();
              if (email && !emailSchema.safeParse(email).success) {
                setEmailError(emailFormatMessage);
              }
            }}
            onInvalid={(event) => {
              event.preventDefault();
              setEmailError(
                event.currentTarget.validity.valueMissing
                  ? emailRequiredMessage
                  : emailFormatMessage,
              );
              event.currentTarget.focus();
            }}
            required
          />
        </div>
        {emailError && (
          <p id="email-error" className="text-destructive text-sm" role="alert">
            {emailError}
          </p>
        )}
      </div>
      <PasswordField
        id="password"
        label="Mật khẩu"
        newPassword={signingUp}
        showRequirements={signingUp}
      />
      {signingUp && (
        <PasswordField
          id="password-confirmation"
          label="Nhập lại mật khẩu"
          newPassword
        />
      )}
      {error && (
        <p
          className="border-destructive/20 bg-destructive/10 text-destructive flex items-start gap-2 rounded-lg border px-3 py-2.5 text-sm"
          role="alert"
        >
          <CircleAlert className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="w-full">
        {signingUp
          ? pending
            ? "Đang đăng ký…"
            : "Đăng ký"
          : pending
            ? "Đang đăng nhập…"
            : "Đăng nhập"}
      </Button>
    </form>
  );
}
