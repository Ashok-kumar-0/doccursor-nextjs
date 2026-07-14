"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";
import { durations } from "../tokens";

interface UseProgressOptions {
  value: number; // 0-100
  duration?: number;
  delay?: number;
  startOnMount?: boolean;
}

export function useProgressAnimation(options: UseProgressOptions) {
  const { value, duration = durations.slower, delay = 0, startOnMount = true } = options;
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(startOnMount ? 0 : value);
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReduced) {
      setProgress(value);
      return;
    }

    if (!startOnMount) {
      setProgress(value);
      return;
    }

    const startAnimation = () => {
      const startTime = performance.now();
      const startValue = 0;

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        // easeOut cubic
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(startValue + (value - startValue) * eased);

        if (t < 1) {
          rafRef.current = requestAnimationFrame(animate);
        }
      };

      rafRef.current = requestAnimationFrame(animate);
    };

    if (delay > 0) {
      timeoutRef.current = window.setTimeout(startAnimation, delay);
    } else {
      requestAnimationFrame(startAnimation);
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [value, duration, delay, startOnMount, prefersReduced]);

  return progress;
}
