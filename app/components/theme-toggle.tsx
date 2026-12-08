"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const THEME_CHANGE = "kahkashan-theme-change";

function getThemeSnapshot(): Theme {
  const stored = localStorage.getItem("theme");
  return stored === "light" ? "light" : "dark";
}

function getThemeServerSnapshot(): Theme {
  return "dark";
}

function subscribeToTheme(onStoreChange: () => void) {
  const onChange = () => onStoreChange();
  window.addEventListener(THEME_CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
  window.dispatchEvent(new Event(THEME_CHANGE));
}

function getMountedSnapshot() {
  return true;
}

function getMountedServerSnapshot() {
  return false;
}

export function useTheme() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const mounted = useSyncExternalStore(
    () => () => {},
    getMountedSnapshot,
    getMountedServerSnapshot
  );

  return { theme, mounted };
}

const toggleBaseClass = "flex items-center justify-center w-10 h-10 rounded-lg transition-colors";

const toggleVariantClass = {
  default:
    "border-transparent bg-transparent text-foreground hover:text-brand-gold shadow-none",
  "on-dark-hero":
    "border-transparent bg-transparent text-starlight-white hover:text-brand-gold shadow-none",
} as const;

export function ThemeToggle({
  className = "",
  variant = "default",
}: {
  className?: string;
  variant?: keyof typeof toggleVariantClass;
}) {
  const { theme, mounted } = useTheme();

  const toggle = useCallback(() => {
    applyTheme(theme === "dark" ? "light" : "dark");
  }, [theme]);

  const variantClass = toggleVariantClass[variant];

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle day and night mode"
        className={`${toggleBaseClass} ${variantClass} ${className}`}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to day mode" : "Switch to night mode"}
      title={theme === "dark" ? "Day mode" : "Night mode"}
      className={`${toggleBaseClass} ${variantClass} ${className}`}
    >
      {theme === "dark" ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
    </button>
  );
}
