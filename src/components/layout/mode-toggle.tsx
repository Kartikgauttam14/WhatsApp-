"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

import { useTranslations } from "next-intl";

/**
 * Light/dark mode toggle — a single icon button that flips the app
 * between the two modes. Sun shows in light mode (click → go dark),
 * moon shows in dark mode (click → go light); the label always names
 * the destination so screen-reader users hear what the click does.
 *
 * 40×40 hit target to match the header's other touch controls.
 */
export function ModeToggle({ className }: { className?: string }) {
  const t = useTranslations("ModeToggle");
  const { mode, toggleMode } = useTheme();
  const goingTo = mode === "dark" ? "light" : "dark";
  const switchLabel = t("switchMode", { mode: goingTo });
  
  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={switchLabel}
      title={switchLabel}
      className={cn(
        "group flex h-9 w-9 items-center justify-center rounded-xl border border-border/50 bg-card/40 text-muted-foreground transition-all duration-150 hover:bg-muted hover:border-border hover:text-foreground active:scale-95 shadow-2xs",
        className,
      )}
    >
      {mode === "dark" ? (
        <Moon className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110 text-amber-300" />
      ) : (
        <Sun className="h-4 w-4 transition-transform duration-200 group-hover:rotate-45 group-hover:scale-110 text-amber-500" />
      )}
    </button>
  );
}
