"use client";

import { Moon, Sun } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { updateWorkspaceAppearance } from "@/lib/workspace-appearance";
import { loadAppearance } from "../../../assets/brand/appearance";

export function toggleTheme() {
  const appearance = loadAppearance();
  const theme = document.documentElement.classList.contains("dark")
    ? "light"
    : "dark";
  updateWorkspaceAppearance({ ...appearance, theme });
}

export function ThemeToggle() {
  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      <Moon aria-hidden="true" className="dark:hidden" />
      <Sun aria-hidden="true" className="hidden dark:block" />
      <span className="sr-only dark:hidden">Bật giao diện tối</span>
      <span className="sr-only hidden dark:inline">Bật giao diện sáng</span>
    </Button>
  );
}
