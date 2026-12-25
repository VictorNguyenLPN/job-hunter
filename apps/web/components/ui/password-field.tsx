"use client";

import { Eye, EyeOff, LockKeyhole } from "@/components/ui/icons";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  accountPasswordMaxLength,
  accountPasswordMinLength,
} from "@/lib/auth-fields.mts";

export function PasswordField({
  id,
  label,
  newPassword = false,
  showRequirements = false,
}: {
  id: string;
  label: string;
  newPassword?: boolean;
  showRequirements?: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [passwordTooShort, setPasswordTooShort] = useState(false);
  return (
    <div className="space-y-(--field-gap)">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <LockKeyhole aria-hidden="true" className="input-icon" />
        <Input
          id={id}
          name={id}
          type={showPassword ? "text" : "password"}
          autoComplete={newPassword ? "new-password" : "current-password"}
          className="pr-[calc(var(--button-height)+0.25rem)]"
          aria-describedby={showRequirements ? `${id}-requirements` : undefined}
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
          minLength={newPassword ? accountPasswordMinLength : undefined}
          maxLength={accountPasswordMaxLength}
          required
        />
        <Button
          variant="ghost"
          className="text-muted-foreground absolute inset-y-0 right-0.5 my-auto size-(--button-height) p-0 focus-visible:-outline-offset-2"
          aria-controls={id}
          aria-label={`${showPassword ? "Ẩn" : "Hiện"} ${label.toLowerCase()}`}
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
          id={`${id}-requirements`}
          className={`text-xs ${passwordTooShort ? "text-destructive" : "text-muted-foreground"}`}
        >
          Ít nhất {accountPasswordMinLength} ký tự.
        </p>
      )}
    </div>
  );
}
