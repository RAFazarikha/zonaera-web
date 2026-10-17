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
    return <div className="w-11 h-6 bg-muted rounded-full opacity-50 animate-pulse" />;
  }

  return (
    <div className="flex items-center space-x-2">
      <Sun className="h-4 w-4 text-muted-foreground transition-colors hover:text-foreground" />
      <button
        type="button"
        role="switch"
        aria-checked={resolvedTheme === "dark"}
        aria-label="Toggle dark mode"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="group relative h-[18.4px] w-8 shrink-0 rounded-full bg-input aria-checked:bg-brand transition-colors after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-3 focus-visible:ring-ring/50 outline-none"
      >
        <span className="pointer-events-none block size-4 rounded-full bg-background transition-transform translate-x-px group-aria-checked:translate-x-[15px]" />
      </button>
      <Moon className="h-4 w-4 text-muted-foreground transition-colors hover:text-foreground" />
    </div>
  );
}