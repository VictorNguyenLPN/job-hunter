"use client";

import {
  CircleAlert,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { z } from "zod/mini";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import {
  accountNameLimit,
  accountPasswordMaxLength,
  accountPasswordMinLength,
} from "@/lib/auth-fields.mts";

const fieldIcon =
  "text-muted-foreground pointer-events-none absolute top-1/2 left-(--control-padding) size-4 -translate-y-1/2";
const emailSchema = z.email();
const emailRequiredMessage = "Nhập địa chỉ email.";
const emailFormatMessage = "Nhập email đúng định dạng, ví dụ ban@example.com.";

function PasswordField({
  id,
  signingUp,
}: {
  id: "password" | "password-confirmation";
  signingUp: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [passwordTooShort, setPasswordTooShort] = useState(false);
  const confirmation = id === "password-confirmation";
  const visibilityLabel = confirmation ? "mật khẩu xác nhận" : "mật khẩu";
  const showRequirements = signingUp && !confirmation;

  return (
    <div className="space-y-(--field-gap)">
      <Label htmlFor={id}>
        {confirmation ? "Nhập lại mật khẩu" : "Mật khẩu"}
      </Label>
      <div className="relative">
        <LockKeyhole aria-hidden="true" className={fieldIcon} />
        <Input
          id={id}
          name={id}
          type={showPassword ? "text" : "password"}
          autoComplete={signingUp ? "new-password" : "current-password"}
          className="h-(--control-height) pr-[calc(var(--icon-button-size)+0.25rem)] pl-[calc(var(--control-padding)+1.75rem)]"
          aria-describedby={
            showRequirements ? "password-requirements" : undefined
          }
          onChange={
            showRequirements
              ? (event) => {
                  const { length } = event.currentTarget.value;
                  setPasswordTooShort(
                    length > 0 && length < accountPasswordMinLength,
                  );
                }
              : undefined
          }
          minLength={signingUp ? accountPasswordMinLength : undefined}
          maxLength={accountPasswordMaxLength}
          required
        />
        <Button
          size="icon"
          variant="ghost"
          className="text-muted-foreground absolute inset-y-0 right-0.5 my-auto focus-visible:-outline-offset-2"
          aria-controls={id}
          aria-label={`${showPassword ? "Ẩn" : "Hiện"} ${visibilityLabel}`}
          onClick={() => setShowPassword((visible) => !visible)}
        >
          {showPassword ? (
            <EyeOff aria-hidden="true" />
          ) : (
            <Eye aria-hidden="true" />
          )}
        </Button>
      </div>
      {showRequirements && (
        <p
          id="password-requirements"
          className={`text-xs ${passwordTooShort ? "text-destructive" : "text-muted-foreground"}`}
        >
          Ít nhất {accountPasswordMinLength} ký tự.
        </p>
      )}
    </div>
  );
}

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
            <UserRound aria-hidden="true" className={fieldIcon} />
            <Input
              id="name"
              name="name"
              autoComplete="name"
              className="h-(--control-height) pl-[calc(var(--control-padding)+1.75rem)]"
              maxLength={accountNameLimit}
              required
            />
          </div>
        </div>
      )}
      <div className="space-y-(--field-gap)">
        <Label htmlFor="email">Email</Label>
        <div className="relative">
          <Mail aria-hidden="true" className={fieldIcon} />
          <Input
            ref={emailInput}
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="ban@example.com"
            className="h-(--control-height) pl-[calc(var(--control-padding)+1.75rem)]"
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
      <PasswordField id="password" signingUp={signingUp} />
      {signingUp && <PasswordField id="password-confirmation" signingUp />}
      {error && (
        <p
          className="border-destructive/20 bg-destructive/10 text-destructive flex items-start gap-2 rounded-lg border px-3 py-2.5 text-sm"
          role="alert"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={pending}
        className="h-(--control-height) w-full"
      >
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
