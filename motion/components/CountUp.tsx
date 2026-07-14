"use client";

import type { HTMLAttributes } from "react";
import { useCountUp } from "../hooks/useCountUp";
import { durations } from "../tokens";

interface CountUpProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  to: number;
  from?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({ to, from = 0, duration = durations.slower, decimals = 0, prefix = "", suffix = "", className = "", ...rest }: CountUpProps) {
  const { formatted } = useCountUp({ from, to, duration, decimals });

  return (
    <span className={className} {...rest}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
