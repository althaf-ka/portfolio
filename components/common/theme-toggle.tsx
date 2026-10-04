"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { THEME_STORAGE_KEY } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let preference: string | null = null;
  const sync = () => {
    try {
      preference = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // Keep the current session preference when storage is unavailable.
      preference = document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    document.documentElement.classList.toggle(
      "dark",
      preference === "dark" || (preference !== "light" && media.matches)
    );
    onChange();
  };
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  sync();
  media.addEventListener("change", sync);
  window.addEventListener("storage", sync);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", sync);
    window.removeEventListener("storage", sync);
  };
}

const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      onClick={() => {
        const dark = !getSnapshot();
        document.documentElement.classList.toggle("dark", dark);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
        } catch {
          // Theme switching still works when browser storage is blocked.
        }
      }}
    >
      {isDark ? <SunIcon weight="regular" /> : <MoonIcon weight="regular" />}
    </Button>
  );
}
