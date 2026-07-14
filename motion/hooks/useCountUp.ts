"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";
import { durations, easings } from "../tokens";

interface UseCountUpOptions {
  from?: number;
  to: number;
  duration?: number;
  easing?: (t: number) => number;
  startOnMount?: boolean;
  decimals?: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function useCountUp(options: UseCountUpOptions) {
  const { from = 0, to, duration = durations.slower, startOnMount = true, decimals = 0 } = options;
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(from);
  const [isAnimating, setIsAnimating] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const start = () => {
    if (prefersReduced) {
      setValue(to);
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsAnimating(true);
    startRef.current = null;

    const animate = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = from + (to - from) * eased;

      setValue(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      }
    };

    rafRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (startOnMount) {
      start();
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, prefersReduced]);

  return { value, isAnimating, start, formatted: decimals > 0 ? value.toFixed(decimals) : value.toString() };
}
