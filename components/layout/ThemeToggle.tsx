"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    // Menggunakan queueMicrotask untuk menghindari warning "synchronous setState"
    // sekaligus memastikan transisi UI tetap instan setelah render klien pertama.
    queueMicrotask(() => {
      setMounted(true);
    });
  }, []);

  if (!mounted) {
    // Skeleton loader untuk mencegah layout shift
    return <div className="w-8 sm:w-20 h-6 bg-muted rounded-full opacity-50 animate-pulse" />;
  }

  return (
    <div className="flex items-center space-x-2">
      <Sun className="hidden sm:block h-4 w-4 text-muted-foreground transition-colors hover:text-foreground" />
      <button
        type="button"
        role="switch"
        aria-checked={resolvedTheme === "dark"}
        aria-label="Toggle dark mode"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="group relative h-[18.4px] w-8 shrink-0 rounded-full bg-input aria-checked:bg-brand transition-colors after:absolute after:-inset-x-1.5 sm:after:-inset-x-3 after:-inset-y-3.5 focus-visible:ring-3 focus-visible:ring-ring/50 outline-none"
      >
        <span className="pointer-events-none flex items-center justify-center size-4 rounded-full bg-background text-foreground transition-transform translate-x-px group-aria-checked:translate-x-[15px]">
          {resolvedTheme === "dark" ? <Moon className="size-3 sm:hidden" /> : <Sun className="size-3 sm:hidden" />}
        </span>
      </button>
      <Moon className="hidden sm:block h-4 w-4 text-muted-foreground transition-colors hover:text-foreground" />
    </div>
  );
}