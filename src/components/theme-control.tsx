"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, type ChangeEvent } from "react";

const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} as const;

export function ThemeControl() {
  const { resolvedTheme, setTheme, theme } = useTheme();

  useEffect(() => {
    const themeColor = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (themeColor) {
      themeColor.content = resolvedTheme === "light" ? "#F7F4EC" : "#08090A";
    }
  }, [resolvedTheme]);

  const selectedTheme =
    theme === "light" || theme === "dark" || theme === "system" ? theme : "system";
  const Icon = themeIcons[selectedTheme];

  function handleThemeChange(event: ChangeEvent<HTMLSelectElement>) {
    setTheme(event.target.value);
  }

  return (
    <label className="theme-control">
      <Icon aria-hidden="true" size={16} />
      <span className="sr-only">Color theme</span>
      <select
        aria-label="Color theme"
        value={selectedTheme}
        onChange={handleThemeChange}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </label>
  );
}
