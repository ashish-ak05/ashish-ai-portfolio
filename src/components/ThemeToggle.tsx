"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function handleToggle() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={handleToggle}
      aria-label="Toggle light and dark theme"
      title="Toggle light / dark theme"
      className="border border-border/80 bg-card/70 text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      <Sun className="hidden size-4 text-emerald-500 dark:block" />
      <Moon className="block size-4 text-zinc-700 dark:hidden" />
    </Button>
  );
}
