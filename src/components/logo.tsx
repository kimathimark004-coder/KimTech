"use client";

import { useId } from "react";

type LogoProps = {
  variant?: "full" | "mark-only";
  className?: string;
  animated?: boolean;
};

export function Logo({
  variant = "full",
  className = "",
  animated = false,
}: LogoProps) {
  const gradientId = `kimtech-logo-gradient-${useId().replace(/:/g, "")}`;
  const isMark = variant === "mark-only";

  return (
    <svg
      className={`kimtech-logo${animated ? " kimtech-logo-animated" : ""} ${className}`.trim()}
      viewBox={isMark ? "0 0 124 120" : "0 0 440 120"}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="49"
          y1="64"
          x2="112"
          y2="108"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="var(--green)" />
          <stop offset="1" stopColor="var(--cyan)" />
        </linearGradient>
        {!isMark && (
          <linearGradient
            id={`${gradientId}-wordmark`}
            x1="290"
            y1="0"
            x2="430"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="var(--green)" />
            <stop offset="1" stopColor="var(--cyan)" />
          </linearGradient>
        )}
      </defs>
      <g className="kimtech-logo-mark">
        <polygon className="kimtech-logo-stem" points="12,12 38,12 38,108 12,108" />
        <polygon className="kimtech-logo-upper" points="84,12 112,12 77.2,56 49.2,56" />
        <polygon
          className="kimtech-logo-lower"
          points="49.2,64 77.2,64 112,108 84,108"
          fill={`url(#${gradientId})`}
        />
      </g>
      {!isMark && (
        <text
          className="kimtech-logo-wordmark"
          x="146"
          y="80"
          fontSize="58"
          fontWeight="600"
          letterSpacing="-1.5"
          fill="currentColor"
        >
          <tspan>Kim</tspan>
          <tspan fill={`url(#${gradientId}-wordmark)`} fontWeight="500">
            Tech
          </tspan>
        </text>
      )}
    </svg>
  );
}
