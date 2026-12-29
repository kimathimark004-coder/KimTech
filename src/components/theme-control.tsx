"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent } from "react";

export type ThemeOptionValue = "light" | "dark" | "system";

const THEME_OPTIONS: ReadonlyArray<{
  value: ThemeOptionValue;
  label: string;
  ariaLabel: string;
  icon: typeof Sun;
}> = [
  { value: "light", label: "Light", ariaLabel: "Light theme", icon: Sun },
  { value: "dark", label: "Dark", ariaLabel: "Dark theme", icon: Moon },
  { value: "system", label: "System", ariaLabel: "System theme", icon: Monitor },
];

const emptySubscribe = () => () => {};

function isThemeOption(value: string | undefined): value is ThemeOptionValue {
  return value === "light" || value === "dark" || value === "system";
}

export function ThemeControl({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme, theme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!mounted) return;
    const isLight = resolvedTheme === "light";
    const metaTags = document.querySelectorAll<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    metaTags.forEach((tag) => {
      if (!tag.media) {
        tag.content = isLight ? "#F7F4EC" : "#08090A";
      }
    });
  }, [mounted, resolvedTheme]);

  const activeTheme: ThemeOptionValue =
    mounted && isThemeOption(theme) ? theme : "system";
  const activeIndex = THEME_OPTIONS.findIndex((option) => option.value === activeTheme);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % THEME_OPTIONS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = THEME_OPTIONS.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextOption = THEME_OPTIONS[nextIndex];
    setTheme(nextOption.value);
    buttonRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      className={`theme-segmented${className ? ` ${className}` : ""}`}
      role="radiogroup"
      aria-label="Color theme"
      data-active-theme={activeTheme}
      style={{ "--theme-index": Math.max(0, activeIndex) } as React.CSSProperties}
    >
      <span className="theme-segmented-indicator" aria-hidden="true" />
      {THEME_OPTIONS.map(({ value, label, ariaLabel, icon: Icon }, index) => {
        const isSelected = activeTheme === value;
        return (
          <button
            key={value}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={ariaLabel}
            title={ariaLabel}
            tabIndex={isSelected ? 0 : -1}
            className={`theme-segmented-option${isSelected ? " is-active" : ""}`}
            onClick={() => setTheme(value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <Icon aria-hidden="true" size={14} strokeWidth={2} />
            <span className="theme-segmented-label">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
