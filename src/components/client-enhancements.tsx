"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

export function ClientEnhancements({ children }: { children: ReactNode }) {
  const [smoothScrollEnabled, setSmoothScrollEnabled] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateScrollPreference = () => {
      setSmoothScrollEnabled(pointer.matches && !reducedMotion.matches);
    };

    updateScrollPreference();
    pointer.addEventListener("change", updateScrollPreference);
    reducedMotion.addEventListener("change", updateScrollPreference);

    return () => {
      pointer.removeEventListener("change", updateScrollPreference);
      reducedMotion.removeEventListener("change", updateScrollPreference);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {smoothScrollEnabled ? (
        <ReactLenis
          root
          options={{
            anchors: true,
            lerp: 0.1,
            respectReducedMotion: true,
            smoothWheel: true,
            syncTouch: false,
          }}
        >
          {children}
        </ReactLenis>
      ) : (
        children
      )}
    </MotionConfig>
  );
}
